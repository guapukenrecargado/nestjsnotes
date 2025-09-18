import { Post } from './post.entity';
export declare class Category {
    id: string;
    name: string;
    description?: string;
    color?: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    posts: Post[];
}
