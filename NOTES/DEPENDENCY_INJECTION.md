# 🔄 **NestJS Dependency Injection: Complete Guide**

## **What is Dependency Injection?**

Dependency Injection (DI) is a design pattern where **dependencies are provided to a class from the outside** rather than the class creating them itself. In NestJS, this means you don't use `new` to create objects - instead, NestJS **automatically provides** them to your classes.

## **How NestJS DI Works**

### **1. The `@Injectable()` Decorator**

First, you mark classes as **injectable**:

```typescript
// app.service.ts
@Injectable() // ← This tells NestJS: "I can be injected into other classes"
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}
```

### **2. Constructor Injection**

Then you **request dependencies** in the constructor:

```typescript
// app.controller.ts
@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService, // ← NestJS will provide this automatically
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello(); // ← Use the injected service
  }
}
```

## **Real Example from Your Project**

Let's trace the **complete dependency chain** in your authentication flow:

### **Step 1: AuthService Dependencies**

```typescript
// auth.service.ts
@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService, // ← Injected from UsersModule
    private jwtService: JwtService, // ← Injected from JwtModule
    private configService: ConfigService, // ← Injected from ConfigModule
  ) {}
}
```

### **Step 2: UsersService Dependencies**

```typescript
// users.service.ts
@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) // ← Special decorator for TypeORM repositories
    private usersRepository: Repository<User>,
  ) {}
}
```

### **Step 3: Module Registration**

```typescript
// auth.module.ts
@Module({
  imports: [
    UsersModule,        // ← Provides UsersService
    PassportModule,     // ← Provides authentication strategies
    JwtModule.registerAsync({...}),  // ← Provides JwtService
  ],
  providers: [AuthService],  // ← Registers AuthService
  exports: [AuthService],    // ← Makes AuthService available to other modules
})
export class AuthModule {}
```

## **The Complete DI Flow**

### **1. Application Startup**

When your app starts, NestJS:

1. **Scans all modules** for `@Injectable()` classes
2. **Creates a dependency graph** (who needs what)
3. **Resolves dependencies** in the correct order
4. **Creates singleton instances** of each service

### **2. Request Processing**

When a request comes in:

1. **NestJS creates** the controller instance
2. **Injects all dependencies** into the constructor
3. **Calls the method** with the injected services ready to use

## **Types of Dependency Injection in Your Project**

### **1. Service Injection**

```typescript
// Simple service injection
constructor(private readonly appService: AppService) {}
```

### **2. Repository Injection (TypeORM)**

```typescript
// TypeORM repository injection
constructor(
  @InjectRepository(User)
  private usersRepository: Repository<User>,
) {}
```

### **3. Module Service Injection**

```typescript
// Service from another module
constructor(
  private usersService: UsersService,  // ← From UsersModule
) {}
```

### **4. External Service Injection**

```typescript
// External services (JWT, Config, etc.)
constructor(
  private jwtService: JwtService,        // ← From JwtModule
  private configService: ConfigService,  // ← From ConfigModule
) {}
```

## **Dependency Resolution Order**

NestJS resolves dependencies in this order:

### **1. External Dependencies First**

```typescript
// These are resolved first (from external modules)
private jwtService: JwtService,        // ← JWT module
private configService: ConfigService,  // ← Config module
```

### **2. Internal Dependencies Second**

```typescript
// These are resolved after external ones
private usersService: UsersService,    // ← From UsersModule
```

### **3. Repository Dependencies Last**

```typescript
// TypeORM repositories are resolved last
@InjectRepository(User)
private usersRepository: Repository<User>,
```

## **Visual Dependency Graph**

```
AppController
    ↓
AppService

AuthController
    ↓
AuthService
    ├── UsersService
    │   └── UserRepository (TypeORM)
    ├── JwtService (External)
    └── ConfigService (External)

UsersController
    ↓
UsersService
    └── UserRepository (TypeORM)
```

## **Module Dependencies**

### **AuthModule Dependencies**

