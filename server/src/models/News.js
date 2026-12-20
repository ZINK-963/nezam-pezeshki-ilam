import mongoose from 'mongoose';

const newsSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 220 },
  summary: { type: String, trim: true, maxlength: 600, default: '' },
  body: { type: String, trim: true, maxlength: 50000, default: '' },
  category: { type: String, trim: true, maxlength: 80, default: 'خبر سازمان' },
  imageUrl: { type: String, trim: true, maxlength: 500, default: '' },
  published: { type: Boolean, default: false, index: true },
  publishedAt: { type: Date, default: null, index: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  deletedAt: { type: Date, default: null, select: false },
}, { timestamps: true });

newsSchema.index({ title: 'text', summary: 'text', body: 'text' });

export default mongoose.model('News', newsSchema);
