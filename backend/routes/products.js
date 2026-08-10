const router = require('express').Router();
const Product = require('../models/Product');

// GET /api/products?category=Tops
router.get('/', async (req, res) => {
  const filter = req.query.category && req.query.category !== 'All' ? { category: req.query.category } : {};
  const products = await Product.find(filter).sort({ createdAt: -1 });
  res.json(products);
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ error: 'Not found' });
  res.json(product);
});

module.exports = router;
