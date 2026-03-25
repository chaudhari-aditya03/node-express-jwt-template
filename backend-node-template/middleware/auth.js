const jwt = require('jsonwebtoken');

const auth = (roles = []) => {
  if (typeof roles === 'string') roles = [roles];
  return (req, res, next) => {
    const token = req.header('Authorization');
    if (!token) return res.status(401).json({ success: false, message: 'Access denied' });
    try {
      const verified = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET || 'SECRET');
      req.user = verified;
      if (roles.length && !roles.includes(verified.role)) {
        return res.status(403).json({ success: false, message: 'Forbidden: Insufficient role' });
      }
      next();
    } catch {
      res.status(400).json({ success: false, message: 'Invalid token' });
    }
  };
};

module.exports = auth;
