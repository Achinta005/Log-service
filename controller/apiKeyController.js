const { validateApiKey } = require("../services/apiKeyService");
const SecurityEvent = require("../models/SecurityEvent");

const validateKey = async (req, res) => {
  try {
    const { apiKey, serviceId } = req.body;

    if (!apiKey) {
      return res
        .status(400)
        .json({ success: false, message: "API key is required" });
    }

    if (!serviceId) {
      return res
        .status(400)
        .json({ success: false, message: "serviceId is required" });
    }

    const result = await validateApiKey(apiKey, serviceId);

    if (!result.valid) {
      await new SecurityEvent({
        eventType: "api_key_validation_failed",
        severity: "medium",
        description: `Invalid API key validation attempt: ${result.message}`,
        ipAddress: req.ip || "",
        userAgent: req.get("user-agent") || "",
        resolved: true,
        metadata: {
          reason: result.message,
          attemptedKey: apiKey.substring(0, 10) + "...",
        },
        timestamp: new Date(),
      }).save();

      return res.status(401).json({ success: false, message: result.message });
    }

    return res.status(200).json({
      success: true,
      message: "API key is valid",
      data: result.data,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { validateKey };
