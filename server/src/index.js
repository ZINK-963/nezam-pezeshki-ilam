import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import { basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import Doctor from './models/Doctor.js';
import doctorsRouter from './routes/doctors.js';
import requestsRouter from './routes/requests.js';
import authRouter from './routes/auth.js';
import complaintsRouter from './routes/complaints.js';
import advertisingRouter from './routes/advertising.js';
import organizationRouter from './routes/organization.js';
import adminRouter from './routes/admin.js';
import contentRouter from './routes/content.js';
import requireDatabase from './middleware/requireDatabase.js';

const serverDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..');
dotenv.config({ path: resolve(serverDirectory, '../.env') });
const app = express();
const port = Number(process.env.PORT) || 4000;
const webDist = resolve(serverDirectory, '../client/dist');
const doctorPhotoDirectory = resolve(serverDirectory, 'uploads/doctor-photos');

app.disable('x-powered-by');
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '20kb' }));
app.get('/uploads/doctor-photos/:filename', async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ message: 'سامانه در دسترس نیست؛ اتصال پایگاه داده برقرار نشده است.' });
    }
    const filename = basename(req.params.filename);
    const publicDoctor = await Doctor.exists({
      photoUrl: `/uploads/doctor-photos/${filename}`,
      licenseStatus: 'active',
      $and: [
        { $or: [{ reviewStatus: 'approved' }, { reviewStatus: { $exists: false } }] },
        { $or: [{ identityStatus: 'verified' }, { identityStatus: { $exists: false } }] },
      ],
    });
    if (!publicDoctor) return res.sendStatus(404);
    res.sendFile(resolve(doctorPhotoDirectory, filename), { maxAge: '1d', immutable: true }, (error) => {
      if (error) next(error);
    });
  } catch (error) {
    next(error);
  }
});

app.get('/api/health', (_req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.status(connected ? 200 : 503).json({ status: connected ? 'ok' : 'database_unavailable', database: connected ? 'connected' : 'disconnected' });
});

app.use('/api', requireDatabase);
app.use('/api/doctors', doctorsRouter);
app.use('/api/requests', requestsRouter);
app.use('/api/auth', authRouter);
app.use('/api/complaints', complaintsRouter);
app.use('/api/advertising', advertisingRouter);
app.use('/api/organization', organizationRouter);
app.use('/api/admin', adminRouter);
app.use('/api/content', contentRouter);
app.use(express.static(webDist));

app.use((error, _req, res, _next) => {
  console.error(error);
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ message: 'اطلاعات ارسال‌شده معتبر نیست.' });
  }
  if (error.code === 11000) return res.status(409).json({ message: 'این درخواست قبلاً ثبت شده است.' });
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ message: 'سامانه در دسترس نیست؛ اتصال پایگاه داده برقرار نشده است.' });
  }
  res.status(500).json({ message: 'خطای داخلی سامانه رخ داد.' });
});

app.listen(port, () => console.log(`Ilam Medical Council API listening on http://localhost:${port}`));

if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((error) => console.error('MongoDB connection failed:', error.message));
} else {
  console.error('MONGODB_URI is not configured; database-backed APIs will return 503.');
}
