const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
  height: Number,       // cm
  weight: Number,       // kg
  bodyType: String,     // Slim | Average | Athletic | Curvy
  style: String,        // Any | Minimal | Structured | Streetwear | Feminine
}, { _id: false });

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String }, // omit if using Firebase Auth exclusively
  firebaseUid: { type: String },  // set when using Firebase Auth
  photoUrl: { type: String },     // Firebase Storage / Cloudinary URL of the uploaded/captured photo
  profile: ProfileSchema,
  wishlist: [{ type: String }],   // product ids
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
