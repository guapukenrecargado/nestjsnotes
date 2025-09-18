# NestJS Mastery - Comprehensive Learning Project

A complete NestJS application demonstrating best practices, patterns, and advanced features for mastering the framework.

## 🚀 Features

### Core Features

- **Authentication & Authorization** - JWT-based auth with Passport strategies
- **User Management** - Complete CRUD operations with validation
- **Post Management** - Blog-like post system with categories
- **Comment System** - Nested comments with approval workflow
- **File Upload** - File management with size and type validation
- **Real-time Notifications** - WebSocket integration
- **Category Management** - Content categorization

### Advanced NestJS Features

- **Database Integration** - TypeORM with PostgreSQL
- **Validation** - Class-validator with custom pipes
- **Exception Handling** - Global exception filters
- **Interceptors** - Logging and response transformation
- **Guards** - JWT and role-based guards
- **Middleware** - Custom logging middleware
- **Caching** - Redis integration
- **Rate Limiting** - Throttling protection
- **Task Scheduling** - Cron jobs
- **Queue Management** - Bull queue integration
- **Event Emitters** - Event-driven architecture
- **WebSockets** - Real-time communication
- **API Documentation** - Swagger/OpenAPI integration
- **Testing** - Unit and integration tests

## 🛠️ Tech Stack

- **Framework**: NestJS
- **Database**: PostgreSQL with TypeORM
- **Authentication**: JWT with Passport
- **Validation**: Class-validator & Class-transformer
- **Documentation**: Swagger/OpenAPI
- **Caching**: Redis
- **Queue**: Bull
- **WebSocket**: Socket.io
- **Testing**: Jest
- **File Upload**: Multer

## 📦 Installation

1. **Clone and navigate to the project**:

   ```bash
   cd /Users/antoniodiego/dev/webdev/nestjs-mastery
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Set up environment variables**:

   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Set up PostgreSQL database**:

   ```bash
   # Create database
   createdb nestjs_mastery
   ```

5. **Run the application**:

   ```bash
   # Development
   npm run start:dev

   # Production
   npm run build
   npm run start:prod
   ```

## 🗄️ Database Setup

The application uses PostgreSQL with TypeORM. Make sure you have PostgreSQL running and create a database:

```sql
CREATE DATABASE nestjs_mastery;
```

The application will automatically create tables on first run in development mode.

## 🔧 Environment Variables

Create a `.env` file with the following variables:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=nestjs_mastery

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# Application Configuration
PORT=3000
NODE_ENV=development

# Rate Limiting
THROTTLE_TTL=60
THROTTLE_LIMIT=10

# File Upload
MAX_FILE_SIZE=10485760
```

## 📚 API Documentation

Once the application is running, visit:

- **Swagger UI**: http://localhost:3000/api/docs
- **API Base URL**: http://localhost:3000/api/v1

## 🏗️ Project Structure

```
src/
├── config/                 # Configuration files
├── constants/              # Application constants
├── decorators/             # Custom decorators
├── dto/                    # Data Transfer Objects
├── entities/               # TypeORM entities
├── filters/                # Exception filters
├── guards/                 # Authentication guards
├── interceptors/           # Response interceptors
├── middleware/             # Custom middleware
├── modules/                # Feature modules
│   ├── auth/              # Authentication module
│   ├── users/             # User management
│   ├── posts/             # Post management
│   ├── comments/          # Comment system
│   ├── categories/        # Category management
│   ├── files/             # File upload
│   ├── notifications/     # Notification system
│   └── websocket/         # WebSocket gateway
├── pipes/                  # Validation pipes
├── strategies/             # Passport strategies
├── types/                  # TypeScript types
├── utils/                  # Utility functions
├── app.module.ts          # Root module
└── main.ts                # Application entry point
```

## 🧪 Testing

Run tests with:

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 🚀 Key Learning Concepts

### 1. **Modules & Dependency Injection**

- How to structure modules
- Dependency injection patterns
- Module communication

### 2. **Controllers & Services**

- RESTful API design
- Service layer architecture
- Request/Response handling

### 3. **Database Integration**

- TypeORM entities and relationships
- Repository pattern
- Database migrations

