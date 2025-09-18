# 🎯 **NestJS Decorators: A Clear and Comprehensive Guide**

## **What are Decorators?**

Decorators are **special annotations** that you place above classes, methods, or parameters to tell NestJS how to handle them. Think of them as **instructions** that NestJS reads to understand what each piece of code should do.

## **How Decorators Work**

Decorators use the `@` symbol and are placed directly above the code they're modifying:

```typescript
@DecoratorName()
class MyClass {
  @AnotherDecorator()
  myMethod() {}
}
```

## **Types of Decorators in NestJS**

### **1. Class Decorators**

#### **`@Controller()` - Defines HTTP Endpoints**

```typescript
@Controller('users') // Base route: /users
export class UsersController {
  // This class handles HTTP requests for user-related operations
}
```

#### **`@Injectable()` - Makes Classes Available for Dependency Injection**

```typescript
@Injectable()
export class UsersService {
  // This service can be injected into other classes
}
```

#### **`@Module()` - Groups Related Functionality**

```typescript
@Module({
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {
  // This module contains user-related functionality
}
```

### **2. Method Decorators**

#### **HTTP Method Decorators**

```typescript
@Controller('users')
export class UsersController {
  @Get() // GET /users
  findAll() {}

  @Get(':id') // GET /users/123
  findOne(@Param('id') id: string) {}

  @Post() // POST /users
  create(@Body() createUserDto: CreateUserDto) {}

  @Put(':id') // PUT /users/123
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {}

  @Delete(':id') // DELETE /users/123
  remove(@Param('id') id: string) {}
}
```

#### **Guards and Interceptors**

```typescript
@Controller('users')
export class UsersController {
  @UseGuards(JwtAuthGuard) // Apply authentication guard
  @Get('profile')
  getProfile() {}

  @UseInterceptors(LoggingInterceptor) // Apply logging interceptor
  @Post()
  create() {}
}
```

### **3. Parameter Decorators**

#### **Request Data Extraction**

```typescript
@Controller('users')
export class UsersController {
  @Post()
  create(
    @Body() createUserDto: CreateUserDto, // Request body
    @Param('id') id: string, // URL parameter
    @Query() query: string, // Query string
    @Headers('authorization') auth: string, // Request header
    @Req() req: Request, // Full request object
    @Res() res: Response, // Response object
  ) {}
}
```

#### **Custom Parameter Decorators**

```typescript
// Custom decorator to get current user
@Get('profile')
getProfile(@CurrentUser() user: User) {
  return user;
}
```

### **4. Documentation Decorators (Swagger)**

```typescript
@Controller('users')
@ApiTags('users') // Groups endpoints in Swagger
export class UsersController {
  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  create(@Body() createUserDto: CreateUserDto) {}
}
```

## **Real Example from Your Project**

Looking at your `AuthController`:

```typescript
@ApiTags('auth') // ← Groups this controller in Swagger docs
@Controller('auth') // ← Handles requests to /api/v1/auth
export class AuthController {
  @Post('login') // ← Handles POST /api/v1/auth/login
  @ApiOperation({ summary: 'User login' })
  @ApiResponse({ status: 200, description: 'Login successful' })
  async login(@Body() loginDto: LoginDto): Promise<AuthResponseDto> {
    return this.authService.login(loginDto);
  }

  @Get('profile') // ← Handles GET /api/v1/auth/profile
  @UseGuards(JwtAuthGuard) // ← Requires authentication
  @ApiBearerAuth() // ← Swagger documentation for auth
  async getProfile(@CurrentUser() user: User): Promise<User> {
    return user;
  }
}
```

## **How NestJS Uses Decorators**

### **1. Route Registration**

When NestJS sees `@Controller('auth')` and `@Post('login')`, it automatically:

- Registers the route: `POST /api/v1/auth/login`
- Maps the method to handle that route
- Sets up the HTTP method handling

### **2. Dependency Injection**

When NestJS sees `@Injectable()`, it:

- Makes the class available for injection
- Manages the class lifecycle
- Handles singleton creation

### **3. Request Processing**

When a request comes in, NestJS:

- Reads the decorators to understand what to do
- Applies guards, interceptors, and pipes in order
- Extracts data using parameter decorators
- Calls the appropriate method

## **Common Decorator Patterns**

### **1. Basic CRUD Controller**

