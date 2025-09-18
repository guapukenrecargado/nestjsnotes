import { NotificationsService } from './notifications.service';
import { User } from '../../entities/user.entity';
export declare class NotificationsController {
    private readonly notificationsService;
    constructor(notificationsService: NotificationsService);
    findAll(user: User, page?: number, limit?: number): Promise<{
        notifications: import("../../entities/notification.entity").Notification[];
        total: number;
    }>;
    findUnread(user: User): Promise<import("../../entities/notification.entity").Notification[]>;
    getUnreadCount(user: User): Promise<{
        count: number;
    }>;
    markAsRead(id: string, user: User): Promise<import("../../entities/notification.entity").Notification>;
    markAllAsRead(user: User): Promise<void>;
    remove(id: string, user: User): Promise<void>;
}
