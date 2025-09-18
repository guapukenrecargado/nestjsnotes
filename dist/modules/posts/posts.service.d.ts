import { Repository } from 'typeorm';
import { Post } from '../../entities/post.entity';
import { User } from '../../entities/user.entity';
import { CreatePostDto } from '../../dto/create-post.dto';
import { UpdatePostDto } from '../../dto/update-post.dto';
export declare class PostsService {
    private postsRepository;
    constructor(postsRepository: Repository<Post>);
    create(createPostDto: CreatePostDto, author: User): Promise<Post>;
    findAll(page?: number, limit?: number, status?: string): Promise<{
        posts: Post[];
        total: number;
    }>;
    findOne(id: string): Promise<Post>;
    update(id: string, updatePostDto: UpdatePostDto, user: User): Promise<Post>;
    remove(id: string, user: User): Promise<void>;
    incrementViewCount(id: string): Promise<void>;
    likePost(id: string): Promise<void>;
    unlikePost(id: string): Promise<void>;
    findByAuthor(authorId: string, page?: number, limit?: number): Promise<{
        posts: Post[];
        total: number;
    }>;
    findByCategory(categoryId: string, page?: number, limit?: number): Promise<{
        posts: Post[];
        total: number;
    }>;
}