```typescript
@Controller('products')
export class ProductsController {
  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(id, updateProductDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(id);
  }
}
```

### **2. Protected Routes**

```typescript
@Controller('admin')
export class AdminController {
  @Get('users')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  findAllUsers() {
    return this.usersService.findAll();
  }
}
```

### **3. Custom Parameter Decorators**

```typescript
// Create a custom decorator
export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);

// Use it in controllers
@Get('profile')
getProfile(@CurrentUser() user: User) {
  return user;
}
```

## **Complete List of Common Decorators**

### **Class Decorators**

| Decorator       | Purpose                 | Example                |
| --------------- | ----------------------- | ---------------------- |
| `@Controller()` | Defines HTTP controller | `@Controller('users')` |
| `@Injectable()` | Makes class injectable  | `@Injectable()`        |
| `@Module()`     | Defines a module        | `@Module({...})`       |
| `@ApiTags()`    | Swagger tag             | `@ApiTags('users')`    |

### **Method Decorators**

| Decorator            | Purpose            | Example                                  |
| -------------------- | ------------------ | ---------------------------------------- |
| `@Get()`             | HTTP GET method    | `@Get('profile')`                        |
| `@Post()`            | HTTP POST method   | `@Post('login')`                         |
| `@Put()`             | HTTP PUT method    | `@Put(':id')`                            |
| `@Delete()`          | HTTP DELETE method | `@Delete(':id')`                         |
| `@Patch()`           | HTTP PATCH method  | `@Patch(':id')`                          |
| `@UseGuards()`       | Apply guards       | `@UseGuards(JwtAuthGuard)`               |
| `@UseInterceptors()` | Apply interceptors | `@UseInterceptors(LoggingInterceptor)`   |
| `@UsePipes()`        | Apply pipes        | `@UsePipes(ValidationPipe)`              |
| `@ApiOperation()`    | Swagger operation  | `@ApiOperation({ summary: 'Get user' })` |
| `@ApiResponse()`     | Swagger response   | `@ApiResponse({ status: 200 })`          |

### **Parameter Decorators**

| Decorator      | Purpose         | Example                                  |
| -------------- | --------------- | ---------------------------------------- |
| `@Body()`      | Request body    | `@Body() dto: CreateUserDto`             |
| `@Param()`     | URL parameter   | `@Param('id') id: string`                |
| `@Query()`     | Query string    | `@Query() filters: string`               |
| `@Headers()`   | Request header  | `@Headers('authorization') auth: string` |
| `@Req()`       | Request object  | `@Req() req: Request`                    |
| `@Res()`       | Response object | `@Res() res: Response`                   |
| `@Ip()`        | Client IP       | `@Ip() ip: string`                       |
| `@HostParam()` | Host parameter  | `@HostParam('id') id: string`            |

### **Property Decorators**

| Decorator       | Purpose                    | Example                       |
| --------------- | -------------------------- | ----------------------------- |
| `@IsString()`   | Validation                 | `@IsString() name: string`    |
| `@IsEmail()`    | Email validation           | `@IsEmail() email: string`    |
| `@IsOptional()` | Optional field             | `@IsOptional() age?: number`  |
| `@Expose()`     | Serialization              | `@Expose() id: string`        |
| `@Exclude()`    | Exclude from serialization | `@Exclude() password: string` |

## **Advanced Decorator Usage**

### **1. Conditional Decorators**

```typescript
@Controller('users')
export class UsersController {
  @Get()
  @UseGuards(process.env.NODE_ENV === 'production' ? JwtAuthGuard : null)
  findAll() {
    return this.usersService.findAll();
  }
}
```

### **2. Multiple Decorators**

```typescript
@Controller('admin')
export class AdminController {
  @Get('sensitive-data')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @UseInterceptors(LoggingInterceptor, CacheInterceptor)
  @ApiOperation({ summary: 'Get sensitive data' })
  @ApiBearerAuth()
  @Roles('admin', 'super-admin')
  getSensitiveData() {
    return this.adminService.getSensitiveData();
  }
}
```

### **3. Custom Decorators with Parameters**

```typescript
// Custom decorator with parameters
export const Roles = (...roles: string[]) => SetMetadata('roles', roles);

// Usage
@Get('admin-only')
@Roles('admin', 'super-admin')
adminOnly() {
  return 'This is admin only content';
}
```

### **4. Decorator Composition**

