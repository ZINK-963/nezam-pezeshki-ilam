import { createHmac, randomBytes } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { readFile, unlink } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import multer from 'multer';
import AdvertisingRequest from '../models/AdvertisingRequest.js';
import AuditLog from '../models/AuditLog.js';
import Notification from '../models/Notification.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
const uploadDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '../../uploads/advertising');
mkdirSync(uploadDirectory, { recursive: true });
const allowedMime = new Map([['application/pdf', '.pdf'], ['image/jpeg', '.jpg'], ['image/png', '.png']]);
const upload = multer({
  storage: multer.diskStorage({
    destination: uploadDirectory,
    filename: (_req, file, callback) => callback(null, `${randomBytes(16).toString('hex')}${allowedMime.get(file.mimetype) || '.bin'}`),
  }),
  limits: { fileSize: 5 * 1024 * 1024, files: 5 },
  fileFilter: (_req, file, callback) => {
    if (!allowedMime.has(file.mimetype)) {
      return callback(new Error('فرمت مجاز پیوست‌ها PDF، JPG یا PNG است.'));
    }
    callback(null, true);
  },
});
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: 'draft-7', legacyHeaders: false });
const trackLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: 'draft-7', legacyHeaders: false });

function normalizeDigits(value) {
  return value.replace(/[۰-۹٠-٩]/g, (digit) => {
    const code = digit.charCodeAt(0);
    return String(code >= 0x06f0 ? code - 0x06f0 : code - 0x0660);
  });
}
function phoneHash(phone) {
  const secret = process.env.OTP_SECRET || process.env.JWT_SECRET;
  if (!secret) throw new Error('PHONE_HASH_SECRET_MISSING');
  return createHmac('sha256', secret).update(normalizeDigits(phone)).digest('hex');
}
async function audit(req, action, entityId, before, after) {
  await AuditLog.create({ actor: req.user?.id, action, entityType: 'AdvertisingRequest', entityId, before, after, ip: req.ip, userAgent: req.get('user-agent')?.slice(0, 500) });
}

router.post('/', limiter, (req, res, next) => {
  upload.array('attachments', 5)(req, res, async (error) => {
    if (error) {
      let message = error.message || 'بارگذاری پیوست‌ها انجام نشد.';
      if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') message = 'حجم هر فایل نباید بیشتر از ۵ مگابایت باشد.';
        else if (error.code === 'LIMIT_UNEXPECTED_FILE') message = 'حداکثر ۵ فایل می‌توانید پیوست کنید.';
        else message = 'بارگذاری پیوست‌ها انجام نشد.';
      }
      return res.status(400).json({ message });
    }
    try {
      const { applicantName, phone, organizationName, advertisementType, mediaPlatform, description } = req.body;
      const normalizedPhone = normalizeDigits(typeof phone === 'string' ? phone.trim() : '');
      if (typeof applicantName !== 'string' || applicantName.trim().length < 3 || !/^09\d{9}$/.test(normalizedPhone)) {
        return res.status(400).json({ message: 'نام متقاضی و شماره همراه معتبر وارد کنید.' });
      }
      if ([advertisementType, mediaPlatform, description].some((value) => typeof value !== 'string' || !value.trim())) {
        return res.status(400).json({ message: 'نوع تبلیغ، رسانه و شرح درخواست را تکمیل کنید.' });
      }
      if (description.trim().length < 20 || description.trim().length > 4000) {
        return res.status(400).json({ message: 'شرح درخواست باید بین ۲۰ تا ۴۰۰۰ نویسه باشد.' });
      }
      const ticketId = `AD-${randomBytes(5).toString('hex').toUpperCase()}`;
      for (const file of req.files || []) {
        const buffer = await readFile(file.path);
        const jpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
        const png = buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
        const pdf = buffer.subarray(0, 5).toString('ascii') === '%PDF-';
        if (!jpeg && !png && !pdf) {
          await unlink(file.path).catch(() => {});
          return res.status(400).json({ message: 'محتوای یکی از مدارک معتبر نیست.' });
        }
      }
      const request = await AdvertisingRequest.create({
        ticketId,
        phoneHash: phoneHash(normalizedPhone),
        applicantName: applicantName.trim(),
        phone: normalizedPhone,
        organizationName: typeof organizationName === 'string' ? organizationName.trim() : '',
        advertisementType: advertisementType.trim(),
        mediaPlatform: mediaPlatform.trim(),
        description: description.trim(),
        attachments: (req.files || []).map((file) => ({ filename: file.filename, originalName: file.originalname, mimeType: file.mimetype, size: file.size })),
        statusHistory: [{ status: 'ثبت شده', publicDescription: 'درخواست داخلی ثبت شد؛ صدور مجوز رسمی موضوع تأیید مرجع دارای صلاحیت است.' }],
      });
      await Notification.create({
        recipientRole: 'staff',
        title: 'درخواست تبلیغات جدید',
        message: `درخواست داخلی ${request.ticketId} برای بررسی ثبت شد.`,
        entityType: 'AdvertisingRequest',
        entityId: request._id,
      });
      res.status(201).json({ ticketId: request.ticketId, officialLicenseStatus: 'none', notice: 'این ثبت، صدور مجوز رسمی تبلیغات نیست.' });
    } catch (error) {
      next(error);
    }
  });
});

