import { Repository } from 'typeorm';
import { Notification, NotificationType } from '../../entities/notification.entity';
export declare class NotificationsService {
    private notificationsRepository;
    constructor(notificationsRepository: Repository<Notification>);
    create(userId: string, title: string, message: string, type?: NotificationType, data?: any): Promise<Notification>;
    findAll(userId: string, page?: number, limit?: number): Promise<{
        notifications: Notification[];
        total: number;
    }>;
    findUnread(userId: string): Promise<Notification[]>;
    markAsRead(id: string, userId: string): Promise<Notification>;
    markAllAsRead(userId: string): Promise<void>;
    remove(id: string, userId: string): Promise<void>;
    getUnreadCount(userId: string): Promise<number>;
}
