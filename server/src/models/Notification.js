import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null, index: true },
  recipientRole: { type: String, trim: true, maxlength: 80, default: '' },
  title: { type: String, required: true, trim: true, maxlength: 160 },
  message: { type: String, required: true, trim: true, maxlength: 1000 },
  entityType: { type: String, trim: true, maxlength: 80, default: '' },
  entityId: { type: mongoose.Schema.Types.Mixed, default: null },
  readAt: { type: Date, default: null, index: true },
}, { timestamps: true });

export default mongoose.model('Notification', notificationSchema);
