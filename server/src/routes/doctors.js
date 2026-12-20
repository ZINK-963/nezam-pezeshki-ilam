import { createHmac, randomInt, randomUUID, timingSafeEqual } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { readFile, unlink } from 'node:fs/promises';
import { basename, dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import Doctor from '../models/Doctor.js';
import DoctorRegistrationOtp from '../models/DoctorRegistrationOtp.js';

const router = Router();
const photoDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '../../uploads/doctor-photos');
mkdirSync(photoDirectory, { recursive: true });

const photoExtensions = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' };
const photoUpload = multer({
  storage: multer.diskStorage({
    destination: photoDirectory,
    filename: (_req, file, callback) => callback(null, `${randomUUID()}${photoExtensions[file.mimetype] || '.img'}`),
  }),
  limits: { fileSize: 600 * 1024, files: 1 },
  fileFilter: (_req, file, callback) => callback(null, Boolean(photoExtensions[file.mimetype])),
});

const otpRequestLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 3,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'درخواست کد بیش از حد مجاز است. کمی بعد دوباره تلاش کنید.' },
});
const registrationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'تعداد تلاش‌های ثبت‌نام بیش از حد مجاز است. کمی بعد دوباره تلاش کنید.' },
});
const reviewLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
});

function requireAdmin(req, res, next) {
  const secret = process.env.JWT_SECRET;
  const authorization = req.get('authorization') || '';
  const token = authorization.startsWith('Bearer ') ? authorization.slice(7) : '';
  if (!secret || secret.length < 32 || !token) {
    return res.status(401).json({ message: 'ورود مدیر سامانه لازم است.' });
  }
  try {
    const claims = jwt.verify(token, secret);
    if (typeof claims !== 'object' || !['admin', 'organization_admin', 'super_admin'].includes(claims.role)) {
      return res.status(403).json({ message: 'دسترسی مدیر سامانه لازم است.' });
    }
    return next();
  } catch {
    return res.status(401).json({ message: 'نشست ورود معتبر نیست؛ دوباره وارد شوید.' });
  }
}

function normalizeDigits(value) {
  return value.replace(/[۰-۹٠-٩]/g, (digit) => {
    const code = digit.charCodeAt(0);
    return String(code >= 0x06f0 ? code - 0x06f0 : code - 0x0660);
  });
}

function hashOtp(code) {
  const secret = process.env.OTP_SECRET || process.env.JWT_SECRET;
  return createHmac('sha256', secret).update(code).digest();
}

function devOtpEnabled() {
  return process.env.NODE_ENV !== 'production'
    && process.env.ALLOW_DEV_OTP === 'true'
    && /^\d{6}$/.test(process.env.DEV_OTP_CODE || '');
}

function parseDoctorPhoto(req, res, next) {
  photoUpload.single('photo')(req, res, (error) => {
    if (!error) return next();
    if (error instanceof multer.MulterError && error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ message: 'تصویر باید حداکثر ۶۰۰ کیلوبایت باشد.' });
    }
    next(error);
  });
}

