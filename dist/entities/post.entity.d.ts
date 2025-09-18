import { User } from './user.entity';
import { Category } from './category.entity';
import { Comment } from './comment.entity';
export declare class Post {
    id: string;
    title: string;
    content: string;
    excerpt?: string;
    status: 'draft' | 'published' | 'archived';
    viewCount: number;
    likeCount: number;
    featuredImage?: string;
    tags?: string[];
    publishedAt?: Date;
    createdAt: Date;
    updatedAt: Date;
    author: User;
    authorId: string;
    category?: Category;
    categoryId?: string;
    comments: Comment[];
}