```typescript
@Module({
  imports: [
    UsersModule,           // ← Needs UsersService
    PassportModule,        // ← Needs authentication strategies
    JwtModule.registerAsync({...}),  // ← Needs JwtService
  ],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}
```

### **UsersModule Dependencies**

```typescript
@Module({
  imports: [
    TypeOrmModule.forFeature([User]), // ← Provides UserRepository
  ],
  providers: [UsersService],
  exports: [UsersService], // ← Makes it available to AuthModule
})
export class UsersModule {}
```

## **Common DI Patterns**

### **1. Basic Service Injection**

```typescript
@Injectable()
export class MyService {
  constructor(private readonly otherService: OtherService) {}
}
```

### **2. Optional Dependencies**

```typescript
@Injectable()
export class MyService {
  constructor(
    @Optional()
    private readonly optionalService?: OptionalService,
  ) {}
}
```

### **3. Custom Providers**

```typescript
@Module({
  providers: [
    {
      provide: 'CUSTOM_TOKEN',
      useValue: 'some value',
    },
    {
      provide: 'CUSTOM_SERVICE',
      useClass: CustomService,
    },
  ],
})
export class MyModule {}
```

### **4. Factory Providers**

```typescript
@Module({
  providers: [
    {
      provide: 'DATABASE_CONNECTION',
      useFactory: (configService: ConfigService) => {
        return new DatabaseConnection(configService.get('DB_URL'));
      },
      inject: [ConfigService],
    },
  ],
})
export class MyModule {}
```

### **5. Async Factory Providers**

```typescript
@Module({
  providers: [
    {
      provide: 'ASYNC_SERVICE',
      useFactory: async (configService: ConfigService) => {
        const config = await configService.get('ASYNC_CONFIG');
        return new AsyncService(config);
      },
      inject: [ConfigService],
    },
  ],
})
export class MyModule {}
```

## **Provider Types**

### **1. Class Providers**

```typescript
@Module({
  providers: [MyService], // Shorthand for { provide: MyService, useClass: MyService }
})
export class MyModule {}
```

### **2. Value Providers**

```typescript
@Module({
  providers: [
    {
      provide: 'API_KEY',
      useValue: process.env.API_KEY,
    },
  ],
})
export class MyModule {}
```

### **3. Factory Providers**

```typescript
@Module({
  providers: [
    {
      provide: 'CONNECTION',
      useFactory: (configService: ConfigService) => {
        return new Connection(configService.get('DB_URL'));
      },
      inject: [ConfigService],
    },
  ],
})
export class MyModule {}
```

### **4. Existing Providers**

```typescript
@Module({
  providers: [
    {
      provide: 'ALIAS_SERVICE',
      useExisting: MyService, // Points to existing provider
    },
  ],
})
export class MyModule {}
```

## **Scope and Lifecycle**

### **1. Default Scope (Singleton)**

```typescript
@Injectable() // Default scope is SINGLETON
export class MyService {
  // One instance per application
}
```

### **2. Request Scope**

```typescript
@Injectable({ scope: Scope.REQUEST })
export class MyService {
  // New instance per request
}
```

### **3. Transient Scope**

```typescript
@Injectable({ scope: Scope.TRANSIENT })
export class MyService {
  // New instance every time it's injected
}
```

## **Error Handling in DI**

### **1. Circular Dependencies**

```typescript
// ❌ BAD: Circular dependency
// AuthModule imports UsersModule
// UsersModule imports AuthModule

// ✅ GOOD: Use forwardRef()
@Module({
  imports: [forwardRef(() => UsersModule)],
})
export class AuthModule {}
```

### **2. Missing Dependencies**

```typescript
// ❌ BAD: Service not registered
constructor(private missingService: MissingService) {}  // Error!

// ✅ GOOD: Register the service
@Module({
  providers: [MissingService],
})
export class MyModule {}
```

### **3. Dependency Resolution Errors**

