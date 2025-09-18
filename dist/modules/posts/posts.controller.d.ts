import { PostsService } from './posts.service';
import { CreatePostDto } from '../../dto/create-post.dto';
import { UpdatePostDto } from '../../dto/update-post.dto';
import { User } from '../../entities/user.entity';
export declare class PostsController {
    private readonly postsService;
    constructor(postsService: PostsService);
    create(createPostDto: CreatePostDto, user: User): Promise<import("../../entities/post.entity").Post>;
    findAll(page?: number, limit?: number, status?: string): Promise<{
        posts: import("../../entities/post.entity").Post[];
        total: number;
    }>;
    findOne(id: string): Promise<import("../../entities/post.entity").Post>;
    update(id: string, updatePostDto: UpdatePostDto, user: User): Promise<import("../../entities/post.entity").Post>;
    remove(id: string, user: User): Promise<void>;
    likePost(id: string): Promise<{
        message: string;
    }>;
    unlikePost(id: string): Promise<{
        message: string;
    }>;
    findByAuthor(authorId: string, page?: number, limit?: number): Promise<{
        posts: import("../../entities/post.entity").Post[];
        total: number;
    }>;
    findByCategory(categoryId: string, page?: number, limit?: number): Promise<{
        posts: import("../../entities/post.entity").Post[];
        total: number;
    }>;
}
