import mongoose from 'mongoose';

const organizationUnitSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 160 },
  slug: { type: String, required: true, unique: true, trim: true, maxlength: 160 },
  parent: { type: mongoose.Schema.Types.ObjectId, ref: 'OrganizationUnit', default: null, index: true },
  leadName: { type: String, trim: true, maxlength: 120, default: '' },
  duties: { type: String, trim: true, maxlength: 4000, default: '' },
  order: { type: Number, default: 0, index: true },
  active: { type: Boolean, default: true, index: true },
  isDemo: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model('OrganizationUnit', organizationUnitSchema);