```typescript
// ❌ BAD: Wrong injection token
constructor(@Inject('WRONG_TOKEN') service: MyService) {}  // Error!

// ✅ GOOD: Correct injection token
constructor(@Inject('CORRECT_TOKEN') service: MyService) {}
```

## **Advanced DI Patterns**

### **1. Dynamic Module Registration**

```typescript
@Module({})
export class DatabaseModule {
  static forRoot(options: DatabaseOptions): DynamicModule {
    return {
      module: DatabaseModule,
      providers: [
        {
          provide: 'DATABASE_OPTIONS',
          useValue: options,
        },
        DatabaseService,
      ],
      exports: [DatabaseService],
    };
  }
}
```

### **2. Conditional Providers**

```typescript
@Module({
  providers: [
    {
      provide: 'CACHE_SERVICE',
      useClass:
        process.env.NODE_ENV === 'production'
          ? RedisCacheService
          : MemoryCacheService,
    },
  ],
})
export class CacheModule {}
```

### **3. Provider with Dependencies**

```typescript
@Module({
  providers: [
    {
      provide: 'LOGGER',
      useFactory: (configService: ConfigService) => {
        return new Logger({
          level: configService.get('LOG_LEVEL'),
          format: configService.get('LOG_FORMAT'),
        });
      },
      inject: [ConfigService],
    },
  ],
})
export class LoggerModule {}
```

## **Testing with DI**

### **1. Unit Testing**

```typescript
describe('AuthService', () => {
  let service: AuthService;
  let usersService: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: {
            findByEmail: jest.fn(),
            create: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    usersService = module.get<UsersService>(UsersService);
  });
});
```

### **2. Integration Testing**

```typescript
describe('AuthController', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });
});
```

## **Best Practices**

### **1. Use Constructor Injection**

```typescript
// ✅ GOOD: Constructor injection
constructor(private readonly service: MyService) {}

// ❌ AVOID: Property injection
@Inject()
private readonly service: MyService;
```

### **2. Make Dependencies Readonly**

```typescript
// ✅ GOOD: Readonly prevents accidental reassignment
constructor(private readonly service: MyService) {}

// ❌ AVOID: Mutable dependencies
constructor(private service: MyService) {}
```

### **3. Use Interface Segregation**

Interface Segregation is a **SOLID principle** that states: _"Clients should not be forced to depend on interfaces they don't use."_

In DI context, this means you should **depend on specific interfaces** rather than large, monolithic classes.

#### **The Problem: Fat Dependencies**

```typescript
// ❌ BAD: Fat service with too many responsibilities
@Injectable()
export class UserService {
  // User management
  createUser(userData: CreateUserDto): Promise<User> {}
  updateUser(id: string, userData: UpdateUserDto): Promise<User> {}
  deleteUser(id: string): Promise<void> {}

  // Email functionality
  sendWelcomeEmail(user: User): Promise<void> {}
  sendPasswordResetEmail(email: string): Promise<void> {}

  // File operations
  uploadAvatar(userId: string, file: Express.Multer.File): Promise<string> {}
  deleteAvatar(userId: string): Promise<void> {}

  // Analytics
  trackUserLogin(userId: string): Promise<void> {}
  trackUserAction(userId: string, action: string): Promise<void> {}
}

// ❌ BAD: Forced to depend on everything
@Injectable()
export class AuthService {
  constructor(
    private userService: UserService, // ← Gets ALL methods, even unused ones
  ) {}

  async login(email: string, password: string) {
    // Only needs user management, but gets email, file, analytics too
    const user = await this.userService.findByEmail(email);
    // ...
  }
}
```

#### **The Solution: Interface Segregation**

Split the fat service into **focused interfaces**:

