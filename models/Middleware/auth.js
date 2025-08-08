const jwt = require('jsonwebtoken');
const JWT_SECRET = 'samacenter';

exports.verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ message: 'مطلوب توكن' });
  }

  const token = authHeader.split(' ')[1]; // Authorization: Bearer <token>

  if (!token) {
    return res.status(401).json({ message: 'توكن غير موجود' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'توكن غير صالح' });
    }

    req.user = user; // بيانات المستخدم
    next();
  });
};
