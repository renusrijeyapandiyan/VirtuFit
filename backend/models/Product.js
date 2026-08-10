const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true }, // Outerwear | Tops | Dresses | Bottoms
  price: { type: Number, required: true },     // in paise/cents, or smallest currency unit
  sizes: [{ type: String }],
  fit: String,
  imageUrl: String,      // Cloudinary / Firebase Storage product photo
  overlayAsset: String,  // transparent PNG/SVG used for the AR overlay
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
