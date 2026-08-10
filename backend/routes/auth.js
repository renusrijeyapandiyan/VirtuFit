const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

// POST /api/auth/register  { name, email, password }
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' });
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(409).json({ error: 'Account already exists' });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email: email.toLowerCase(), passwordHash });
    const token = jwt.sign({ uid: user._id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { name: user.name, email: user.email } });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/auth/login  { email, password }
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || '').toLowerCase() });
    if (!user || !user.passwordHash) return res.status(401).json({ error: 'Incorrect email or password' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: 'Incorrect email or password' });
    const token = jwt.sign({ uid: user._id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { name: user.name, email: user.email } });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Middleware: verify JWT (or swap for Firebase's verifyIdToken)
function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Missing token' });
  try {
    req.uid = jwt.verify(token, JWT_SECRET).uid;
    next();
  } catch { res.status(401).json({ error: 'Invalid or expired token' }); }
}

// PUT /api/auth/profile  { height, weight, bodyType, style }
router.put('/profile', requireAuth, async (req, res) => {
  const { height, weight, bodyType, style } = req.body;
  const user = await User.findByIdAndUpdate(
    req.uid,
    { profile: { height, weight, bodyType, style } },
    { new: true }
  );
  res.json({ profile: user.profile });
});

module.exports = router;
module.exports.requireAuth = requireAuth;
