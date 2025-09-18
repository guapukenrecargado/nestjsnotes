import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { File } from '../../entities/file.entity';
import { User } from '../../entities/user.entity';
import * as path from 'path';
import * as fs from 'fs';

@Injectable()
export class FilesService {
  constructor(
    @InjectRepository(File)
    private filesRepository: Repository<File>,
  ) {}

  async uploadFile(file: any, user: User): Promise<File> {
    // Validate file size (10MB max)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      throw new BadRequestException(
        'File size too large. Maximum size is 10MB.',
      );
    }

    // Generate unique filename
    const fileExtension = path.extname(file.originalname);
    const fileName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${fileExtension}`;
    const filePath = path.join('uploads', fileName);

    // Ensure uploads directory exists
    const uploadsDir = path.join(process.cwd(), 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    // Save file to disk
    const fullPath = path.join(process.cwd(), filePath);
    fs.writeFileSync(fullPath, file.buffer);

    // Save file info to database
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

  async findAll(user?: User): Promise<File[]> {
    const queryBuilder = this.filesRepository
      .createQueryBuilder('file')
      .leftJoinAndSelect('file.uploadedBy', 'uploadedBy')
      .where('file.isActive = :isActive', { isActive: true });

    if (user) {
      queryBuilder.andWhere('file.uploadedById = :userId', { userId: user.id });
    }

    return queryBuilder.getMany();
  }

  async findOne(id: string): Promise<File> {
    const file = await this.filesRepository.findOne({
      where: { id },
      relations: ['uploadedBy'],
    });

    if (!file) {
      throw new BadRequestException('File not found');
    }

    return file;
  }

  async remove(id: string, user: User): Promise<void> {
    const file = await this.findOne(id);

    // Check if user is the uploader
    if (file.uploadedById !== user.id) {
      throw new BadRequestException('You can only delete your own files');
    }

    // Delete file from disk
    const fullPath = path.join(process.cwd(), file.path);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }

    // Mark as inactive in database
    file.isActive = false;
    await this.filesRepository.save(file);
  }
}
