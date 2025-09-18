"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const post_entity_1 = require("../../entities/post.entity");
let PostsService = class PostsService {
    constructor(postsRepository) {
        this.postsRepository = postsRepository;
    }
    async create(createPostDto, author) {
        const post = this.postsRepository.create({
            ...createPostDto,
            authorId: author.id,
            publishedAt: createPostDto.status === 'published' ? new Date() : null,
        });
        return this.postsRepository.save(post);
    }
    async findAll(page = 1, limit = 10, status) {
        const queryBuilder = this.postsRepository
            .createQueryBuilder('post')
            .leftJoinAndSelect('post.author', 'author')
            .leftJoinAndSelect('post.category', 'category')
            .leftJoinAndSelect('post.comments', 'comments')
            .orderBy('post.createdAt', 'DESC');
        if (status) {
            queryBuilder.andWhere('post.status = :status', { status });
        }
        const [posts, total] = await queryBuilder
            .skip((page - 1) * limit)
            .take(limit)
            .getManyAndCount();
        return { posts, total };
    }
    async findOne(id) {
        const post = await this.postsRepository.findOne({
            where: { id },
            relations: ['author', 'category', 'comments', 'comments.author'],
        });
        if (!post) {
            throw new common_1.NotFoundException('Post not found');
        }
        return post;
    }
    async update(id, updatePostDto, user) {
        const post = await this.findOne(id);
        if (post.authorId !== user.id) {
            throw new common_1.ForbiddenException('You can only update your own posts');
        }
        if (updatePostDto.status === 'published' && post.status !== 'published') {
            updatePostDto.publishedAt = new Date();
        }
        Object.assign(post, updatePostDto);
        return this.postsRepository.save(post);
    }
    async remove(id, user) {
        const post = await this.findOne(id);
        if (post.authorId !== user.id) {
            throw new common_1.ForbiddenException('You can only delete your own posts');
        }
        await this.postsRepository.remove(post);
    }
    async incrementViewCount(id) {
        await this.postsRepository.increment({ id }, 'viewCount', 1);
    }
    async likePost(id) {
        await this.postsRepository.increment({ id }, 'likeCount', 1);
    }
    async unlikePost(id) {
        await this.postsRepository.decrement({ id }, 'likeCount', 1);
    }
    async findByAuthor(authorId, page = 1, limit = 10) {
        const [posts, total] = await this.postsRepository.findAndCount({
            where: { authorId },
            relations: ['author', 'category'],
            order: { createdAt: 'DESC' },
            skip: (page - 1) * limit,
            take: limit,
        });
        return { posts, total };
    }
    async findByCategory(categoryId, page = 1, limit = 10) {
        const [posts, total] = await this.postsRepository.findAndCount({
            where: { categoryId },
            relations: ['author', 'category'],
            order: { createdAt: 'DESC' },
            skip: (page - 1) * limit,
            take: limit,
        });
        return { posts, total };
    }
};
exports.PostsService = PostsService;
exports.PostsService = PostsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(post_entity_1.Post)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], PostsService);
//# sourceMappingURL=posts.service.js.map