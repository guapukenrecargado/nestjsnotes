import { CreateCommentDto } from './create-comment.dto';
declare const UpdateCommentDto_base: import("@nestjs/common").Type<Partial<Omit<CreateCommentDto, "postId" | "parentId">>>;
export declare class UpdateCommentDto extends UpdateCommentDto_base {
}
export {};