### 4. **Authentication & Authorization**

- JWT implementation
- Passport strategies
- Guard implementation

### 5. **Validation & Pipes**

- DTO validation
- Custom pipes
- Error handling

### 6. **Interceptors & Middleware**

- Response transformation
- Request logging
- Global interceptors

### 7. **Exception Handling**

- Custom exceptions
- Global exception filters
- Error responses

### 8. **Real-time Features**

- WebSocket implementation
- Real-time notifications
- Socket.io integration

### 9. **File Management**

- File upload handling
- File validation
- Storage management

### 10. **Testing**

- Unit testing
- Integration testing
- Mocking strategies

## 📖 API Endpoints

### Authentication

- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/refresh` - Refresh token
- `GET /api/v1/auth/profile` - Get current user

### Users

- `GET /api/v1/users` - Get all users
- `GET /api/v1/users/:id` - Get user by ID
- `PATCH /api/v1/users/:id` - Update user
- `DELETE /api/v1/users/:id` - Delete user
- `GET /api/v1/users/profile/me` - Get current user profile
- `PATCH /api/v1/users/profile/me` - Update current user profile

### Posts

- `GET /api/v1/posts` - Get all posts (with pagination)
- `GET /api/v1/posts/:id` - Get post by ID
- `POST /api/v1/posts` - Create new post
- `PATCH /api/v1/posts/:id` - Update post
- `DELETE /api/v1/posts/:id` - Delete post
- `POST /api/v1/posts/:id/like` - Like post
- `POST /api/v1/posts/:id/unlike` - Unlike post

### Comments

- `GET /api/v1/comments` - Get all comments
- `GET /api/v1/comments/:id` - Get comment by ID
- `POST /api/v1/comments` - Create new comment
- `PATCH /api/v1/comments/:id` - Update comment
- `DELETE /api/v1/comments/:id` - Delete comment
- `POST /api/v1/comments/:id/approve` - Approve comment

### Categories

- `GET /api/v1/categories` - Get all categories
- `GET /api/v1/categories/:id` - Get category by ID
- `POST /api/v1/categories` - Create new category
- `PATCH /api/v1/categories/:id` - Update category
- `DELETE /api/v1/categories/:id` - Delete category

### Files

- `POST /api/v1/files/upload` - Upload file
- `GET /api/v1/files` - Get user files
- `GET /api/v1/files/:id` - Get file by ID
- `DELETE /api/v1/files/:id` - Delete file

### Notifications

- `GET /api/v1/notifications` - Get user notifications
- `GET /api/v1/notifications/unread` - Get unread notifications
- `GET /api/v1/notifications/unread/count` - Get unread count
- `PATCH /api/v1/notifications/:id/read` - Mark as read
- `PATCH /api/v1/notifications/read-all` - Mark all as read
- `DELETE /api/v1/notifications/:id` - Delete notification

## 🔐 Authentication

The API uses JWT tokens for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## 📝 Example Usage

### 1. Register a new user

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### 3. Create a post (with authentication)

```bash
curl -X POST http://localhost:3000/api/v1/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-jwt-token>" \
  -d '{
    "title": "My First Post",
    "content": "This is the content of my first post...",
    "status": "published"
  }'
```

## 🎯 Learning Path

1. **Start with the basics**: Explore the module structure and dependency injection
2. **Understand controllers and services**: See how they work together
3. **Learn about validation**: Check out the DTOs and validation pipes
4. **Explore authentication**: Understand JWT and guards
5. **Study database integration**: Look at entities and repositories
6. **Examine advanced features**: Interceptors, filters, middleware
7. **Learn about testing**: Check out the test files
8. **Explore real-time features**: WebSocket implementation

## 🤝 Contributing

This is a learning project, but feel free to:

- Add new features
- Improve existing code
- Add more tests
- Enhance documentation

## 📄 License

This project is for educational purposes.

## 🙏 Acknowledgments

- NestJS team for the amazing framework
- TypeORM for database integration
- All the open-source contributors

---

**Happy Learning! 🚀**

This project demonstrates the power and flexibility of NestJS. Use it as a reference for building your own applications and mastering the framework.
