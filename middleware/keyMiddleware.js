const { validateApiKey } = require('../services/apiKeyService');

class KeyMiddleware {
  async validateApiKey(apiKey) {
    return await validateApiKey(apiKey, 'log-service');
  }

  requirePermission = (...requiredPermissions) => {
    return async (req, res, next) => {
      try {
        const apiKey = req.headers["x-api-key"];

        if (!apiKey) {
          return res.status(401).json({
            success: false,
            message: "API key is required in x-api-key header",
          });
        }

        const apiKeyResult = await this.validateApiKey(apiKey);

        if (!apiKeyResult.valid || !apiKeyResult.data) {
          return res.status(401).json({
            success: false,
            message: apiKeyResult.message || "Invalid API key",
          });
        }

        req.apiKey = apiKeyResult.data;

        const scopes = Array.isArray(req.apiKey.scopes) ? req.apiKey.scopes : [];

        const hasPermission =
          scopes.includes("admin") ||
          requiredPermissions.some((perm) => scopes.includes(perm));

        if (!hasPermission) {
          return res.status(403).json({
            success: false,
            message: `Insufficient permissions. Required any of: ${requiredPermissions.join(", ")}`,
          });
        }

        next();
      } catch (error) {
        return res.status(500).json({
          success: false,
          message: "Internal server error",
        });
      }
    };
  };
}

const keyMiddleware = new KeyMiddleware();

module.exports = keyMiddleware;