async function deliverOtp(phone, code) {
  const response = await fetch(process.env.SMS_GATEWAY_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.SMS_GATEWAY_TOKEN}`,
    },
    body: JSON.stringify({ phone, message: `کد تأیید ثبت‌نام نظام پزشکی: ${code}` }),
    signal: AbortSignal.timeout(8000),
  });
  return response.ok;
}

router.post('/registration/request-otp', otpRequestLimiter, async (req, res, next) => {
  try {
    const phone = typeof req.body.phone === 'string' ? normalizeDigits(req.body.phone.trim()) : '';
    if (!/^09\d{9}$/.test(phone)) return res.status(400).json({ message: 'شماره همراه معتبر وارد کنید.' });
    const secret = process.env.OTP_SECRET || process.env.JWT_SECRET;
    if (!secret || secret.length < 32) {
      return res.status(503).json({ message: 'ارسال رمز تأیید تا زمان پیکربندی کلید امن سامانه ممکن نیست.' });
    }
    const previousChallenge = await DoctorRegistrationOtp.findOne({ phone }).select('blockedUntil');
    if (previousChallenge?.blockedUntil?.getTime() > Date.now()) {
      return res.status(429).json({ message: 'تعداد تلاش‌های ناموفق زیاد است؛ ۱۵ دقیقه دیگر دوباره درخواست دهید.' });
    }

    const usingDevOtp = devOtpEnabled();
    if (!usingDevOtp && (!process.env.SMS_GATEWAY_URL || !process.env.SMS_GATEWAY_TOKEN)) {
      return res.status(503).json({ message: 'درگاه پیامک پیکربندی نشده است؛ برای فعال‌سازی ثبت‌نام با مدیر سامانه تماس بگیرید.' });
    }

    const code = usingDevOtp ? process.env.DEV_OTP_CODE : String(randomInt(100000, 1000000));
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
    await DoctorRegistrationOtp.findOneAndUpdate(
      { phone },
      { $set: { codeHash: hashOtp(code).toString('hex'), attempts: 0, blockedUntil: null, expiresAt } },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );

    if (!usingDevOtp) {
      let delivered = false;
      try {
        delivered = await deliverOtp(phone, code);
      } catch {
        await DoctorRegistrationOtp.deleteOne({ phone });
        return res.status(502).json({ message: 'ارسال پیامک انجام نشد؛ کمی بعد دوباره تلاش کنید.' });
      }
      if (!delivered) {
        await DoctorRegistrationOtp.deleteOne({ phone });
        return res.status(502).json({ message: 'درگاه پیامک نتوانست پیام را ارسال کند.' });
      }
    }

    res.json({
      message: 'کد تأیید برای شماره واردشده ارسال شد.',
      ...(usingDevOtp ? { developmentCode: code } : {}),
    });
  } catch (error) {
    next(error);
  }
});

router.post('/registration/verify-otp', registrationLimiter, parseDoctorPhoto, async (req, res, next) => {
  let photoPath = req.file?.path;
  let keepPhoto = false;
  try {
    const phone = typeof req.body.phone === 'string' ? normalizeDigits(req.body.phone.trim()) : '';
    const code = typeof req.body.code === 'string' ? normalizeDigits(req.body.code.trim()) : '';
    const membershipNumber = typeof req.body.membershipNumber === 'string'
      ? normalizeDigits(req.body.membershipNumber.trim()) : '';
    if (!/^09\d{9}$/.test(phone) || !/^\d{6}$/.test(code)) {
      return res.status(400).json({ message: 'شماره همراه یا کد تأیید معتبر نیست.' });
    }
    const secret = process.env.OTP_SECRET || process.env.JWT_SECRET;
    if (!secret || secret.length < 32) {
      return res.status(503).json({ message: 'تأیید کد تا زمان پیکربندی کلید امن سامانه ممکن نیست.' });
    }
    const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
    const specialty = typeof req.body.specialty === 'string' ? req.body.specialty.trim() : '';
    const title = typeof req.body.title === 'string' ? req.body.title.trim() : '';
    const education = typeof req.body.education === 'string' ? req.body.education.trim() : '';
    if (name.length < 3 || name.length > 120 || membershipNumber.length < 4 || membershipNumber.length > 16
      || specialty.length < 2 || specialty.length > 80 || title.length < 2 || title.length > 100
      || education.length < 2 || education.length > 120 || !req.file) {
      return res.status(400).json({ message: 'همه مشخصات حرفه‌ای و تصویر معتبر پزشک را وارد کنید.' });
    }

    const otp = await DoctorRegistrationOtp.findOne({ phone }).select('+codeHash');
    if (!otp || otp.expiresAt.getTime() <= Date.now()) {
      if (otp) await DoctorRegistrationOtp.deleteOne({ _id: otp._id });
      return res.status(400).json({ message: 'کد تأیید منقضی شده یا وجود ندارد؛ کد تازه درخواست کنید.' });
    }
    if (otp.blockedUntil?.getTime() > Date.now()) {
      return res.status(429).json({ message: 'تعداد تلاش‌های ناموفق زیاد است؛ ۱۵ دقیقه دیگر دوباره درخواست دهید.' });
    }
    const receivedHash = hashOtp(code);
    const savedHash = Buffer.from(otp.codeHash, 'hex');
    if (receivedHash.length !== savedHash.length || !timingSafeEqual(receivedHash, savedHash)) {
      otp.attempts += 1;
      if (otp.attempts >= 5) {
        otp.blockedUntil = new Date(Date.now() + 15 * 60 * 1000);
        otp.expiresAt = otp.blockedUntil;
      }
      await otp.save();
      return res.status(401).json({ message: 'کد تأیید صحیح نیست.' });
    }

    const existing = await Doctor.exists({ membershipNumber });
    if (existing) return res.status(409).json({ message: 'این شماره نظام پزشکی قبلاً ثبت شده است.' });

    const imageBuffer = await readFile(req.file.path);
    const isJpeg = imageBuffer[0] === 0xff && imageBuffer[1] === 0xd8 && imageBuffer[2] === 0xff;
    const isPng = imageBuffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    const isWebp = imageBuffer.subarray(0, 4).toString() === 'RIFF' && imageBuffer.subarray(8, 12).toString() === 'WEBP';
    const extension = extname(req.file.filename);
    if (!((extension === '.jpg' && isJpeg) || (extension === '.png' && isPng) || (extension === '.webp' && isWebp))) {
      return res.status(400).json({ message: 'محتوای فایل تصویر معتبر نیست.' });
    }
    await Doctor.create({
      name,
      phone,
      membershipNumber,
      specialty,
      title,
      education,
      photoUrl: `/uploads/doctor-photos/${req.file.filename}`,
      phoneVerified: true,
      identityStatus: 'pending',
      reviewStatus: 'pending',
      licenseStatus: 'inactive',
    });
    keepPhoto = true;
    await DoctorRegistrationOtp.deleteOne({ _id: otp._id });
    res.status(201).json({
      message: 'شماره همراه با پیامک تأیید شد. پرونده برای تطبیق هویت و بررسی عضویت سازمان در انتظار تأیید است و تا آن زمان در جست‌وجوی عمومی نمایش داده نمی‌شود.',
    });
  } catch (error) {
    next(error);
  } finally {
    if (photoPath && !keepPhoto) {
      await unlink(photoPath).catch((cleanupError) => console.error('Failed to remove an unapproved doctor photo:', cleanupError));
    }
  }
});

router.get('/pending', reviewLimiter, requireAdmin, async (_req, res, next) => {
  try {
    const doctors = await Doctor.find({
      $or: [{ identityStatus: 'pending' }, { reviewStatus: 'pending' }],
    }).select('name phone membershipNumber specialty title education photoUrl identityStatus reviewStatus licenseStatus createdAt').sort({ createdAt: 1 }).limit(100).lean();
    res.json({ doctors });
  } catch (error) {
    next(error);
  }
});

router.get('/:doctorId/photo', reviewLimiter, requireAdmin, async (req, res, next) => {
  try {
    const doctor = await Doctor.findById(req.params.doctorId).select('photoUrl');
    if (!doctor?.photoUrl) return res.sendStatus(404);
    const filename = basename(doctor.photoUrl);
    res.sendFile(resolve(photoDirectory, filename), (error) => {
      if (error) next(error);
    });
  } catch (error) {
    next(error);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const { q = '', specialty = '' } = req.query;
    const filter = {
      licenseStatus: 'active',
      $and: [
        { $or: [{ reviewStatus: 'approved' }, { reviewStatus: { $exists: false } }] },
        { $or: [{ identityStatus: 'verified' }, { identityStatus: { $exists: false } }] },
      ],
    };
    if (typeof q === 'string' && q.trim()) {
      const escaped = normalizeDigits(q.trim()).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$and.push({ $or: [
        { name: { $regex: escaped, $options: 'i' } },
        { membershipNumber: { $regex: escaped, $options: 'i' } },
      ] });
    }
    if (typeof specialty === 'string' && specialty.trim()) filter.specialty = specialty.trim();
    const doctors = await Doctor.find(filter).select('name membershipNumber specialty title photoUrl city licenseStatus').sort({ name: 1 }).limit(50).lean();
    res.json({ doctors });
  } catch (error) {
    next(error);
  }
});

router.patch('/:doctorId/review', reviewLimiter, requireAdmin, async (req, res, next) => {
  try {
    const { identityStatus, reviewStatus, licenseStatus } = req.body;
    const validIdentityStatus = ['verified', 'rejected'].includes(identityStatus);
    const validReviewStatus = ['approved', 'rejected'].includes(reviewStatus);
    const validLicenseStatus = ['active', 'inactive'].includes(licenseStatus);
    if (!validIdentityStatus || !validReviewStatus || !validLicenseStatus) {
      return res.status(400).json({ message: 'وضعیت بررسی هویت، عضویت یا پروانه معتبر نیست.' });
    }
    if (reviewStatus === 'approved' && (identityStatus !== 'verified' || licenseStatus !== 'active')) {
      return res.status(400).json({ message: 'نمایش پزشک فقط پس از تأیید هویت، عضویت و پروانه مجاز است.' });
    }
    const doctor = await Doctor.findByIdAndUpdate(
      req.params.doctorId,
      { $set: { identityStatus, reviewStatus, licenseStatus } },
      { new: true, runValidators: true },
    ).select('name membershipNumber identityStatus reviewStatus licenseStatus');
    if (!doctor) return res.status(404).json({ message: 'پرونده پزشک پیدا نشد.' });
    res.json({ doctor });
  } catch (error) {
    next(error);
  }
});

export default router;
