import { User } from './user.entity';
export declare class File {
    id: string;
    filename: string;
    originalName: string;
    mimeType: string;
    size: number;
    path: string;
    url?: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    uploadedBy: User;
    uploadedById: string;
}
