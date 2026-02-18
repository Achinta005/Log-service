const express = require("express");
const router = express.Router();
const keyMiddleware = require("../middleware/keyMiddleware");

const logController = require("../controller/logService");

router.post(
  "/create-activity-log",
  keyMiddleware.requirePermission("admin"),
  logController.CreateActivityLog,
);
router.post(
  "/create-login-log",
  keyMiddleware.requirePermission("admin"),
  logController.CreateLoginLog,
);
router.post(
  "/create-audit-log",
  keyMiddleware.requirePermission("admin"),
  logController.CreateAuditLog,
);
router.post(
  "/create-security-event",
  keyMiddleware.requirePermission("admin"),
  logController.CreateSecurityEvent,
);

module.exports = router;
