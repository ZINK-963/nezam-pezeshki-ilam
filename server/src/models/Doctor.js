import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  membershipNumber: { type: String, required: true, trim: true, unique: true, index: true },
  specialty: { type: String, required: true, trim: true, maxlength: 80, index: true },
  title: { type: String, trim: true, maxlength: 100 },
  education: { type: String, trim: true, maxlength: 120 },
  phone: { type: String, trim: true, match: /^09\d{9}$/ },
  photoUrl: { type: String, trim: true, maxlength: 300 },
  phoneVerified: { type: Boolean, default: false },
  identityStatus: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending', index: true },
  reviewStatus: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'approved', index: true },
  city: { type: String, default: 'ایلام', trim: true, maxlength: 80 },
  licenseStatus: { type: String, enum: ['active', 'inactive'], default: 'active', index: true },
}, { timestamps: true });

doctorSchema.index({ name: 'text', specialty: 'text', membershipNumber: 'text' });

export default mongoose.model('Doctor', doctorSchema);
