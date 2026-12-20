import jwt from 'jsonwebtoken';

const rolePermissions = {
  member: [],
  staff: ['complaints.read', 'complaints.manage', 'advertising.read', 'advertising.manage'],
  organization_admin: ['*'],
  super_admin: ['*'],
  admin: ['*'],
};

export function requireAuth(requiredPermissions = []) {
  return (req, res, next) => {
    const secret = process.env.JWT_SECRET;
    const authorization = req.get('authorization') || '';
    const token = authorization.startsWith('Bearer ') ? authorization.slice(7) : '';
    if (!secret || secret.length < 32 || !token) {
      return res.status(401).json({ message: 'برای دسترسی به این بخش، ورود لازم است.' });
    }
    try {
      const claims = jwt.verify(token, secret);
      if (!claims?.sub || !claims?.role) return res.status(401).json({ message: 'نشست ورود معتبر نیست.' });
      const permissions = rolePermissions[claims.role] || [];
      const allowed = permissions.includes('*')
        || requiredPermissions.every((permission) => permissions.includes(permission));
      if (!allowed) return res.status(403).json({ message: 'برای این عملیات مجوز ندارید.' });
      req.user = { id: claims.sub, role: claims.role };
      return next();
    } catch {
      return res.status(401).json({ message: 'نشست ورود منقضی یا نامعتبر است؛ دوباره وارد شوید.' });
    }
  };
}
