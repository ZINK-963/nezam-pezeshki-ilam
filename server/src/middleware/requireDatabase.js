import mongoose from 'mongoose';

export default function requireDatabase(_req, res, next) {
  if (mongoose.connection.readyState === 1) return next();
  return res.status(503).json({ message: 'سامانه در دسترس نیست؛ اتصال پایگاه داده برقرار نشده است.' });
}
