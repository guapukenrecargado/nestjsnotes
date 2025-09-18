# 🗄️ **Repository Pattern in NestJS: Complete Guide**

## **What is the Repository Pattern?**

The Repository pattern is a **data access pattern** that provides an abstraction layer between your business logic and data persistence. It acts as a **"collection-like"** interface for accessing domain objects.

## **Why Use Repository Pattern?**

### **Benefits:**

1. **Separation of Concerns** - Business logic separated from data access
2. **Testability** - Easy to mock data access layer
3. **Flexibility** - Can switch data sources without changing business logic
4. **Consistency** - Standardized way to access data across the application

## **How NestJS Implements Repository Pattern**

### **1. Entity Definition**

First, you define your domain entities:

```typescript
// user.entity.ts
@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  // ... other properties
}
```

### **2. Repository Injection**

NestJS automatically creates repositories for your entities:

```typescript
// users.service.ts
@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) // ← NestJS creates this repository
    private usersRepository: Repository<User>, // ← TypeORM repository
  ) {}
}
```

### **3. Module Registration**

Register the entity in your module:

```typescript
// users.module.ts
@Module({
  imports: [
    TypeOrmModule.forFeature([User]), // ← Registers User repository
  ],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
```

## **Repository Methods in Your Project**

Let's analyze the repository methods in your `UsersService`:

### **1. Create Operations**

```typescript
async create(createUserDto: CreateUserDto): Promise<User> {
  // Check if user already exists
  const existingUser = await this.usersRepository.findOne({
    where: { email: createUserDto.email },
  });

  if (existingUser) {
    throw new ConflictException('User with this email already exists');
  }

  const user = this.usersRepository.create(createUserDto);  // ← Create entity instance
  return this.usersRepository.save(user);  // ← Persist to database
}
```

### **2. Read Operations**

```typescript
// Find all users with specific fields
async findAll(): Promise<User[]> {
  return this.usersRepository.find({
    select: [
      'id', 'email', 'firstName', 'lastName',
      'avatar', 'isActive', 'createdAt'
    ],
  });
}

// Find by ID with error handling
async findById(id: string): Promise<User> {
  const user = await this.usersRepository.findOne({
    where: { id },
    select: [
      'id', 'email', 'firstName', 'lastName',
      'avatar', 'isActive', 'createdAt', 'lastLoginAt'
    ],
  });

  if (!user) {
    throw new NotFoundException('User not found');
  }

  return user;
}

// Find by email (returns null if not found)
async findByEmail(email: string): Promise<User | null> {
  return this.usersRepository.findOne({
    where: { email },
  });
}
```

### **3. Update Operations**

```typescript
async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
  const user = await this.findById(id);  // ← Reuse existing method

  // Check if email is being changed and if it already exists
  if (updateUserDto.email && updateUserDto.email !== user.email) {
    const existingUser = await this.usersRepository.findOne({
      where: { email: updateUserDto.email },
    });

    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }
  }

  Object.assign(user, updateUserDto);  // ← Update entity properties
  return this.usersRepository.save(user);  // ← Persist changes
}

// Bulk update (more efficient for simple updates)
async updateLastLogin(id: string): Promise<void> {
  await this.usersRepository.update(id, {
    lastLoginAt: new Date(),
  });
}
```

### **4. Delete Operations**

```typescript
async remove(id: string): Promise<void> {
  const user = await this.findById(id);  // ← Ensure user exists
  await this.usersRepository.remove(user);  // ← Remove from database
}
```

## **TypeORM Repository Methods**

### **Basic CRUD Operations**

```typescript
// Create
const user = repository.create(userData);
await repository.save(user);

// Read
const user = await repository.findOne({ where: { id } });
const users = await repository.find({ where: { isActive: true } });

// Update
await repository.update(id, { isActive: false });
await repository.save(user); // For complex updates

// Delete
await repository.remove(user);
await repository.delete(id); // Bulk delete
```

### **Query Methods**

