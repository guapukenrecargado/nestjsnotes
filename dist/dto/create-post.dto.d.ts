export declare class CreatePostDto {
    title: string;
    content: string;
    excerpt?: string;
    status?: 'draft' | 'published' | 'archived';
    featuredImage?: string;
    tags?: string[];
    categoryId?: string;
}
