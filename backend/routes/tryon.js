const router = require('express').Router();
const SavedLook = require('../models/SavedLook');
const { requireAuth } = require('./auth');

// POST /api/tryon/save  { productId, imageUrl }
// imageUrl: upload the canvas.toDataURL() snapshot to Firebase Storage/Cloudinary
// first (client or a signed-upload endpoint), then store the resulting URL here.
router.post('/save', requireAuth, async (req, res) => {
  const { productId, imageUrl } = req.body;
  const look = await SavedLook.create({ user: req.uid, product: productId, imageUrl });
  res.json(look);
});

// GET /api/tryon/mine
router.get('/mine', requireAuth, async (req, res) => {
  const looks = await SavedLook.find({ user: req.uid }).populate('product').sort({ createdAt: -1 });
  res.json(looks);
});

// DELETE /api/tryon/:id
router.delete('/:id', requireAuth, async (req, res) => {
  await SavedLook.deleteOne({ _id: req.params.id, user: req.uid });
  res.json({ ok: true });
});

module.exports = router;
