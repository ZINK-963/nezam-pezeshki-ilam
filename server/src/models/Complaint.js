import mongoose from 'mongoose';

const statusHistorySchema = new mongoose.Schema({
  status: { type: String, required: true },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  publicDescription: { type: String, trim: true, maxlength: 1500, default: '' },
  changedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  changedAt: { type: Date, default: Date.now },
}, { _id: true });

const attachmentSchema = new mongoose.Schema({
  filename: { type: String, required: true },
  originalName: { type: String, required: true, maxlength: 255 },
  mimeType: { type: String, required: true },
  size: { type: Number, required: true },
  uploadedAt: { type: Date, default: Date.now },
}, { _id: true });

const complaintSchema = new mongoose.Schema({
  ticketId: { type: String, required: true, unique: true, index: true },
  phoneHash: { type: String, required: true, index: true, select: false },
  name: { type: String, required: true, trim: true, maxlength: 100 },
  phone: { type: String, required: true, trim: true, match: /^09\d{9}$/, select: false },
  nationalId: { type: String, trim: true, maxlength: 10, select: false },
  email: { type: String, trim: true, lowercase: true, maxlength: 160, select: false },
  subject: { type: String, required: true, trim: true, maxlength: 160 },
  category: { type: String, required: true, trim: true, maxlength: 100 },
  against: { type: String, trim: true, maxlength: 160 },
  description: { type: String, required: true, trim: true, minlength: 20, maxlength: 4000 },
  occurredAt: { type: Date },
  location: { type: String, trim: true, maxlength: 200 },
  status: { type: String, enum: ['ثبت اولیه', 'ثبت نهایی', 'در انتظار بررسی', 'ارجاع به کارشناس', 'در حال بررسی', 'نیازمند اطلاعات تکمیلی', 'پاسخ ثبت شده', 'مختومه', 'رد درخواست'], default: 'ثبت نهایی', index: true },
  publicResponse: { type: String, trim: true, maxlength: 4000, default: '' },
  internalNotes: { type: String, trim: true, maxlength: 6000, default: '', select: false },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  attachments: [attachmentSchema],
  statusHistory: [statusHistorySchema],
  deletedAt: { type: Date, default: null, select: false },
}, { timestamps: true });

complaintSchema.index({ status: 1, createdAt: -1 });
complaintSchema.index({ subject: 'text', description: 'text', against: 'text' });

export default mongoose.model('Complaint', complaintSchema);