```typescript
// ✅ GOOD: Focused interfaces
export interface IUserRepository {
  create(userData: CreateUserDto): Promise<User>;
  update(id: string, userData: UpdateUserDto): Promise<User>;
  delete(id: string): Promise<void>;
  findByEmail(email: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
}

export interface IEmailService {
  sendWelcomeEmail(user: User): Promise<void>;
  sendPasswordResetEmail(email: string): Promise<void>;
}

export interface IFileService {
  uploadAvatar(userId: string, file: Express.Multer.File): Promise<string>;
  deleteAvatar(userId: string): Promise<void>;
}

export interface IAnalyticsService {
  trackUserLogin(userId: string): Promise<void>;
  trackUserAction(userId: string, action: string): Promise<void>;
}

// ✅ GOOD: Focused implementations
@Injectable()
export class UserRepository implements IUserRepository {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async create(userData: CreateUserDto): Promise<User> {
    // Implementation
  }

  async findByEmail(email: string): Promise<User | null> {
    // Implementation
  }

  // ... other user methods
}

// ✅ GOOD: Depend only on what you need
@Injectable()
export class AuthService {
  constructor(
    private userRepository: IUserRepository, // ← Only user management
  ) {}

  async login(email: string, password: string) {
    const user = await this.userRepository.findByEmail(email);
    // Only uses user methods, not email/file/analytics
  }
}

@Injectable()
export class EmailController {
  constructor(
    private emailService: IEmailService, // ← Only email functionality
  ) {}

  async sendWelcome(@Body() user: User) {
    await this.emailService.sendWelcomeEmail(user);
  }
}
```

#### **Real Example from Your Project**

```typescript
// Current AuthService dependencies
@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService, // ← Depends on entire UsersService
    private jwtService: JwtService, // ← Depends on entire JwtService
    private configService: ConfigService, // ← Depends on entire ConfigService
  ) {}
}
```

**Better approach with Interface Segregation:**

```typescript
// ✅ GOOD: Specific interfaces
export interface IUserRepository {
  findByEmail(email: string): Promise<User | null>;
  create(userData: CreateUserDto): Promise<User>;
  updateLastLogin(id: string): Promise<void>;
}

export interface IJwtTokenService {
  sign(payload: any): string;
  verify(token: string): any;
}

export interface IAppConfigService {
  getJwtSecret(): string;
  getJwtExpiresIn(): string;
}

// ✅ GOOD: Focused AuthService
@Injectable()
export class AuthService {
  constructor(
    private userRepository: IUserRepository, // ← Only user methods needed
    private jwtTokenService: IJwtTokenService, // ← Only JWT methods needed
    private appConfigService: IAppConfigService, // ← Only config methods needed
  ) {}

  async login(loginDto: LoginDto) {
    const user = await this.userRepository.findByEmail(loginDto.email);
    // Only uses the methods it actually needs
  }
}
```

#### **Benefits of Interface Segregation**

1. **Loose Coupling**: Easy to swap implementations
2. **Easier Testing**: Mock only what you need
3. **Better Maintainability**: Changes to one service don't affect others
4. **Clear Dependencies**: Obvious what each service needs

```typescript
// ✅ GOOD: Easy to swap implementations
@Injectable()
export class AuthService {
  constructor(
    private userRepository: IUserRepository, // ← Can be any implementation
  ) {}
}

// You can easily switch between implementations:
// - DatabaseUserRepository
// - MemoryUserRepository
// - MockUserRepository (for testing)
```

#### **Module Registration with Interfaces**

```typescript
// ✅ GOOD: Register implementations with interfaces
@Module({
  providers: [
    {
      provide: 'IUserRepository', // ← Interface token
      useClass: DatabaseUserRepository, // ← Concrete implementation
    },
    {
      provide: 'IJwtTokenService',
      useClass: JwtService,
    },
  ],
  exports: ['IUserRepository', 'IJwtTokenService'],
})
export class AuthModule {}

// ✅ GOOD: Inject by interface
@Injectable()
export class AuthService {
  constructor(
    @Inject('IUserRepository')
    private userRepository: IUserRepository,

    @Inject('IJwtTokenService')
    private jwtService: IJwtTokenService,
  ) {}
}
```

**Key takeaway:** Instead of depending on a large `UserService` with 20 methods when you only need 3, create a focused `IUserRepository` interface with only those 3 methods you actually use!

