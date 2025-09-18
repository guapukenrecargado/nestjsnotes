import { Post } from './post.entity';
import { Comment } from './comment.entity';
import { Notification } from './notification.entity';
export declare class User {
    id: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    avatar?: string;
    isActive: boolean;
    isEmailVerified: boolean;
    lastLoginAt?: Date;
    createdAt: Date;
    updatedAt: Date;
    posts: Post[];
    comments: Comment[];
    notifications: Notification[];
    get fullName(): string;
    hashPassword(): Promise<void>;
    validatePassword(password: string): Promise<boolean>;
}
