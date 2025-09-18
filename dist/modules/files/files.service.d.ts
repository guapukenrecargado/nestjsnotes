import { Repository } from 'typeorm';
import { File } from '../../entities/file.entity';
import { User } from '../../entities/user.entity';
export declare class FilesService {
    private filesRepository;
    constructor(filesRepository: Repository<File>);
    uploadFile(file: any, user: User): Promise<File>;
    findAll(user?: User): Promise<File[]>;
    findOne(id: string): Promise<File>;
    remove(id: string, user: User): Promise<void>;
}
