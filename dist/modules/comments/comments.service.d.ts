import { Repository } from 'typeorm';
import { Comment } from '../../entities/comment.entity';
import { User } from '../../entities/user.entity';
import { CreateCommentDto } from '../../dto/create-comment.dto';
import { UpdateCommentDto } from '../../dto/update-comment.dto';
export declare class CommentsService {
    private commentsRepository;
    constructor(commentsRepository: Repository<Comment>);
    create(createCommentDto: CreateCommentDto, author: User): Promise<Comment>;
    findAll(postId?: string, page?: number, limit?: number): Promise<{
        comments: Comment[];
        total: number;
    }>;
    findOne(id: string): Promise<Comment>;
    update(id: string, updateCommentDto: UpdateCommentDto, user: User): Promise<Comment>;
    remove(id: string, user: User): Promise<void>;
    approve(id: string): Promise<Comment>;
    likeComment(id: string): Promise<void>;
    unlikeComment(id: string): Promise<void>;
    findByAuthor(authorId: string, page?: number, limit?: number): Promise<{
        comments: Comment[];
        total: number;
    }>;
}
