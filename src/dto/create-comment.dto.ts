import { IsString, IsOptional, IsUUID, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCommentDto {
  @ApiProperty({ example: 'This is a great post! Thanks for sharing.' })
  @IsString()
  @MinLength(1)
  content: string;

  @ApiProperty({ example: 'post-uuid-here' })
  @IsUUID()
  postId: string;

  @ApiPropertyOptional({ example: 'parent-comment-uuid-here' })
  @IsOptional()
  @IsUUID()
  parentId?: string;
}
