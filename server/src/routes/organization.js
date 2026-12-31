import { Router } from 'express';
import BoardMember from '../models/BoardMember.js';
import OrganizationUnit from '../models/OrganizationUnit.js';
import AuditLog from '../models/AuditLog.js';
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

router.get('/board', async (_req, res, next) => {
  try {
    const members = await BoardMember.find({ active: true, isDemo: { $ne: true } }).sort({ order: 1, name: 1 }).lean();
    res.json({ members });
  } catch (error) {
    next(error);
  }
});

router.get('/board/:id', async (req, res, next) => {
  try {
    const member = await BoardMember.findOne({ _id: req.params.id, active: true, isDemo: { $ne: true } }).lean();
    if (!member) return res.status(404).json({ message: 'عضو هیئت‌مدیره پیدا نشد.' });
    res.json({ member });
  } catch (error) {
    next(error);
  }
});

router.get('/units', async (_req, res, next) => {
  try {
    const units = await OrganizationUnit.find({ active: true, isDemo: { $ne: true } }).sort({ order: 1, title: 1 }).lean();
    res.json({ units });
  } catch (error) {
    next(error);
  }
});

router.get('/units/:slug', async (req, res, next) => {
  try {
    const unit = await OrganizationUnit.findOne({ slug: req.params.slug, active: true, isDemo: { $ne: true } }).lean();
    if (!unit) return res.status(404).json({ message: 'واحد سازمانی پیدا نشد.' });
    res.json({ unit });
  } catch (error) {
    next(error);
  }
});

router.post('/board', requireAuth(['admin.manage']), async (req, res, next) => {
  try {
    const member = await BoardMember.create(req.body);
    await audit(req, 'board_member.created', 'BoardMember', member._id, null, member.toObject());
    res.status(201).json({ member });
  } catch (error) {
    next(error);
  }
});

router.patch('/board/:id', requireAuth(['admin.manage']), async (req, res, next) => {
  try {
    const before = await BoardMember.findById(req.params.id);
    if (!before) return res.status(404).json({ message: 'عضو هیئت‌مدیره پیدا نشد.' });
    const beforeObject = before.toObject();
    Object.assign(before, req.body);
    await before.save();
    await audit(req, 'board_member.updated', 'BoardMember', before._id, beforeObject, before.toObject());
    res.json({ member: before });
  } catch (error) {
    next(error);
  }
});

router.delete('/board/:id', requireAuth(['admin.manage']), async (req, res, next) => {
  try {
    const member = await BoardMember.findById(req.params.id);
    if (!member) return res.status(404).json({ message: 'عضو هیئت‌مدیره پیدا نشد.' });
    member.active = false;
    await member.save();
    await audit(req, 'board_member.disabled', 'BoardMember', member._id, { active: true }, { active: false });
    res.json({ member });
  } catch (error) {
    next(error);
  }
});

router.post('/units', requireAuth(['admin.manage']), async (req, res, next) => {
  try {
    const unit = await OrganizationUnit.create(req.body);
    await audit(req, 'organization_unit.created', 'OrganizationUnit', unit._id, null, unit.toObject());
    res.status(201).json({ unit });
  } catch (error) {
    next(error);
  }
});

router.patch('/units/:id', requireAuth(['admin.manage']), async (req, res, next) => {
  try {
    const before = await OrganizationUnit.findById(req.params.id);
    if (!before) return res.status(404).json({ message: 'واحد سازمانی پیدا نشد.' });
    const beforeObject = before.toObject();
    Object.assign(before, req.body);
    await before.save();
    await audit(req, 'organization_unit.updated', 'OrganizationUnit', before._id, beforeObject, before.toObject());
    res.json({ unit: before });
  } catch (error) {
    next(error);
  }
});

router.delete('/units/:id', requireAuth(['admin.manage']), async (req, res, next) => {
  try {
    const unit = await OrganizationUnit.findById(req.params.id);
    if (!unit) return res.status(404).json({ message: 'واحد سازمانی پیدا نشد.' });
    unit.active = false;
    await unit.save();
    await audit(req, 'organization_unit.disabled', 'OrganizationUnit', unit._id, { active: true }, { active: false });
    res.json({ unit });
  } catch (error) {
    next(error);
  }
});

export default router;
