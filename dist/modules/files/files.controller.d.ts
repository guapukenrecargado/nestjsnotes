import { FilesService } from './files.service';
import { User } from '../../entities/user.entity';
export declare class FilesController {
    private readonly filesService;
    constructor(filesService: FilesService);
    uploadFile(file: any, user: User): Promise<import("../../entities/file.entity").File>;
    findAll(user: User): Promise<import("../../entities/file.entity").File[]>;
    findOne(id: string): Promise<import("../../entities/file.entity").File>;
    remove(id: string, user: User): Promise<void>;
}
