export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    message?: string;
    statusCode: number;
    timestamp: string;
    pagination?: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}
export declare class ResponseUtil {
    static success<T>(data: T, message?: string, statusCode?: number): ApiResponse<T>;
    static error(message?: string, statusCode?: number): ApiResponse;
    static paginated<T>(data: T[], total: number, page: number, limit: number, message?: string): ApiResponse<T[]>;
}
