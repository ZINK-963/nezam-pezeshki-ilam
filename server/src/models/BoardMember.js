import mongoose from 'mongoose';

const boardMemberSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  role: { type: String, required: true, trim: true, maxlength: 160 },
  education: { type: String, trim: true, maxlength: 200 },
  biography: { type: String, trim: true, maxlength: 3000 },
  photoUrl: { type: String, trim: true, maxlength: 300 },
  termStart: { type: Date },
  termEnd: { type: Date },
  order: { type: Number, default: 0, index: true },
  active: { type: Boolean, default: true, index: true },
  isDemo: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model('BoardMember', boardMemberSchema);
