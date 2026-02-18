const pool = require('../config/postgres');

const validateApiKey = async (rawKey, serviceId) => {
  const { rows } = await pool.query(
    'SELECT * FROM api_keys WHERE key = $1 AND "serviceId" = $2 LIMIT 1',
    [rawKey, serviceId]
  );

  const key = rows[0];

  if (!key) {
    return { valid: false, message: 'Invalid API key' };
  }

  if (!key.isActive) {
    return { valid: false, message: 'API key is inactive' };
  }

  if (new Date(key.expiresAt) <= new Date()) {
    return { valid: false, message: 'API key has expired' };
  }

  await pool.query(
    'UPDATE api_keys SET "lastUsedAt" = $1 WHERE id = $2',
    [new Date(), key.id]
  );

  return {
    valid: true,
    data: {
      serviceId: key.serviceId,
      scopes: key.scopes,
      permissions: key.scopes,
      name: key.name,
      expiresAt: key.expiresAt,
    },
  };
};

module.exports = { validateApiKey };