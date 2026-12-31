import mongoose from 'mongoose';

const organizationEventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 180 },
  summary: { type: String, required: true, trim: true, maxlength: 500 },
  category: { type: String, required: true, trim: true, maxlength: 60 },
  location: { type: String, trim: true, maxlength: 180, default: '' },
  startsAt: { type: Date, required: true, index: true },
  endsAt: { type: Date, default: null },
  registrationUrl: { type: String, trim: true, maxlength: 500, default: '' },
  published: { type: Boolean, default: false, index: true },
  deletedAt: { type: Date, default: null, select: false },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
}, { timestamps: true });

organizationEventSchema.index({ published: 1, startsAt: 1, deletedAt: 1 });

export default mongoose.model('OrganizationEvent', organizationEventSchema);
