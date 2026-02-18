const router = require('express').Router();
const { requirePermission } = require('../middleware/keyMiddleware');
const validateKey = require('../controller/apiKeyController');

router.post('/valid', requirePermission('admin'), validateKey.validateKey);

module.exports = router;