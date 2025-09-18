import { CommentsService } from './comments.service';
import { CreateCommentDto } from '../../dto/create-comment.dto';
import { UpdateCommentDto } from '../../dto/update-comment.dto';
import { User } from '../../entities/user.entity';
export declare class CommentsController {
    private readonly commentsService;
    constructor(commentsService: CommentsService);
    create(createCommentDto: CreateCommentDto, user: User): Promise<import("../../entities/comment.entity").Comment>;
    findAll(postId?: string, page?: number, limit?: number): Promise<{
        comments: import("../../entities/comment.entity").Comment[];
        total: number;
    }>;
    findOne(id: string): Promise<import("../../entities/comment.entity").Comment>;
    update(id: string, updateCommentDto: UpdateCommentDto, user: User): Promise<import("../../entities/comment.entity").Comment>;
    remove(id: string, user: User): Promise<void>;
    approve(id: string): Promise<import("../../entities/comment.entity").Comment>;
    likeComment(id: string): Promise<{
        message: string;
    }>;
    unlikeComment(id: string): Promise<{
        message: string;
    }>;
    findByAuthor(authorId: string, page?: number, limit?: number): Promise<{
        comments: import("../../entities/comment.entity").Comment[];
        total: number;
    }>;
}
