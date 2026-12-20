import mongoose from 'mongoose';

const auditLogSchema = new mongoose.Schema({
  actor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  action: { type: String, required: true, maxlength: 120, index: true },
  entityType: { type: String, required: true, maxlength: 120, index: true },
  entityId: { type: mongoose.Schema.Types.Mixed },
  before: { type: mongoose.Schema.Types.Mixed },
  after: { type: mongoose.Schema.Types.Mixed },
  ip: { type: String, maxlength: 80 },
  userAgent: { type: String, maxlength: 500 },
}, { timestamps: true });

export default mongoose.model('AuditLog', auditLogSchema);
