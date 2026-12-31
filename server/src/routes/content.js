import { Router } from 'express';
import News from '../models/News.js';
import Notification from '../models/Notification.js';
import SystemSetting from '../models/SystemSetting.js';
import AuditLog from '../models/AuditLog.js';
import OrganizationEvent from '../models/OrganizationEvent.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

async function audit(req, action, entityType, entityId, before, after) {
  await AuditLog.create({
    actor: req.user?.id,
    action,
    entityType,
    entityId,
    before,
    after,
    ip: req.ip,
    userAgent: req.get('user-agent')?.slice(0, 500),
  });
}

export function validateEvent(body) {
  const title = typeof body.title === 'string' ? body.title.trim() : '';
  const summary = typeof body.summary === 'string' ? body.summary.trim() : '';
  const category = typeof body.category === 'string' ? body.category.trim() : '';
  const location = typeof body.location === 'string' ? body.location.trim() : '';
  const registrationUrl = typeof body.registrationUrl === 'string' ? body.registrationUrl.trim() : '';
  const startsAt = new Date(body.startsAt);
  const endsAt = body.endsAt ? new Date(body.endsAt) : null;
  if (title.length < 3 || title.length > 180 || summary.length < 10 || summary.length > 500
    || category.length < 2 || category.length > 60 || location.length > 180
    || !Number.isFinite(startsAt.getTime()) || (endsAt && !Number.isFinite(endsAt.getTime()))
    || (endsAt && endsAt < startsAt) || typeof body.published !== 'boolean') {
    return { error: 'عنوان، توضیح، دسته، تاریخ معتبر و وضعیت انتشار رویداد را کامل کنید.' };
  }
  if (registrationUrl) {
    let parsedUrl;
    try {
      parsedUrl = new URL(registrationUrl);
    } catch {
      return { error: 'پیوند ثبت‌نام معتبر وارد کنید.' };
    }
    if (parsedUrl.protocol !== 'https:') return { error: 'پیوند ثبت‌نام باید با HTTPS باشد.' };
  }
  return { value: { title, summary, category, location, startsAt, endsAt, registrationUrl, published: body.published } };
}

router.get('/news', async (req, res, next) => {
  try {
    const limit = Math.min(30, Math.max(1, Number(req.query.limit) || 6));
    const news = await News.find({ published: true, deletedAt: null })
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(limit)
      .select('title summary body category imageUrl publishedAt')
      .lean();
    res.json({ news });
  } catch (error) {
    next(error);
  }
});

router.get('/events', async (req, res, next) => {
  try {
    const limit = Math.min(20, Math.max(1, Number(req.query.limit) || 8));
    const now = new Date();
    const events = await OrganizationEvent.find({
      published: true,
      deletedAt: null,
      $or: [
        { startsAt: { $gte: now } },
        { startsAt: { $lte: now }, endsAt: { $gte: now } },
      ],
    }).sort({ startsAt: 1 }).limit(limit).select('title summary category location startsAt endsAt registrationUrl').lean();
    res.json({ events });
  } catch (error) {
    next(error);
  }
});

router.get('/events/admin', requireAuth(['admin.manage']), async (_req, res, next) => {
  try {
    const events = await OrganizationEvent.find({ deletedAt: null }).sort({ startsAt: -1 }).limit(100).lean();
    res.json({ events });
  } catch (error) {
    next(error);
  }
});

router.post('/events/admin', requireAuth(['admin.manage']), async (req, res, next) => {
  try {
    const validated = validateEvent(req.body);
    if (validated.error) return res.status(400).json({ message: validated.error });
    const event = await OrganizationEvent.create({ ...validated.value, author: req.user.id });
    await audit(req, 'event.created', 'OrganizationEvent', event._id, null, event.toObject());
    res.status(201).json({ event });
  } catch (error) {
    next(error);
  }
});

router.patch('/events/admin/:id', requireAuth(['admin.manage']), async (req, res, next) => {
  try {
    const validated = validateEvent(req.body);
    if (validated.error) return res.status(400).json({ message: validated.error });
    const event = await OrganizationEvent.findOne({ _id: req.params.id, deletedAt: null });
    if (!event) return res.status(404).json({ message: 'رویداد پیدا نشد.' });
    const before = event.toObject();
    Object.assign(event, validated.value);
    await event.save();
    await audit(req, 'event.updated', 'OrganizationEvent', event._id, before, event.toObject());
    res.json({ event });
  } catch (error) {
    next(error);
  }
});

