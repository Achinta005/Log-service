const LoginLog = require("../models/LoginLog");
const AuditLog = require("../models/AuditLog");
const ActivityLog = require("../models/ActivityLog");
const SecurityEvent = require("../models/SecurityEvent");
const axios = require("axios");

const emitActivityEvent = async (saved,eventType, overrides = {}) => {
  try {
    console.log(`event type - ${eventType} data- ${saved}`)
    await axios.post(
      `${process.env.MAIN_SERVER_URL}/admin/events/activity-created`,
      {
        _id: saved._id.toString(),
        type: overrides.type ??saved.metadata?.action?? saved.eventType ?? "UNKNOWN",
        action: overrides.action ?? saved.eventLabel ?? saved.eventType ?? "UNKNOWN",
        metadata: saved.metadata ?? {},
        userId: saved.userId ?? null,
        entityId: saved.metadata?.entityId ?? saved.metadata?.projectId ?? saved.userId ?? null,
        status: saved.metadata?.status ?? "completed",
        timestamp: saved.timestamp ?? saved.createdAt ?? new Date(),
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.warn(err)
  }
};

const CreateActivityLog = async (req, res) => {
  try {
    const {
      userId,
      eventType,
      eventCategory,
      eventLabel,
      eventValue,
      page,
      referrer,
      sessionId,
      ipAddress,
      userAgent,
      duration,
      metadata,
    } = req.body;

    // userId, eventType, eventCategory are required
    if (!userId || !eventType || !eventCategory) {
      return res.status(400).json({
        success: false,
        message: "userId, eventType, and eventCategory are required",
      });
    }

    const activity = new ActivityLog({
      userId,
      eventType,
      eventCategory,
      eventLabel,
      eventValue,
      page,
      referrer,
      sessionId: sessionId ?? "",
      ipAddress: ipAddress ?? "",
      userAgent: userAgent ?? "",
      duration,
      metadata,
      timestamp: new Date(),
    });

    const saved = await activity.save();

    await emitActivityEvent(saved,"CreateActivityLog")

    return res.status(201).json({
      success: true,
      data: saved,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const CreateLoginLog = async (req, res) => {
  try {
    const {
      userId,
      email,
      loginMethod,
      provider,
      success,
      failureReason,
      ipAddress,
      userAgent,
      device,
      browser,
      os,
      location,
      mfaUsed,
      sessionId,
    } = req.body;

    if (
      !userId ||
      !email ||
      !loginMethod ||
      !ipAddress ||
      !userAgent ||
      !device ||
      !browser ||
      !os
    ) {
      return res.status(400).json({
        success: false,
        message:
          "userId, email, loginMethod, ipAddress, userAgent, device, browser, and os are required",
      });
    }

    const log = new LoginLog({
      userId,
      email,
      loginMethod,
      provider,
      success,
      failureReason,
      ipAddress,
      userAgent,
      device,
      browser,
      os,
      location: location ?? {},
      mfaUsed: mfaUsed ?? false,
      sessionId,
      createdAt: new Date(),
    });

    const saved = await log.save();

    return res.status(201).json({
      success: true,
      data: saved,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const CreateAuditLog = async (req, res) => {
  try {
    const {
      userId,
      action,
      resource,
      resourceId,
      changes,
      ipAddress,
      userAgent,
      performedBy,
      metadata,
    } = req.body;

    if (!userId || !action || !resource || !ipAddress || !userAgent) {
      return res.status(400).json({
        success: false,
        message:
          "userId, action, resource, ipAddress, and userAgent are required",
      });
    }

    const log = new AuditLog({
      userId,
      action,
      resource,
      resourceId,
      changes: changes ?? {},
      ipAddress,
      userAgent,
      performedBy,
      metadata,
      timestamp: new Date(),
    });

    const saved = await log.save();

    return res.status(201).json({
      success: true,
      data: saved,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const CreateSecurityEvent = async (req, res) => {
  try {
    const {
      userId,
      eventType,
      severity,
      description,
      ipAddress,
      userAgent,
      location,
      actionTaken,
      resolved,
      resolvedAt,
      resolvedBy,
      metadata,
    } = req.body;

    if (!eventType || !severity || !description || !ipAddress || !userAgent) {
      return res.status(400).json({
        success: false,
        message:
          "eventType, severity, description, ipAddress, and userAgent are required",
      });
    }

    const event = new SecurityEvent({
      userId,
      eventType,
      severity,
      description,
      ipAddress,
      userAgent,
      location: location ?? {},
      actionTaken,
      resolved: resolved ?? false,
      resolvedAt,
      resolvedBy,
      metadata,
      timestamp: new Date(),
    });

    const saved = await event.save();

    return res.status(201).json({
      success: true,
      data: saved,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  CreateActivityLog,
  CreateLoginLog,
  CreateAuditLog,
  CreateSecurityEvent,
};
