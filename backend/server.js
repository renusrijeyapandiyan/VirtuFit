/**
 * VirtuFit — reference backend
 * -----------------------------------------------------------
 * This is a starting skeleton that mirrors the tech stack from
 * the project slides (Node.js, MongoDB Atlas, Firebase Auth).
 * The shipped frontend/ works standalone against localStorage,
 * so none of this is required to open the demo — wire it up
 * when you're ready to move from prototype to a real backend.
 * -----------------------------------------------------------
 */
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const tryonRoutes = require('./routes/tryon');

const app = express();
app.use(cors());
app.use(express.json({ limit: '15mb' })); // generous limit — try-on captures are base64 images

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/tryon', tryonRoutes);

app.get('/api/health', (req, res) => res.json({ ok: true, service: 'virtufit-backend' }));

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI;

async function start() {
  if (MONGO_URI) {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB Atlas');
  } else {
    console.log('MONGO_URI not set — running without a database connection (routes will error). See .env.example.');
  }
  app.listen(PORT, () => console.log(`VirtuFit backend listening on :${PORT}`));
}

start();
