const mongoose = require('mongoose');

const SecurityEventSchema = new mongoose.Schema(
  {
    userId:      String,
    eventType:   { type: String, required: true },
    severity:    { type: String, enum: ['low', 'medium', 'high', 'critical'], required: true },
    description: { type: String, required: true },
    ipAddress:   { type: String, required: true },
    userAgent:   { type: String, required: true },
    location: {
      country: String,
      city:    String,
    },
    actionTaken: String,
    resolved:    { type: Boolean, default: false },
    resolvedAt:  Date,
    resolvedBy:  String,
    metadata:    { type: Object },
    timestamp:   { type: Date, default: Date.now },
  },
  { collection: 'security_events', timestamps: false }
);

module.exports = mongoose.model('SecurityEvent', SecurityEventSchema);