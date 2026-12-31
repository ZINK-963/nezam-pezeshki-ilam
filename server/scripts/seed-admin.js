import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import User from '../src/models/User.js';

if (!process.env.MONGODB_URI || !process.env.ADMIN_SEED_EMAIL || !process.env.ADMIN_SEED_PASSWORD) {
  console.error('MONGODB_URI, ADMIN_SEED_EMAIL, and ADMIN_SEED_PASSWORD are required.');
  process.exitCode = 1;
} else {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const email = process.env.ADMIN_SEED_EMAIL.trim().toLowerCase();
    const existing = await User.findOne({ email }).select('_id');
    if (existing) {
      console.log(`Administrator ${email} already exists; no changes made.`);
    } else {
      await User.create({
        name: 'مدیر سامانه',
        email,
        passwordHash: await bcrypt.hash(process.env.ADMIN_SEED_PASSWORD, 12),
        role: 'super_admin',
      });
      console.log(`Local administrator ${email} created.`);
    }
  } finally {
    await mongoose.disconnect();
  }
}