```typescript
// Find with conditions
const users = await repository.find({
  where: { isActive: true },
  select: ['id', 'email', 'firstName'],
  order: { createdAt: 'DESC' },
  take: 10,
  skip: 0,
});

// Find with relations
const user = await repository.findOne({
  where: { id },
  relations: ['posts', 'comments'],
});

// Count records
const count = await repository.count({ where: { isActive: true } });

// Check existence
const exists = await repository.exist({ where: { email } });
```

### **Advanced Queries**

```typescript
// Query Builder
const users = await repository
  .createQueryBuilder('user')
  .leftJoinAndSelect('user.posts', 'post')
  .where('user.isActive = :isActive', { isActive: true })
  .andWhere('post.status = :status', { status: 'published' })
  .orderBy('user.createdAt', 'DESC')
  .limit(10)
  .getMany();

// Raw SQL
const users = await repository.query(
  'SELECT * FROM users WHERE is_active = $1',
  [true],
);
```

## **Custom Repository Pattern**

### **1. Create Custom Repository Interface**

**When to Use Interfaces vs. Direct Implementation:**

#### **When Interfaces ARE Beneficial:**

**1. Dependency Inversion Principle (SOLID)**

```typescript
// ❌ BAD: Depends on concrete class
@Injectable()
export class AuthService {
  constructor(
    private userRepository: DatabaseUserRepository, // ← Tightly coupled
  ) {}
}

// ✅ GOOD: Depends on abstraction
@Injectable()
export class AuthService {
  constructor(
    private userRepository: IUserRepository, // ← Loosely coupled
  ) {}
}
```

**2. Easy Testing**

```typescript
// Without interface - hard to test
@Injectable()
export class AuthService {
  constructor(
    private userRepository: DatabaseUserRepository, // ← Real database dependency
  ) {}
}

// With interface - easy to test
@Injectable()
export class AuthService {
  constructor(
    private userRepository: IUserRepository, // ← Easy to mock
  ) {}
}

// Testing is simple
describe('AuthService', () => {
  let mockRepository: IUserRepository = {
    findByEmail: jest.fn(),
    create: jest.fn(),
  };

  const authService = new AuthService(mockRepository);
});
```

**3. Multiple Implementations**

```typescript
// You can have different implementations for different scenarios
export interface IUserRepository {
  findByEmail(email: string): Promise<User | null>;
}

// Database implementation
export class DatabaseUserRepository implements IUserRepository {
  async findByEmail(email: string): Promise<User | null> {
    // Real database query
  }
}

// Cache implementation
export class CachedUserRepository implements IUserRepository {
  async findByEmail(email: string): Promise<User | null> {
    // Check cache first, then database
  }
}

// Easy to switch implementations
@Module({
  providers: [
    {
      provide: 'IUserRepository',
      useClass:
        process.env.NODE_ENV === 'production'
          ? CachedUserRepository
          : DatabaseUserRepository,
    },
  ],
})
export class UsersModule {}
```

#### **When You DON'T Need Interfaces:**

**1. Simple CRUD Operations**

```typescript
// ✅ GOOD: Just use TypeORM repository directly
@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email } });
  }
}
```

**2. Single Data Source**
If you're only ever going to use one data source (like PostgreSQL), interfaces add unnecessary complexity.

**3. No Complex Testing Requirements**
If your tests are simple and you don't need to mock the repository, interfaces are overkill.

#### **Real-World Example: When Interfaces Shine**

```typescript
// E-commerce application with multiple data sources
export interface IUserRepository {
  findByEmail(email: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
  create(user: CreateUserDto): Promise<User>;
}

// Database implementation (primary)
export class DatabaseUserRepository implements IUserRepository {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.repo.findOne({ where: { email } });
  }
}

// Cache implementation (for performance)
export class CachedUserRepository implements IUserRepository {
  constructor(
    private dbRepo: DatabaseUserRepository,
    private cache: Cache,
  ) {}

  async findByEmail(email: string): Promise<User | null> {
    const cached = await this.cache.get(`user:${email}`);
    if (cached) return cached;

    const user = await this.dbRepo.findByEmail(email);
    if (user) {
      await this.cache.set(`user:${email}`, user, 300);
    }
    return user;
  }
}
```

#### **My Recommendation:**

**Start Simple (Your Current Approach):**

