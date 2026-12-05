import mongoose from 'mongoose';

const doctorRegistrationOtpSchema = new mongoose.Schema({
  phone: { type: String, required: true, unique: true, index: true },
  codeHash: { type: String, required: true, select: false },
  attempts: { type: Number, default: 0 },
  blockedUntil: { type: Date },
  expiresAt: { type: Date, required: true, expires: 0 },
}, { timestamps: true });

export default mongoose.model('DoctorRegistrationOtp', doctorRegistrationOtpSchema);
