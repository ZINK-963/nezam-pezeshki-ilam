import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ['member', 'staff', 'organization_admin', 'super_admin', 'admin'], default: 'member' },
  active: { type: Boolean, default: true, index: true },
}, { timestamps: true });

export default mongoose.model('User', userSchema);