router.post('/track', trackLimiter, async (req, res, next) => {
  try {
    const ticketId = typeof req.body.ticketId === 'string' ? req.body.ticketId.trim().toUpperCase() : '';
    const phone = typeof req.body.phone === 'string' ? normalizeDigits(req.body.phone.trim()) : '';
    if (!/^AD-[A-Z0-9]{10}$/.test(ticketId) || !/^09\d{9}$/.test(phone)) {
      return res.status(400).json({ message: 'کد رهگیری و شماره همراه معتبر وارد کنید.' });
    }
    const request = await AdvertisingRequest.findOne({ ticketId, phoneHash: phoneHash(phone) })
      .select('ticketId applicantName advertisementType mediaPlatform status statusHistory createdAt updatedAt')
      .lean();
    if (!request) return res.status(404).json({ message: 'درخواستی با این مشخصات پیدا نشد.' });
    res.json({ request: { ...request, notice: 'این کد برای پیگیری درخواست داخلی است و مجوز رسمی ندارد.' } });
  } catch (error) {
    next(error);
  }
});

router.get('/attachments/:filename', requireAuth(['advertising.read']), async (req, res, next) => {
  const filename = basename(req.params.filename);
  res.sendFile(resolve(uploadDirectory, filename), (error) => {
    if (error) next(error);
  });
});

router.get('/', requireAuth(['advertising.read']), async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(10, Number(req.query.limit) || 20));
    const filter = { deletedAt: null };
    if (req.query.status) filter.status = req.query.status;
    const [items, total] = await Promise.all([
      AdvertisingRequest.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      AdvertisingRequest.countDocuments(filter),
    ]);
    res.json({ items, total, page, limit });
  } catch (error) {
    next(error);
  }
});

router.patch('/:ticketId/status', requireAuth(['advertising.manage']), async (req, res, next) => {
  try {
    const allowed = ['ثبت شده', 'در انتظار بررسی', 'نقص مدارک', 'در حال بررسی', 'ارجاع به مرجع مربوطه', 'تأیید شده', 'رد شده', 'تکمیل شده'];
    const { status, publicDescription = '' } = req.body;
    if (!allowed.includes(status)) return res.status(400).json({ message: 'وضعیت درخواست معتبر نیست.' });
    const request = await AdvertisingRequest.findOne({ ticketId: req.params.ticketId });
    if (!request) return res.status(404).json({ message: 'درخواست پیدا نشد.' });
    const before = { status: request.status };
    request.status = status;
    request.statusHistory.push({ status, publicDescription: publicDescription.trim(), changedBy: req.user.id, changedAt: new Date() });
    await request.save();
    await audit(req, 'advertising.status_changed', request._id, before, { status });
    await Notification.create({
      recipient: null,
      recipientRole: 'staff',
      title: 'تغییر وضعیت تبلیغات',
      message: `درخواست ${request.ticketId} به وضعیت «${status}» تغییر کرد.`,
      entityType: 'AdvertisingRequest',
      entityId: request._id,
    });
    res.json({ ticketId: request.ticketId, status: request.status });
  } catch (error) {
    next(error);
  }
});

export default router;
