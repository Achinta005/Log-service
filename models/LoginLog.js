const mongoose = require('mongoose');

const LoginLogSchema = new mongoose.Schema(
  {
    userId:        { type: String, required: true },
    email:         { type: String, required: true },
    loginMethod:   { type: String, enum: ['email', 'oauth', 'magic_link', 'phone'], required: true },
    provider:      String,
    success:       { type: Boolean, required: true },
    failureReason: String,
    ipAddress:     { type: String, required: true },
    userAgent:     { type: String, required: true },
    device:        { type: String, required: true },
    browser:       { type: String, required: true },
    os:            { type: String, required: true },
    location: {
      country:   String,
      city:      String,
      latitude:  Number,
      longitude: Number,
    },
    mfaUsed:   { type: Boolean, default: false },
    sessionId: String,
    createdAt: { type: Date, default: Date.now },
  },
  { collection: 'login_logs', timestamps: false }
);

module.exports = mongoose.model('LoginLog', LoginLogSchema);