```typescript
// ✅ GOOD: Keep this for now
@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}
}
```

**Add Interfaces When You Need:**

1. **Multiple data sources**
2. **Complex testing requirements**
3. **Performance optimization needs**
4. **Microservices architecture**

**Don't over-engineer** - start simple and add complexity when you have a real need for it!

#### **Basic Interface Example:**

```typescript
// user.repository.interface.ts
export interface IUserRepository {
  findByEmail(email: string): Promise<User | null>;
  findActiveUsers(): Promise<User[]>;
  findByRole(role: string): Promise<User[]>;
  updateLastLogin(id: string): Promise<void>;
}
```

### **2. Implement Custom Repository**

```typescript
// user.repository.ts
@Injectable()
export class UserRepository implements IUserRepository {
  constructor(
    @InjectRepository(User)
    private repository: Repository<User>,
  ) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.repository.findOne({ where: { email } });
  }

  async findActiveUsers(): Promise<User[]> {
    return this.repository.find({
      where: { isActive: true },
      select: ['id', 'email', 'firstName', 'lastName'],
    });
  }

  async findByRole(role: string): Promise<User[]> {
    return this.repository
      .createQueryBuilder('user')
      .leftJoin('user.roles', 'role')
      .where('role.name = :role', { role })
      .getMany();
  }

  async updateLastLogin(id: string): Promise<void> {
    await this.repository.update(id, {
      lastLoginAt: new Date(),
    });
  }
}
```

### **3. Register Custom Repository**

```typescript
// users.module.ts
@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [
    UsersService,
    {
      provide: 'IUserRepository',
      useClass: UserRepository,
    },
  ],
  exports: [UsersService, 'IUserRepository'],
})
export class UsersModule {}
```

### **4. Use Custom Repository**

```typescript
// users.service.ts
@Injectable()
export class UsersService {
  constructor(
    @Inject('IUserRepository')
    private userRepository: IUserRepository,
  ) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findByEmail(email);
  }
}
```

## **Repository Pattern with Relationships**

### **1. Entity Relationships**

```typescript
// user.entity.ts
@Entity('users')
export class User {
  @OneToMany(() => Post, (post) => post.author)
  posts: Post[];

  @OneToMany(() => Comment, (comment) => comment.author)
  comments: Comment[];
}

// post.entity.ts
@Entity('posts')
export class Post {
  @ManyToOne(() => User, (user) => user.posts)
  @JoinColumn({ name: 'authorId' })
  author: User;

  @Column()
  authorId: string;
}
```

### **2. Repository with Relations**

```typescript
// posts.service.ts
@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,
  ) {}

  async findPostsWithAuthor(): Promise<Post[]> {
    return this.postsRepository.find({
      relations: ['author'],
      select: {
        id: true,
        title: true,
        content: true,
        author: {
          id: true,
          firstName: true,
          lastName: true,
        },
      },
    });
  }

  async findPostsByAuthor(authorId: string): Promise<Post[]> {
    return this.postsRepository.find({
      where: { authorId },
      relations: ['author', 'comments'],
    });
  }
}
```

## **Testing Repository Pattern**

### **1. Unit Testing with Mock Repository**

```typescript
describe('UsersService', () => {
  let service: UsersService;
  let repository: Repository<User>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: {
            findOne: jest.fn(),
            find: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
            remove: jest.fn(),
            update: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    repository = module.get<Repository<User>>(getRepositoryToken(User));
  });

  it('should find user by email', async () => {
    const user = { id: '1', email: 'test@example.com' };
    jest.spyOn(repository, 'findOne').mockResolvedValue(user);

    const result = await service.findByEmail('test@example.com');
    expect(result).toEqual(user);
    expect(repository.findOne).toHaveBeenCalledWith({
      where: { email: 'test@example.com' },
    });
  });
});
```

### **2. Integration Testing with Real Database**

