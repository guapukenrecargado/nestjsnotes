import { User } from './user.entity';
import { Post } from './post.entity';
export declare class Comment {
    id: string;
    content: string;
    isApproved: boolean;
    likeCount: number;
    createdAt: Date;
    updatedAt: Date;
    author: User;
    authorId: string;
    post: Post;
    postId: string;
    parent?: Comment;
    parentId?: string;
    replies: Comment[];
}
