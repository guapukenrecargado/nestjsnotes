export const API_PREFIX = 'api/v1';

export const JWT_CONSTANTS = {
  SECRET: 'your-super-secret-jwt-key-change-this-in-production',
  EXPIRES_IN: '7d',
};

export const DATABASE_CONSTANTS = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
};

export const FILE_CONSTANTS = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_MIME_TYPES: [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'application/pdf',
    'text/plain',
  ],
  UPLOAD_PATH: 'uploads',
};

export const RATE_LIMIT_CONSTANTS = {
  TTL: 60, // seconds
  LIMIT: 10, // requests per TTL
};

export const CACHE_CONSTANTS = {
  TTL: 300, // 5 minutes
  MAX: 100, // maximum number of items in cache
};