router.delete('/events/admin/:id', requireAuth(['admin.manage']), async (req, res, next) => {
  try {
    const event = await OrganizationEvent.findOne({ _id: req.params.id, deletedAt: null });
    if (!event) return res.status(404).json({ message: 'رویداد پیدا نشد.' });
    const before = event.toObject();
    event.deletedAt = new Date();
    event.published = false;
    await event.save();
    await audit(req, 'event.deleted', 'OrganizationEvent', event._id, before, { deletedAt: event.deletedAt });
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

router.get('/settings/public', async (_req, res, next) => {
  try {
    const allowedKeys = ['siteTitle', 'officialPhone', 'officialAddress', 'workingHours', 'sitaUrl'];
    const settings = await SystemSetting.find({ key: { $in: allowedKeys } }).lean();
    res.json({ settings: Object.fromEntries(settings.map((item) => [item.key, item.value])) });
  } catch (error) {
    next(error);
  }
});

router.get('/news/admin', requireAuth(['admin.manage']), async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(10, Number(req.query.limit) || 20));
    const [items, total] = await Promise.all([
      News.find({ deletedAt: null }).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      News.countDocuments({ deletedAt: null }),
    ]);
    res.json({ items, total, page, limit });
  } catch (error) {
    next(error);
  }
});

router.post('/news/admin', requireAuth(['admin.manage']), async (req, res, next) => {
  try {
    const news = await News.create({
      ...req.body,
      author: req.user.id,
      publishedAt: req.body.published ? new Date() : null,
    });
    await audit(req, 'news.created', 'News', news._id, null, news.toObject());
    res.status(201).json({ news });
  } catch (error) {
    next(error);
  }
});

router.patch('/news/admin/:id', requireAuth(['admin.manage']), async (req, res, next) => {
  try {
    const before = await News.findById(req.params.id);
    if (!before) return res.status(404).json({ message: 'خبر پیدا نشد.' });
    const beforeObject = before.toObject();
    Object.assign(before, req.body);
    if (req.body.published && !before.publishedAt) before.publishedAt = new Date();
    if (req.body.published === false) before.publishedAt = null;
    await before.save();
    await audit(req, 'news.updated', 'News', before._id, beforeObject, before.toObject());
    res.json({ news: before });
  } catch (error) {
    next(error);
  }
});

router.delete('/news/admin/:id', requireAuth(['admin.manage']), async (req, res, next) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ message: 'خبر پیدا نشد.' });
    news.deletedAt = new Date();
    news.published = false;
    await news.save();
    await audit(req, 'news.deleted', 'News', news._id, { published: true }, { deletedAt: news.deletedAt });
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

router.get('/notifications', requireAuth(['admin.manage']), async (req, res, next) => {
  try {
    const notifications = await Notification.find({
      $or: [{ recipient: req.user.id }, { recipient: null }],
      readAt: null,
    }).sort({ createdAt: -1 }).limit(30).lean();
    res.json({ notifications });
  } catch (error) {
    next(error);
  }
});

router.patch('/notifications/:id/read', requireAuth(['admin.manage']), async (req, res, next) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, $or: [{ recipient: req.user.id }, { recipient: null }] },
      { $set: { readAt: new Date() } },
      { new: true },
    );
    if (!notification) return res.status(404).json({ message: 'اعلان پیدا نشد.' });
    res.json({ notification });
  } catch (error) {
    next(error);
  }
});

router.get('/settings/admin', requireAuth(['admin.manage']), async (_req, res, next) => {
  try {
    const settings = await SystemSetting.find().sort({ key: 1 }).lean();
    res.json({ settings });
  } catch (error) {
    next(error);
  }
});

router.put('/settings/admin/:key', requireAuth(['admin.manage']), async (req, res, next) => {
  try {
    const before = await SystemSetting.findOne({ key: req.params.key }).lean();
    const setting = await SystemSetting.findOneAndUpdate(
      { key: req.params.key },
      { $set: { value: req.body.value, description: req.body.description || '', updatedBy: req.user.id } },
      { upsert: true, new: true, runValidators: true },
    );
    await audit(req, 'setting.updated', 'SystemSetting', setting._id, before, setting.toObject());
    res.json({ setting });
  } catch (error) {
    next(error);
  }
});

export default router;
