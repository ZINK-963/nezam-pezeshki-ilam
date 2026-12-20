import { createHmac, randomBytes } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { readFile, unlink } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import multer from 'multer';
import Complaint from '../models/Complaint.js';
import AuditLog from '../models/AuditLog.js';
import Notification from '../models/Notification.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
const uploadDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '../../uploads/complaints');
mkdirSync(uploadDirectory, { recursive: true });

const allowedMime = new Map([
  ['application/pdf', '.pdf'],
  ['image/jpeg', '.jpg'],
  ['image/png', '.png'],
]);

const upload = multer({
  storage: multer.diskStorage({
    destination: uploadDirectory,
    filename: (_req, file, callback) => callback(null, `${randomBytes(16).toString('hex')}${allowedMime.get(file.mimetype) || '.bin'}`),
  }),
  limits: { fileSize: 5 * 1024 * 1024, files: 5 },
  fileFilter: (_req, file, callback) => callback(null, allowedMime.has(file.mimetype)),
});

const publicLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: 'draft-7', legacyHeaders: false });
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

router.post('/', publicLimiter, (req, res, next) => {
  upload.array('attachments', 5)(req, res, async (error) => {
    if (error) {
      if (error instanceof multer.MulterError) return res.status(400).json({ message: 'فایل‌ها حداکثر ۵ فایل و هرکدام حداکثر ۵ مگابایت مجاز هستند.' });
      return next(error);
    }
    try {
      const body = req.body;
      const name = typeof body.name === 'string' ? body.name.trim() : '';
      const phone = typeof body.phone === 'string' ? normalizeDigits(body.phone.trim()) : '';
      const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
      const category = typeof body.category === 'string' ? body.category.trim() : '';
      const description = typeof body.description === 'string' ? body.description.trim() : '';
      const nationalId = typeof body.nationalId === 'string' ? normalizeDigits(body.nationalId.trim()) : '';
      if (name.length < 3 || name.length > 100 || !/^09\d{9}$/.test(phone)) {
        return res.status(400).json({ message: 'نام و شماره همراه معتبر وارد کنید.' });
      }
      if (subject.length < 3 || subject.length > 160 || category.length < 2 || description.length < 20 || description.length > 4000) {
        return res.status(400).json({ message: 'موضوع، دسته‌بندی و شرح شکایت را کامل وارد کنید.' });
      }
      if (nationalId && !/^\d{10}$/.test(nationalId)) {
        return res.status(400).json({ message: 'کد ملی باید ۱۰ رقم باشد.' });
      }
      const ticketId = `CM-${randomBytes(5).toString('hex').toUpperCase()}`;
      for (const file of req.files || []) {
        const buffer = await readFile(file.path);
        const jpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
        const png = buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
        const pdf = buffer.subarray(0, 5).toString('ascii') === '%PDF-';
        if (!jpeg && !png && !pdf) {
          await unlink(file.path).catch(() => {});
          return res.status(400).json({ message: 'محتوای یکی از پیوست‌ها معتبر نیست.' });
        }
      }
      const attachments = (req.files || []).map((file) => ({
        filename: file.filename,
        originalName: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
      }));
      const complaint = await Complaint.create({
        ticketId,
        phoneHash: phoneHash(phone),
        name,
        phone,
        nationalId: nationalId || undefined,
        email: typeof body.email === 'string' ? body.email.trim() : undefined,
        subject,
        category,
        against: typeof body.against === 'string' ? body.against.trim() : '',
        description,
        occurredAt: body.occurredAt ? new Date(body.occurredAt) : undefined,
        location: typeof body.location === 'string' ? body.location.trim() : '',
        attachments,
        statusHistory: [{ status: 'ثبت نهایی', title: 'ثبت اولیه شکایت', publicDescription: 'شکایت در سامانه ثبت شد و منتظر بررسی است.' }],
      });
      await Notification.create({
        recipientRole: 'staff',
        title: 'شکایت تازه ثبت شد',
        message: `پرونده ${complaint.ticketId} برای بررسی جدید ثبت شد.`,
        entityType: 'Complaint',
        entityId: complaint._id,
      });
      res.status(201).json({ ticketId: complaint.ticketId });
    } catch (error) {
      next(error);
    }
  });
});

