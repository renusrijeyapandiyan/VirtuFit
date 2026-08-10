const mongoose = require('mongoose');

const SavedLookSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  imageUrl: { type: String, required: true }, // composited try-on snapshot, uploaded to storage
}, { timestamps: true });

module.exports = mongoose.model('SavedLook', SavedLookSchema);
