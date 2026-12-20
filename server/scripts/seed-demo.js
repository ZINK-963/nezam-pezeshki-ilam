import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../src/models/User.js';
import BoardMember from '../src/models/BoardMember.js';
import OrganizationUnit from '../src/models/OrganizationUnit.js';

if (!process.env.MONGODB_URI) {
  console.error('MONGODB_URI is required.');
  process.exit(1);
}

await mongoose.connect(process.env.MONGODB_URI);

if (process.env.ADMIN_SEED_EMAIL && process.env.ADMIN_SEED_PASSWORD) {
  const email = process.env.ADMIN_SEED_EMAIL.trim().toLowerCase();
  const existing = await User.findOne({ email });
  if (!existing) {
    await User.create({
      name: 'مدیر توسعه سامانه',
      email,
      passwordHash: await bcrypt.hash(process.env.ADMIN_SEED_PASSWORD, 12),
      role: 'super_admin',
    });
    console.log('Demo/super admin created from environment variables.');
  }
}

if (await BoardMember.countDocuments() === 0) {
  await BoardMember.insertMany(Array.from({ length: 7 }, (_, index) => ({
    name: 'نام و نام خانوادگی عضو هیئت‌مدیره',
    role: 'سمت در حال تکمیل',
    education: 'اطلاعات رسمی پس از تأیید سازمان',
    biography: 'این رکورد DEMO است و اطلاعات واقعی سازمان نیست.',
    order: index + 1,
    active: true,
    isDemo: true,
  })));
  console.log('7 DEMO board member records inserted.');
}

if (await OrganizationUnit.countDocuments() === 0) {
  await OrganizationUnit.insertMany([
    { title: 'معاونت امور اعضا و پروانه‌ها', slug: 'members', leadName: 'نام مسئول در حال تکمیل', duties: 'پاسخ‌گویی و پیگیری امور اعضا و پروانه‌ها.', order: 1, active: true, isDemo: true },
    { title: 'معاونت آموزش و پژوهش', slug: 'education', leadName: 'نام مسئول در حال تکمیل', duties: 'هماهنگی آموزش مداوم و رویدادهای علمی.', order: 2, active: true, isDemo: true },
    { title: 'معاونت نظارت و رسیدگی', slug: 'supervision', leadName: 'نام مسئول در حال تکمیل', duties: 'راهنمایی و ارجاع پرونده‌های نظارتی.', order: 3, active: true, isDemo: true },
    { title: 'معاونت پشتیبانی و رفاه', slug: 'support', leadName: 'نام مسئول در حال تکمیل', duties: 'پشتیبانی و خدمات رفاهی اعضا.', order: 4, active: true, isDemo: true },
  ]);
  console.log('4 DEMO organization units inserted.');
}

await mongoose.disconnect();