router.post('/track', trackLimiter, async (req, res, next) => {
  try {
    const ticketId = typeof req.body.ticketId === 'string' ? req.body.ticketId.trim().toUpperCase() : '';
    const phone = typeof req.body.phone === 'string' ? normalizeDigits(req.body.phone.trim()) : '';
    if (!/^CM-[A-Z0-9]{10}$/.test(ticketId) || !/^09\d{9}$/.test(phone)) {
      return res.status(400).json({ message: 'کد رهگیری و شماره همراه معتبر وارد کنید.' });
    }
    const complaint = await Complaint.findOne({ ticketId, phoneHash: phoneHash(phone) })
      .select('ticketId name subject category status publicResponse statusHistory createdAt updatedAt')
      .lean();
    if (!complaint) return res.status(404).json({ message: 'پرونده‌ای با این مشخصات پیدا نشد.' });
    res.json({
      complaint: {
        ticketId: complaint.ticketId,
        subject: complaint.subject,
        category: complaint.category,
        status: complaint.status,
        publicResponse: complaint.publicResponse,
        createdAt: complaint.createdAt,
        updatedAt: complaint.updatedAt,
        timeline: complaint.statusHistory.map(({ status, title, publicDescription, changedAt }) => ({ status, title, description: publicDescription, changedAt })),
      },
    });
  } catch (error) {
    next(error);
  }
});

router.get('/attachments/:filename', requireAuth(['complaints.read']), async (req, res, next) => {
  const filename = basename(req.params.filename);
  res.sendFile(resolve(uploadDirectory, filename), (error) => {
    if (error) next(error);
  });
});

router.get('/', requireAuth(['complaints.read']), async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(10, Number(req.query.limit) || 20));
    const filter = { deletedAt: null };
    if (req.query.status) filter.status = req.query.status;
    if (typeof req.query.q === 'string' && req.query.q.trim()) {
      const q = req.query.q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [{ ticketId: { $regex: q, $options: 'i' } }, { subject: { $regex: q, $options: 'i' } }];
    }
    const [items, total] = await Promise.all([
      Complaint.find(filter).select('ticketId name phone subject category status assignedTo createdAt updatedAt').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      Complaint.countDocuments(filter),
    ]);
    res.json({ items, total, page, limit });
  } catch (error) {
    next(error);
  }
});

router.patch('/:ticketId/status', requireAuth(['complaints.manage']), async (req, res, next) => {
  try {
    const allowed = ['ثبت نهایی', 'در انتظار بررسی', 'ارجاع به کارشناس', 'در حال بررسی', 'نیازمند اطلاعات تکمیلی', 'پاسخ ثبت شده', 'مختومه', 'رد درخواست'];
    const { status, publicDescription = '', publicResponse = '', internalNotes = '' } = req.body;
    if (!allowed.includes(status)) return res.status(400).json({ message: 'وضعیت شکایت معتبر نیست.' });
    const complaint = await Complaint.findOne({ ticketId: req.params.ticketId }).select('+internalNotes');
    if (!complaint) return res.status(404).json({ message: 'پرونده شکایت پیدا نشد.' });
    const before = { status: complaint.status, publicResponse: complaint.publicResponse };
    complaint.status = status;
    complaint.publicResponse = publicResponse.trim();
    if (typeof internalNotes === 'string') complaint.internalNotes = internalNotes.trim();
    complaint.statusHistory.push({
      status,
      title: status,
      publicDescription: publicDescription.trim(),
      changedBy: req.user.id,
      changedAt: new Date(),
    });
    await complaint.save();
    await audit(req, 'complaint.status_changed', 'Complaint', complaint._id, before, { status, publicResponse });
    await Notification.create({
      recipient: null,
      recipientRole: 'staff',
      title: 'تغییر وضعیت شکایت',
      message: `پرونده ${complaint.ticketId} به وضعیت «${status}» تغییر کرد.`,
      entityType: 'Complaint',
      entityId: complaint._id,
    });
    res.json({ ticketId: complaint.ticketId, status: complaint.status });
  } catch (error) {
    next(error);
  }
});

export default router;
