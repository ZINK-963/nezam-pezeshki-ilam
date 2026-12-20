import mongoose from 'mongoose';

const advertisingAttachmentSchema = new mongoose.Schema({
  filename: { type: String, required: true },
  originalName: { type: String, required: true, maxlength: 255 },
  mimeType: { type: String, required: true },
  size: { type: Number, required: true },
  uploadedAt: { type: Date, default: Date.now },
}, { _id: true });

const advertisingStatusSchema = new mongoose.Schema({
  status: { type: String, required: true },
  publicDescription: { type: String, trim: true, maxlength: 1500, default: '' },
  changedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  changedAt: { type: Date, default: Date.now },
}, { _id: true });

const advertisingRequestSchema = new mongoose.Schema({
  ticketId: { type: String, required: true, unique: true, index: true },
  phoneHash: { type: String, required: true, index: true, select: false },
  applicantName: { type: String, required: true, trim: true, maxlength: 120 },
  phone: { type: String, required: true, trim: true, match: /^09\d{9}$/, select: false },
  organizationName: { type: String, trim: true, maxlength: 160 },
  advertisementType: { type: String, required: true, trim: true, maxlength: 100 },
  mediaPlatform: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, trim: true, minlength: 20, maxlength: 4000 },
  status: { type: String, enum: ['پیش‌نویس', 'ثبت شده', 'در انتظار بررسی', 'نقص مدارک', 'در حال بررسی', 'ارجاع به مرجع مربوطه', 'تأیید شده', 'رد شده', 'تکمیل شده'], default: 'ثبت شده', index: true },
  attachments: [advertisingAttachmentSchema],
  statusHistory: [advertisingStatusSchema],
  officialLicenseStatus: { type: String, enum: ['not_requested', 'pending_official', 'issued', 'rejected'], default: 'not_requested', select: false },
  deletedAt: { type: Date, default: null, select: false },
}, { timestamps: true });

advertisingRequestSchema.index({ status: 1, createdAt: -1 });

export default mongoose.model('AdvertisingRequest', advertisingRequestSchema);
