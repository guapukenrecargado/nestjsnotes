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
exports.FilesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const file_entity_1 = require("../../entities/file.entity");
const path = require("path");
const fs = require("fs");
let FilesService = class FilesService {
    constructor(filesRepository) {
        this.filesRepository = filesRepository;
    }
    async uploadFile(file, user) {
        const maxSize = 10 * 1024 * 1024;
        if (file.size > maxSize) {
            throw new common_1.BadRequestException('File size too large. Maximum size is 10MB.');
        }
        const fileExtension = path.extname(file.originalname);
        const fileName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${fileExtension}`;
        const filePath = path.join('uploads', fileName);
        const uploadsDir = path.join(process.cwd(), 'uploads');
        if (!fs.existsSync(uploadsDir)) {
            fs.mkdirSync(uploadsDir, { recursive: true });
        }
        const fullPath = path.join(process.cwd(), filePath);
        fs.writeFileSync(fullPath, file.buffer);
        const fileEntity = this.filesRepository.create({
            filename: fileName,
            originalName: file.originalname,
            mimeType: file.mimetype,
            size: file.size,
            path: filePath,
            url: `/uploads/${fileName}`,
            uploadedById: user.id,
        });
        return this.filesRepository.save(fileEntity);
    }
    async findAll(user) {
        const queryBuilder = this.filesRepository
            .createQueryBuilder('file')
            .leftJoinAndSelect('file.uploadedBy', 'uploadedBy')
            .where('file.isActive = :isActive', { isActive: true });
        if (user) {
            queryBuilder.andWhere('file.uploadedById = :userId', { userId: user.id });
        }
        return queryBuilder.getMany();
    }
    async findOne(id) {
        const file = await this.filesRepository.findOne({
            where: { id },
            relations: ['uploadedBy'],
        });
        if (!file) {
            throw new common_1.BadRequestException('File not found');
        }
        return file;
    }
    async remove(id, user) {
        const file = await this.findOne(id);
        if (file.uploadedById !== user.id) {
            throw new common_1.BadRequestException('You can only delete your own files');
        }
        const fullPath = path.join(process.cwd(), file.path);
        if (fs.existsSync(fullPath)) {
            fs.unlinkSync(fullPath);
        }
        file.isActive = false;
        await this.filesRepository.save(file);
    }
};
exports.FilesService = FilesService;
exports.FilesService = FilesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(file_entity_1.File)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], FilesService);
//# sourceMappingURL=files.service.js.map