### **4. Avoid Circular Dependencies**

```typescript
// ✅ GOOD: Use forwardRef() when necessary
@Module({
  imports: [forwardRef(() => UsersModule)],
})
export class AuthModule {}
```

### **5. Use Proper Scoping**

```typescript
// ✅ GOOD: Use appropriate scope
@Injectable({ scope: Scope.REQUEST })
export class RequestScopedService {}

// ❌ AVOID: Unnecessary singleton for request-scoped data
@Injectable()
export class UserContextService {} // Should be REQUEST scope
```

## **Debugging DI Issues**

### **1. Check Module Imports**

```typescript
// Make sure the module that provides the service is imported
@Module({
  imports: [UsersModule], // ← Must import to use UsersService
})
export class AuthModule {}
```

### **2. Check Provider Registration**

```typescript
// Make sure the service is registered as a provider
@Module({
  providers: [UsersService], // ← Must register to inject
})
export class UsersModule {}
```

### **3. Check Export Declaration**

```typescript
// Make sure the service is exported to be used by other modules
@Module({
  providers: [UsersService],
  exports: [UsersService], // ← Must export to use in other modules
})
export class UsersModule {}
```

### **4. Check Injection Tokens**

```typescript
// Make sure the injection token matches
@Module({
  providers: [
    {
      provide: 'CUSTOM_TOKEN', // ← Must match @Inject('CUSTOM_TOKEN')
      useValue: 'some value',
    },
  ],
})
export class MyModule {}
```

## **Common Mistakes**

### **1. Forgetting @Injectable()**

```typescript
// ❌ BAD: Missing @Injectable()
export class MyService {
  // This won't be available for injection
}

// ✅ GOOD: Include @Injectable()
@Injectable()
export class MyService {
  // Now it can be injected
}
```

### **2. Wrong Module Imports**

```typescript
// ❌ BAD: Missing module import
@Module({
  providers: [AuthService], // AuthService needs UsersService
  // Missing imports: [UsersModule]
})
export class AuthModule {}

// ✅ GOOD: Import required modules
@Module({
  imports: [UsersModule],
  providers: [AuthService],
})
export class AuthModule {}
```

### **3. Missing Exports**

```typescript
// ❌ BAD: Service not exported
@Module({
  providers: [UsersService],
  // Missing exports: [UsersService]
})
export class UsersModule {}

// ✅ GOOD: Export the service
@Module({
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
```

## **Performance Considerations**

### **1. Singleton vs Request Scope**

```typescript
// ✅ GOOD: Use singleton for stateless services
@Injectable() // Default singleton
export class StatelessService {}

// ✅ GOOD: Use request scope for stateful services
@Injectable({ scope: Scope.REQUEST })
export class StatefulService {}
```

### **2. Lazy Loading**

```typescript
// ✅ GOOD: Use lazy loading for heavy services
@Module({
  providers: [
    {
      provide: 'HEAVY_SERVICE',
      useFactory: () => {
        return new HeavyService();
      },
    },
  ],
})
export class MyModule {}
```

## **Summary**

NestJS Dependency Injection:

1. **Marks classes** with `@Injectable()`
2. **Registers providers** in modules
3. **Resolves dependencies** automatically
4. **Creates singleton instances** by default
5. **Handles complex dependency graphs** automatically

The key benefits:

- **Loose coupling** between classes
- **Easy testing** (can mock dependencies)
- **Automatic lifecycle management**
- **Type safety** with TypeScript

This makes your code more maintainable, testable, and follows SOLID principles!

## **Additional Resources**

- [NestJS Official Documentation - Dependency Injection](https://docs.nestjs.com/fundamentals/dependency-injection)
- [NestJS Official Documentation - Providers](https://docs.nestjs.com/providers)
- [NestJS Official Documentation - Modules](https://docs.nestjs.com/modules)
- [NestJS Official Documentation - Testing](https://docs.nestjs.com/fundamentals/testing)
