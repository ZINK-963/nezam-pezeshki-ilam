import { randomBytes } from 'node:crypto';
import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import ServiceRequest from '../models/ServiceRequest.js';

const router = Router();
const requestLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'تعداد درخواست‌ها بیش از حد مجاز است. کمی بعد دوباره تلاش کنید.' },
});

router.post('/', requestLimiter, async (req, res, next) => {
  try {
    const { name, phone, category, message } = req.body;
    if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100) {
      return res.status(400).json({ message: 'نام باید بین ۲ تا ۱۰۰ نویسه باشد.' });
    }
    if (typeof phone !== 'string' || !/^09\d{9}$/.test(phone.trim())) {
      return res.status(400).json({ message: 'شماره همراه معتبر وارد کنید.' });
    }
    const categories = ['راهنمایی خدمات', 'آموزش و بازآموزی', 'امور اعضا', 'پیشنهاد و انتقاد', 'پیگیری شکایت'];
    if (!categories.includes(category)) return res.status(400).json({ message: 'موضوع درخواست معتبر نیست.' });
    if (typeof message !== 'string' || message.trim().length < 10 || message.trim().length > 1500) {
      return res.status(400).json({ message: 'متن پیام باید بین ۱۰ تا ۱۵۰۰ نویسه باشد.' });
    }
    const ticketId = `ILM-${randomBytes(4).toString('hex').toUpperCase()}`;
    await ServiceRequest.create({ ticketId, name: name.trim(), phone: phone.trim(), category, message: message.trim() });
    res.status(201).json({ ticketId });
  } catch (error) {
    next(error);
  }
});

export default router;
