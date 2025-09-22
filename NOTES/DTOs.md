# DTOs (Data Transfer Objects) in NestJS

## What are DTOs?

**DTO** stands for **Data Transfer Object**. In NestJS, DTOs are TypeScript classes that define the structure and validation rules for data that flows between different layers of your application, particularly for incoming requests and outgoing responses.

## Key Purposes

1. **Data Validation**: Ensure incoming data meets specific criteria before processing
2. **Type Safety**: Provide TypeScript type definitions for better development experience
3. **API Documentation**: Generate automatic OpenAPI/Swagger documentation
4. **Data Transformation**: Define how data should be structured and formatted
5. **Security**: Control what data can be sent and received

## Core Concepts

### Basic DTO Structure

```typescript
import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'john@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'password123', minLength: 6 })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ example: 'John' })
  @IsString()
  firstName: string;
}
```

## Validation Decorators

### Common `class-validator` Decorators

| Decorator       | Purpose                | Example                           |
| --------------- | ---------------------- | --------------------------------- |
| `@IsString()`   | Validates string type  | `@IsString() name: string`        |
| `@IsEmail()`    | Validates email format | `@IsEmail() email: string`        |
| `@IsNumber()`   | Validates number type  | `@IsNumber() age: number`         |
| `@IsBoolean()`  | Validates boolean type | `@IsBoolean() isActive: boolean`  |
| `@IsOptional()` | Makes field optional   | `@IsOptional() avatar?: string`   |
| `@IsUUID()`     | Validates UUID format  | `@IsUUID() id: string`            |
| `@IsEnum()`     | Validates enum values  | `@IsEnum(['draft', 'published'])` |
| `@IsArray()`    | Validates array type   | `@IsArray() tags: string[]`       |
| `@MinLength(n)` | Minimum string length  | `@MinLength(6) password: string`  |
| `@MaxLength(n)` | Maximum string length  | `@MaxLength(50) title: string`    |
| `@Min(n)`       | Minimum number value   | `@Min(0) price: number`           |
| `@Max(n)`       | Maximum number value   | `@Max(100) percentage: number`    |

### Nested Validation

```typescript
import { ValidateNested, Type } from 'class-validator';

class AddressDto {
  @IsString()
  street: string;

  @IsString()
  city: string;
}

class CreateUserDto {
  @IsString()
  name: string;

  @ValidateNested()
  @Type(() => AddressDto)
  address: AddressDto;
}
```

## Documentation Decorators

### Swagger/OpenAPI Integration

```typescript
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePostDto {
  @ApiProperty({
    example: 'My Amazing Post',
    description: 'The title of the post',
    minLength: 5,
    maxLength: 200,
  })
  @IsString()
  @MinLength(5)
  @MaxLength(200)
  title: string;

  @ApiPropertyOptional({
    example: 'draft',
    enum: ['draft', 'published', 'archived'],
    default: 'draft',
  })
  @IsOptional()
  @IsEnum(['draft', 'published', 'archived'])
  status?: 'draft' | 'published' | 'archived';
}
```

## DTO Types and Patterns

### 1. Input DTOs (Request)

```typescript
// For creating resources
export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;
}

// For updating resources
export class UpdateUserDto {
  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;
}

// For queries/filters
export class GetUsersDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(100)
  limit?: number = 10;
}
```

### 2. Output DTOs (Response)

```typescript
export class UserResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  firstName: string;

  @ApiProperty()
  lastName: string;

  @ApiProperty()
  createdAt: Date;

  // Exclude sensitive fields like password
}

export class AuthResponseDto {
  @ApiProperty()
  access_token: string;

  @ApiProperty()
  user: UserResponseDto;
}
```

## Advanced DTO Techniques

### 1. Inheritance and Composition

```typescript
// Base DTO
export class BaseUserDto {
  @IsEmail()
  email: string;

  @IsString()
  firstName: string;

  @IsString()
  lastName: string;
}

// Extend base DTO
export class CreateUserDto extends BaseUserDto {
  @IsString()
  @MinLength(6)
  password: string;
}

// Partial update DTO
export class UpdateUserDto extends PartialType(BaseUserDto) {
  // All fields from BaseUserDto become optional
}
```

### 2. Pick and Omit Types

```typescript
import { PickType, OmitType } from '@nestjs/mapped-types';

// Pick specific fields
export class LoginDto extends PickType(CreateUserDto, ['email', 'password']) {}

// Omit specific fields
export class PublicUserDto extends OmitType(CreateUserDto, ['password']) {}
```

### 3. Intersection Types

```typescript
import { IntersectionType } from '@nestjs/mapped-types';

export class UpdateUserWithRoleDto extends IntersectionType(
  UpdateUserDto,
  RoleDto,
) {}
```

## Usage in Controllers

### Basic Usage

```typescript
@Controller('users')
export class UsersController {
  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  async findAll(@Query() queryDto: GetUsersDto) {
    return this.usersService.findAll(queryDto);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }
}
```

### With Validation Pipe

```typescript
// Global validation pipe in main.ts
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true, // Strip unknown properties
    forbidNonWhitelisted: true, // Throw error for unknown properties
    transform: true, // Transform to DTO class instances
    transformOptions: {
      enableImplicitConversion: true,
    },
  }),
);
```

## Validation Groups

