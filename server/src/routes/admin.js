import { Router } from 'express';
import bcrypt from 'bcryptjs';
import Complaint from '../models/Complaint.js';
import AdvertisingRequest from '../models/AdvertisingRequest.js';
import BoardMember from '../models/BoardMember.js';
import OrganizationUnit from '../models/OrganizationUnit.js';
import AuditLog from '../models/AuditLog.js';
import Doctor from '../models/Doctor.js';
import User from '../models/User.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/dashboard', requireAuth(['admin.manage']), async (_req, res, next) => {
  try {
    const [
      complaintTotal,
      complaintNew,
      complaintReview,
      complaintClosed,
      advertisingTotal,
      advertisingPending,
      boardActive,
      doctorPending,
      recentActivity,
    ] = await Promise.all([
      Complaint.countDocuments({ deletedAt: null }),
      Complaint.countDocuments({ deletedAt: null, status: 'ثبت نهایی' }),
      Complaint.countDocuments({ deletedAt: null, status: { $in: ['در انتظار بررسی', 'ارجاع به کارشناس', 'در حال بررسی', 'نیازمند اطلاعات تکمیلی'] } }),
      Complaint.countDocuments({ deletedAt: null, status: 'مختومه' }),
      AdvertisingRequest.countDocuments({ deletedAt: null }),
      AdvertisingRequest.countDocuments({ deletedAt: null, status: { $in: ['ثبت شده', 'در انتظار بررسی', 'نقص مدارک', 'در حال بررسی'] } }),
      BoardMember.countDocuments({ active: true }),
      Doctor.countDocuments({ $or: [{ identityStatus: 'pending' }, { reviewStatus: 'pending' }] }),
      AuditLog.find().sort({ createdAt: -1 }).limit(12).populate('actor', 'name role').lean(),
    ]);
    res.json({
      stats: { complaintTotal, complaintNew, complaintReview, complaintClosed, advertisingTotal, advertisingPending, boardActive, doctorPending },
      recentActivity,
    });
  } catch (error) {
    next(error);
  }
});

router.get('/audit', requireAuth(['admin.manage']), async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(10, Number(req.query.limit) || 30));
    const [items, total] = await Promise.all([
      AuditLog.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).populate('actor', 'name role').lean(),
      AuditLog.countDocuments(),
    ]);
    res.json({ items, total, page, limit });
  } catch (error) {
    next(error);
  }
});

router.get('/organization', requireAuth(['admin.manage']), async (_req, res, next) => {
  try {
    const [board, units] = await Promise.all([
      BoardMember.find().sort({ order: 1, name: 1 }).lean(),
      OrganizationUnit.find().sort({ order: 1, title: 1 }).lean(),
    ]);
    res.json({ board, units });
  } catch (error) {
    next(error);
  }
});

router.get('/users', requireAuth(['admin.manage']), async (_req, res, next) => {
  try {
    const users = await User.find().select('name email role active createdAt').sort({ createdAt: -1 }).lean();
    res.json({ users });
  } catch (error) {
    next(error);
  }
});

router.post('/users', requireAuth(['admin.manage']), async (req, res, next) => {
  try {
    const allowedRoles = ['member', 'staff', 'organization_admin', 'super_admin', 'admin'];
    const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body.password === 'string' ? req.body.password : '';
    const role = allowedRoles.includes(req.body.role) ? req.body.role : '';
    if (name.length < 3 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 12 || !role) {
      return res.status(400).json({ message: 'نام، ایمیل، گذرواژه حداقل ۱۲ نویسه و نقش معتبر وارد کنید.' });
    }
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: 'این ایمیل قبلاً ثبت شده است.' });
    const user = await User.create({
      name,
      email,
      passwordHash: await bcrypt.hash(password, 12),
      role,
      active: true,
    });
    res.status(201).json({ user: { id: user.id, name: user.name, email: user.email, role: user.role, active: true } });
  } catch (error) {
    next(error);
  }
});

router.patch('/users/:id/role', requireAuth(['admin.manage']), async (req, res, next) => {
  try {
    const allowedRoles = ['member', 'staff', 'organization_admin', 'super_admin', 'admin'];
    if (!allowedRoles.includes(req.body.role)) return res.status(400).json({ message: 'نقش کاربری معتبر نیست.' });
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: { role: req.body.role } },
      { new: true, runValidators: true },
    ).select('name email role');
    if (!user) return res.status(404).json({ message: 'کاربر پیدا نشد.' });
    res.json({ user });
  } catch (error) {
    next(error);
  }
});

export default router;
