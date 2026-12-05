import mongoose from 'mongoose';

const serviceRequestSchema = new mongoose.Schema({
  ticketId: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 100 },
  phone: { type: String, required: true, trim: true, match: /^09\d{9}$/ },
  category: { type: String, required: true, enum: ['راهنمایی خدمات', 'آموزش و بازآموزی', 'امور اعضا', 'پیشنهاد و انتقاد', 'پیگیری شکایت'] },
  message: { type: String, required: true, trim: true, minlength: 10, maxlength: 1500 },
  status: { type: String, enum: ['new', 'in_review', 'resolved'], default: 'new' },
}, { timestamps: true });

export default mongoose.model('ServiceRequest', serviceRequestSchema);
