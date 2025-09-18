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
exports.CommentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const comment_entity_1 = require("../../entities/comment.entity");
let CommentsService = class CommentsService {
    constructor(commentsRepository) {
        this.commentsRepository = commentsRepository;
    }
    async create(createCommentDto, author) {
        const comment = this.commentsRepository.create({
            ...createCommentDto,
            authorId: author.id,
        });
        return this.commentsRepository.save(comment);
    }
    async findAll(postId, page = 1, limit = 10) {
        const queryBuilder = this.commentsRepository
            .createQueryBuilder('comment')
            .leftJoinAndSelect('comment.author', 'author')
            .leftJoinAndSelect('comment.post', 'post')
            .leftJoinAndSelect('comment.replies', 'replies')
            .leftJoinAndSelect('replies.author', 'repliesAuthor')
            .where('comment.isApproved = :isApproved', { isApproved: true })
            .orderBy('comment.createdAt', 'ASC');
        if (postId) {
            queryBuilder.andWhere('comment.postId = :postId', { postId });
        }
        const [comments, total] = await queryBuilder
            .skip((page - 1) * limit)
            .take(limit)
            .getManyAndCount();
        return { comments, total };
    }
    async findOne(id) {
        const comment = await this.commentsRepository.findOne({
            where: { id },
            relations: ['author', 'post', 'replies', 'replies.author'],
        });
        if (!comment) {
            throw new common_1.NotFoundException('Comment not found');
        }
        return comment;
    }
    async update(id, updateCommentDto, user) {
        const comment = await this.findOne(id);
        if (comment.authorId !== user.id) {
            throw new common_1.ForbiddenException('You can only update your own comments');
        }
        Object.assign(comment, updateCommentDto);
        return this.commentsRepository.save(comment);
    }
    async remove(id, user) {
        const comment = await this.findOne(id);
        if (comment.authorId !== user.id) {
            throw new common_1.ForbiddenException('You can only delete your own comments');
        }
        await this.commentsRepository.remove(comment);
    }
    async approve(id) {
        const comment = await this.findOne(id);
        comment.isApproved = true;
        return this.commentsRepository.save(comment);
    }
    async likeComment(id) {
        await this.commentsRepository.increment({ id }, 'likeCount', 1);
    }
    async unlikeComment(id) {
        await this.commentsRepository.decrement({ id }, 'likeCount', 1);
    }
    async findByAuthor(authorId, page = 1, limit = 10) {
        const [comments, total] = await this.commentsRepository.findAndCount({
            where: { authorId },
            relations: ['author', 'post'],
            order: { createdAt: 'DESC' },
            skip: (page - 1) * limit,
            take: limit,
        });
        return { comments, total };
    }
};
exports.CommentsService = CommentsService;
exports.CommentsService = CommentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(comment_entity_1.Comment)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], CommentsService);
//# sourceMappingURL=comments.service.js.map