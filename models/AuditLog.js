const mongoose = require('mongoose');

const AuditLogSchema = new mongoose.Schema(
  {
    userId:     { type: String, required: true },
    action:     { type: String, required: true },
    resource:   { type: String, required: true },
    resourceId: String,
    changes: {
      before: { type: Object },
      after:  { type: Object },
    },
    ipAddress:   { type: String, required: true },
    userAgent:   { type: String, required: true },
    performedBy: String,
    metadata:    { type: Object },
    timestamp:   { type: Date, default: Date.now },
  },
  { collection: 'audit_logs', timestamps: false }
);

module.exports = mongoose.model('AuditLog', AuditLogSchema);