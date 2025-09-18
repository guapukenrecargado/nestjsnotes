"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CACHE_CONSTANTS = exports.RATE_LIMIT_CONSTANTS = exports.FILE_CONSTANTS = exports.DATABASE_CONSTANTS = exports.JWT_CONSTANTS = exports.API_PREFIX = void 0;
exports.API_PREFIX = 'api/v1';
exports.JWT_CONSTANTS = {
    SECRET: 'your-super-secret-jwt-key-change-this-in-production',
    EXPIRES_IN: '7d',
};
exports.DATABASE_CONSTANTS = {
    DEFAULT_PAGE_SIZE: 10,
    MAX_PAGE_SIZE: 100,
};
exports.FILE_CONSTANTS = {
    MAX_FILE_SIZE: 10 * 1024 * 1024,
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
exports.RATE_LIMIT_CONSTANTS = {
    TTL: 60,
    LIMIT: 10,
};
exports.CACHE_CONSTANTS = {
    TTL: 300,
    MAX: 100,
};
//# sourceMappingURL=index.js.map