```typescript
export class CreateUserDto {
  @IsEmail({}, { groups: ['create', 'update'] })
  email: string;

  @IsString({ groups: ['create'] })
  @MinLength(6, { groups: ['create'] })
  password: string;

  @IsOptional({ groups: ['update'] })
  @IsString({ groups: ['update'] })
  firstName?: string;
}

// Usage in controller
@Post()
async create(@Body() dto: CreateUserDto) {
  // Validate with 'create' group
  return this.service.create(dto);
}
```

## Custom Validation

### Custom Validator

```typescript
import {
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator';

@ValidatorConstraint({ name: 'isUniqueEmail', async: true })
export class IsUniqueEmailConstraint implements ValidatorConstraintInterface {
  async validate(email: string, args: ValidationArguments) {
    const userRepository = getRepository(User);
    const user = await userRepository.findOne({ email });
    return !user;
  }

  defaultMessage(args: ValidationArguments) {
    return 'Email already exists';
  }
}

// Usage
export class CreateUserDto {
  @IsEmail()
  @Validate(IsUniqueEmailConstraint)
  email: string;
}
```

### Custom Decorator

```typescript
import { registerDecorator, ValidationOptions } from 'class-validator';

export function IsStrongPassword(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isStrongPassword',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any) {
          return (
            typeof value === 'string' &&
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
              value,
            )
          );
        },
        defaultMessage() {
          return 'Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character';
        },
      },
    });
  };
}

// Usage
export class CreateUserDto {
  @IsStrongPassword()
  password: string;
}
```

## Best Practices

### 1. Naming Conventions

- Use descriptive names: `CreateUserDto`, `UpdatePostDto`, `LoginDto`
- Suffix with `Dto`: `UserResponseDto`, `AuthRequestDto`
- Be specific about the operation: `CreateUserDto` vs `UpdateUserDto`

### 2. File Organization

```
src/
  dto/
    auth/
      login.dto.ts
      register.dto.ts
      auth-response.dto.ts
    users/
      create-user.dto.ts
      update-user.dto.ts
      user-response.dto.ts
    posts/
      create-post.dto.ts
      update-post.dto.ts
      post-query.dto.ts
```

### 3. Validation Strategy

- Always validate input data
- Use appropriate validation decorators
- Provide meaningful error messages
- Consider using validation groups for complex scenarios

### 4. Security Considerations

```typescript
// Good: Explicit field definition
export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;

  // Only allow specific fields
}

// Bad: Accepting any properties
export class CreateUserDto {
  [key: string]: any; // Avoid this!
}
```

### 5. Documentation

- Always use `@ApiProperty` for Swagger documentation
- Provide examples and descriptions
- Document optional fields with `@ApiPropertyOptional`

## Common Patterns

### 1. Pagination DTO

```typescript
export class PaginationDto {
  @ApiPropertyOptional({ minimum: 1, default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ minimum: 1, maximum: 100, default: 10 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 10;
}
```

### 2. Search/Filter DTO

```typescript
export class SearchPostsDto extends PaginationDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ enum: ['draft', 'published', 'archived'] })
  @IsOptional()
  @IsEnum(['draft', 'published', 'archived'])
  status?: PostStatus;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  categoryId?: string;

  @ApiPropertyOptional({ enum: ['createdAt', 'title', 'updatedAt'] })
  @IsOptional()
  @IsEnum(['createdAt', 'title', 'updatedAt'])
  sortBy?: string = 'createdAt';

  @ApiPropertyOptional({ enum: ['ASC', 'DESC'] })
  @IsOptional()
  @IsEnum(['ASC', 'DESC'])
  sortOrder?: 'ASC' | 'DESC' = 'DESC';
}
```

### 3. File Upload DTO

```typescript
export class UploadFileDto {
  @ApiProperty({ type: 'string', format: 'binary' })
  file: Express.Multer.File;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isPublic?: boolean = false;
}
```

## Error Handling

### Validation Error Response

```typescript
// Automatic validation error format
{
  "statusCode": 400,
  "message": [
    "email must be an email",
    "password must be longer than or equal to 6 characters"
  ],
  "error": "Bad Request"
}
```

### Custom Error Messages

```typescript
export class CreateUserDto {
  @IsEmail({}, { message: 'Please provide a valid email address' })
  email: string;

  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  password: string;
}
```

## Testing DTOs

```typescript
import { validate } from 'class-validator';
import { CreateUserDto } from './create-user.dto';

describe('CreateUserDto', () => {
  it('should validate a valid DTO', async () => {
    const dto = new CreateUserDto();
    dto.email = 'test@example.com';
    dto.password = 'password123';
    dto.firstName = 'John';
    dto.lastName = 'Doe';

    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('should fail validation for invalid email', async () => {
    const dto = new CreateUserDto();
    dto.email = 'invalid-email';
    dto.password = 'password123';

    const errors = await validate(dto);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('email');
  });
});
```

## Conclusion

DTOs are essential for building robust, type-safe APIs in NestJS. They provide:

- **Data Validation**: Ensure data integrity
- **Type Safety**: Better development experience
- **API Documentation**: Automatic Swagger generation
- **Security**: Control data flow
- **Maintainability**: Clear data contracts

Always use DTOs for API endpoints to maintain code quality and provide a better developer experience.
