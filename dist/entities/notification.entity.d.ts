import { User } from './user.entity';
export declare enum NotificationType {
    POST_LIKE = "post_like",
    POST_COMMENT = "post_comment",
    COMMENT_LIKE = "comment_like",
    USER_FOLLOW = "user_follow",
    SYSTEM = "system"
}
export declare class Notification {
    id: string;
    title: string;
    message: string;
    type: NotificationType;
    isRead: boolean;
    data?: string;
    createdAt: Date;
    user: User;
    userId: string;
}