```typescript
describe('UsersService Integration', () => {
  let app: INestApplication;
  let service: UsersService;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: 'sqlite',
          database: ':memory:',
          entities: [User],
          synchronize: true,
        }),
        TypeOrmModule.forFeature([User]),
        UsersModule,
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    service = app.get<UsersService>(UsersService);
  });

  it('should create and find user', async () => {
    const userData = {
      email: 'test@example.com',
      firstName: 'John',
      lastName: 'Doe',
      password: 'password123',
    };

    const user = await service.create(userData);
    expect(user.email).toBe(userData.email);

    const foundUser = await service.findByEmail(userData.email);
    expect(foundUser).toBeDefined();
    expect(foundUser.email).toBe(userData.email);
  });
});
```

## **Advanced Repository Patterns**

### **1. Generic Repository Pattern**

```typescript
// base.repository.ts
export abstract class BaseRepository<T> {
  constructor(
    @InjectRepository(Entity)
    protected repository: Repository<T>,
  ) {}

  async findById(id: string): Promise<T> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity) {
      throw new NotFoundException('Entity not found');
    }
    return entity;
  }

  async findAll(): Promise<T[]> {
    return this.repository.find();
  }

  async create(data: Partial<T>): Promise<T> {
    const entity = this.repository.create(data);
    return this.repository.save(entity);
  }

  async update(id: string, data: Partial<T>): Promise<T> {
    const entity = await this.findById(id);
    Object.assign(entity, data);
    return this.repository.save(entity);
  }

  async remove(id: string): Promise<void> {
    const entity = await this.findById(id);
    await this.repository.remove(entity);
  }
}

// user.repository.ts
@Injectable()
export class UserRepository extends BaseRepository<User> {
  constructor(
    @InjectRepository(User)
    repository: Repository<User>,
  ) {
    super(repository);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.repository.findOne({ where: { email } });
  }
}
```

### **2. Repository with Caching**

```typescript
@Injectable()
export class CachedUserRepository {
  constructor(
    @InjectRepository(User)
    private repository: Repository<User>,
    @Inject(CACHE_MANAGER)
    private cacheManager: Cache,
  ) {}

  async findById(id: string): Promise<User> {
    const cacheKey = `user:${id}`;
    let user = await this.cacheManager.get<User>(cacheKey);

    if (!user) {
      user = await this.repository.findOne({ where: { id } });
      if (user) {
        await this.cacheManager.set(cacheKey, user, 300); // 5 minutes
      }
    }

    return user;
  }

  async update(id: string, data: Partial<User>): Promise<User> {
    const user = await this.repository.save({ id, ...data });
    await this.cacheManager.del(`user:${id}`);
    return user;
  }
}
```

### **3. Repository with Soft Delete**

```typescript
@Entity('users')
export class User {
  @DeleteDateColumn()
  deletedAt?: Date;
}

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(User)
    private repository: Repository<User>,
  ) {}

  async softDelete(id: string): Promise<void> {
    await this.repository.softDelete(id);
  }

  async findWithDeleted(): Promise<User[]> {
    return this.repository.find({ withDeleted: true });
  }

  async restore(id: string): Promise<void> {
    await this.repository.restore(id);
  }
}
```

## **Best Practices**

### **1. Use Specific Select Fields**

```typescript
// ✅ GOOD: Select only needed fields
async findAll(): Promise<User[]> {
  return this.usersRepository.find({
    select: ['id', 'email', 'firstName', 'lastName'],
  });
}

// ❌ AVOID: Selecting all fields
async findAll(): Promise<User[]> {
  return this.usersRepository.find();  // Gets all fields including password
}
```

### **2. Handle Errors Appropriately**

```typescript
// ✅ GOOD: Proper error handling
async findById(id: string): Promise<User> {
  const user = await this.usersRepository.findOne({ where: { id } });

  if (!user) {
    throw new NotFoundException('User not found');
  }

  return user;
}
```

### **3. Use Transactions for Complex Operations**

```typescript
async createUserWithProfile(userData: CreateUserDto, profileData: CreateProfileDto) {
  return this.dataSource.transaction(async manager => {
    const user = manager.create(User, userData);
    const savedUser = await manager.save(user);

    const profile = manager.create(Profile, {
      ...profileData,
      userId: savedUser.id,
    });

    return manager.save(profile);
  });
}
```

### **4. Implement Pagination**