```typescript
// Combine multiple decorators into one
export const Public = () => SetMetadata('isPublic', true);
export const AdminOnly = () => applyDecorators(
  UseGuards(JwtAuthGuard, RolesGuard),
  Roles('admin'),
  ApiBearerAuth(),
);

// Usage
@Get('public')
@Public()
publicEndpoint() {
  return 'This is public';
}

@Get('admin')
@AdminOnly()
adminEndpoint() {
  return 'This is admin only';
}
```

## **Key Benefits of Decorators**

### **1. Declarative Code**

- Code clearly expresses intent
- Easy to understand what each method does
- Reduces boilerplate code

### **2. Automatic Configuration**

- NestJS handles routing automatically
- Dependency injection works seamlessly
- Middleware and guards are applied automatically

### **3. Type Safety**

- TypeScript integration
- Compile-time error checking
- Better IDE support

### **4. Documentation**

- Swagger integration
- Self-documenting code
- API documentation generation

## **Best Practices**

### **1. Use Appropriate Decorators**

```typescript
// ✅ Good: Clear and specific
@Controller('users')
@Get(':id')
findOne(@Param('id') id: string) {}

// ❌ Avoid: Unclear or missing decorators
@Controller()
@Get()
findOne(id: string) {}
```

### **2. Group Related Decorators**

```typescript
// ✅ Good: Grouped by purpose
@Post()
@UseGuards(JwtAuthGuard)
@ApiOperation({ summary: 'Create user' })
@ApiResponse({ status: 201 })
create(@Body() dto: CreateUserDto) {}
```

### **3. Use Custom Decorators for Reusability**

```typescript
// ✅ Good: Reusable custom decorator
@Get('profile')
getProfile(@CurrentUser() user: User) {}

// ❌ Avoid: Repeated code
@Get('profile')
getProfile(@Req() req: Request) {
  return req.user;
}
```

### **4. Order Decorators Logically**

```typescript
// ✅ Good: Logical order
@Post()
@UseGuards(AuthGuard)      // Security first
@UseInterceptors(LoggingInterceptor)  // Then logging
@ApiOperation({ summary: 'Create user' })  // Then documentation
create(@Body() dto: CreateUserDto) {}
```

## **Common Mistakes to Avoid**

### **1. Missing Required Decorators**

```typescript
// ❌ Bad: Missing @Injectable()
export class UsersService {
  // This won't be available for injection
}

// ✅ Good: Include @Injectable()
@Injectable()
export class UsersService {
  // Now it can be injected
}
```

### **2. Incorrect Parameter Decorators**

```typescript
// ❌ Bad: Wrong decorator for URL parameter
@Get(':id')
findOne(@Body() id: string) {}  // Should be @Param()

// ✅ Good: Correct decorator
@Get(':id')
findOne(@Param('id') id: string) {}
```

### **3. Overusing Decorators**

```typescript
// ❌ Bad: Too many decorators
@Get()
@UseGuards(AuthGuard)
@UseInterceptors(LoggingInterceptor, CacheInterceptor, TransformInterceptor)
@UsePipes(ValidationPipe, ParseIntPipe)
@ApiOperation({ summary: 'Get users' })
@ApiResponse({ status: 200 })
@ApiResponse({ status: 401 })
@ApiResponse({ status: 403 })
@ApiResponse({ status: 500 })
findAll() {}

// ✅ Good: Only necessary decorators
@Get()
@UseGuards(AuthGuard)
@ApiOperation({ summary: 'Get users' })
@ApiResponse({ status: 200 })
findAll() {}
```

## **Summary**

Decorators in NestJS are **metadata annotations** that:

- **Define behavior** without writing boilerplate code
- **Enable automatic configuration** by NestJS
- **Make code more readable** and maintainable
- **Provide type safety** and better tooling
- **Generate documentation** automatically

They're the foundation of NestJS's **declarative programming model**, allowing you to focus on business logic while the framework handles the infrastructure concerns.

## **Additional Resources**

- [NestJS Official Documentation - Decorators](https://docs.nestjs.com/custom-decorators)
- [TypeScript Decorators](https://www.typescriptlang.org/docs/handbook/decorators.html)
- [NestJS Custom Decorators](https://docs.nestjs.com/custom-decorators)
- [Swagger Decorators](https://docs.nestjs.com/openapi/decorators)
