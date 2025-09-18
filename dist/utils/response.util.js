"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResponseUtil = void 0;
class ResponseUtil {
    static success(data, message = 'Success', statusCode = 200) {
        return {
            success: true,
            data,
            message,
            statusCode,
            timestamp: new Date().toISOString(),
        };
    }
    static error(message = 'Error', statusCode = 400) {
        return {
            success: false,
            message,
            statusCode,
            timestamp: new Date().toISOString(),
        };
    }
    static paginated(data, total, page, limit, message = 'Success') {
        const totalPages = Math.ceil(total / limit);
        return {
            success: true,
            data,
            message,
            statusCode: 200,
            timestamp: new Date().toISOString(),
            pagination: {
                page,
                limit,
                total,
                totalPages,
            },
        };
    }
}
exports.ResponseUtil = ResponseUtil;
//# sourceMappingURL=response.util.js.map