```typescript
async findUsersWithPagination(page: number, limit: number) {
  const [users, total] = await this.usersRepository.findAndCount({
    select: ['id', 'email', 'firstName', 'lastName'],
    skip: (page - 1) * limit,
    take: limit,
    order: { createdAt: 'DESC' },
  });

  return {
    data: users,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}
```

### **5. Use Query Builder for Complex Queries**

```typescript
async findUsersWithPostsAndComments(): Promise<User[]> {
  return this.usersRepository
    .createQueryBuilder('user')
    .leftJoinAndSelect('user.posts', 'post')
    .leftJoinAndSelect('post.comments', 'comment')
    .where('user.isActive = :isActive', { isActive: true })
    .andWhere('post.status = :status', { status: 'published' })
    .orderBy('user.createdAt', 'DESC')
    .getMany();
}
```

## **Common Mistakes to Avoid**

### **1. Not Using Select Fields**

```typescript
// ❌ BAD: Exposes sensitive data
async findAll(): Promise<User[]> {
  return this.usersRepository.find();  // Includes password field
}

// ✅ GOOD: Select only needed fields
async findAll(): Promise<User[]> {
  return this.usersRepository.find({
    select: ['id', 'email', 'firstName', 'lastName'],
  });
}
```

### **2. Not Handling Null Results**

```typescript
// ❌ BAD: No null check
async findById(id: string): Promise<User> {
  return this.usersRepository.findOne({ where: { id } });  // Can return null
}

// ✅ GOOD: Proper null handling
async findById(id: string): Promise<User> {
  const user = await this.usersRepository.findOne({ where: { id } });
  if (!user) {
    throw new NotFoundException('User not found');
  }
  return user;
}
```

### **3. Not Using Transactions for Related Operations**

```typescript
// ❌ BAD: No transaction
async createUserWithProfile(userData: CreateUserDto, profileData: CreateProfileDto) {
  const user = await this.usersRepository.save(userData);
  const profile = await this.profileRepository.save({ ...profileData, userId: user.id });
  return { user, profile };
}

// ✅ GOOD: Use transaction
async createUserWithProfile(userData: CreateUserDto, profileData: CreateProfileDto) {
  return this.dataSource.transaction(async manager => {
    const user = await manager.save(User, userData);
    const profile = await manager.save(Profile, { ...profileData, userId: user.id });
    return { user, profile };
  });
}
```

## **Performance Considerations**

### **1. Use Indexes**

```typescript
@Entity('users')
export class User {
  @Column({ unique: true })
  @Index() // ← Add index for frequently queried fields
  email: string;

  @Column()
  @Index() // ← Add index for search fields
  firstName: string;
}
```

### **2. Use Lazy Loading for Relations**

```typescript
// Only load relations when needed
async findUserWithPosts(id: string): Promise<User> {
  return this.usersRepository.findOne({
    where: { id },
    relations: ['posts'],  // ← Only load when needed
  });
}
```

### **3. Use Bulk Operations**

```typescript
// ✅ GOOD: Bulk update
async updateLastLoginForUsers(userIds: string[]): Promise<void> {
  await this.usersRepository.update(
    { id: In(userIds) },
    { lastLoginAt: new Date() }
  );
}

// ❌ AVOID: Individual updates in loop
async updateLastLoginForUsers(userIds: string[]): Promise<void> {
  for (const id of userIds) {
    await this.usersRepository.update(id, { lastLoginAt: new Date() });
  }
}
```

## **Summary**

The Repository pattern in NestJS:

1. **Abstracts data access** from business logic
2. **Uses TypeORM repositories** for database operations
3. **Provides consistent interface** for data operations
4. **Enables easy testing** with mock repositories
5. **Supports complex queries** and relationships
6. **Follows SOLID principles** for maintainable code

Your current implementation already follows many best practices with proper error handling, field selection, and separation of concerns!

## **Additional Resources**

- [NestJS Official Documentation - TypeORM](https://docs.nestjs.com/techniques/database)
- [TypeORM Official Documentation](https://typeorm.io/)
- [Repository Pattern - Martin Fowler](https://martinfowler.com/eaaCatalog/repository.html)
- [NestJS Testing Documentation](https://docs.nestjs.com/fundamentals/testing)
