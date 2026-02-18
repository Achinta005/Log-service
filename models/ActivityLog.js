const mongoose = require('mongoose');

const ActivityLogSchema = new mongoose.Schema(
  {
    userId:        { type: String, required: true, index: true },
    eventType:     { type: String, required: true, index: true },
    eventCategory: { type: String, required: true, index: true },
    eventLabel:    String,
    eventValue:    Number,
    page:          String,
    referrer:      String,
    sessionId:     { type: String, default: '' },
    ipAddress:     { type: String, default: '' },
    userAgent:     { type: String, default: '' },
    duration:      Number,
    metadata:      { type: Object },
    timestamp:     { type: Date, default: Date.now, index: true },
  },
  { collection: 'activity_logs', timestamps: false }
);

module.exports = mongoose.model('ActivityLog', ActivityLogSchema);