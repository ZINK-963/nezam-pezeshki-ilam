import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const rolePermissions = {
  member: [],
  staff: ['complaints.read', 'complaints.manage', 'advertising.read', 'advertising.manage'],
  organization_admin: ['admin.manage'],
  super_admin: ['admin.manage'],
  admin: ['admin.manage'],
};

export function requireAuth(requiredPermissions = []) {
  return async (req, res, next) => {
    const secret = process.env.JWT_SECRET;
    const authorization = req.get('authorization') || '';
    const token = authorization.startsWith('Bearer ') ? authorization.slice(7) : '';
    if (!secret || secret.length < 32 || !token) {
      return res.status(401).json({ message: 'برای دسترسی به این بخش، ورود لازم است.' });
    }
    try {
      const claims = jwt.verify(token, secret);
      if (!claims?.sub || !claims?.role) return res.status(401).json({ message: 'نشست ورود معتبر نیست.' });
      const user = await User.findById(claims.sub).select('role active').lean();
      if (!user || user.active === false) {
        return res.status(401).json({ message: 'حساب کاربری غیرفعال یا نامعتبر است؛ دوباره وارد شوید.' });
      }
      if (user.role !== claims.role) {
        return res.status(401).json({ message: 'نقش کاربری تغییر کرده است؛ دوباره وارد شوید.' });
      }
      const permissions = rolePermissions[user.role] || [];
      const allowed = requiredPermissions.every((permission) => permissions.includes(permission));
      if (!allowed) return res.status(403).json({ message: 'برای این عملیات مجوز ندارید.' });
      req.user = { id: claims.sub, role: claims.role };
      return next();
    } catch {
      return res.status(401).json({ message: 'نشست ورود منقضی یا نامعتبر است؛ دوباره وارد شوید.' });
    }
  };
}
