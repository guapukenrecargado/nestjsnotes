#!/bin/bash

echo "🚀 Setting up NestJS Mastery Project..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed. Please install npm first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    print_error "Node.js version 16 or higher is required. Current version: $(node -v)"
    exit 1
fi

print_success "Node.js $(node -v) detected"

# Install dependencies
print_status "Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    print_success "Dependencies installed successfully"
else
    print_error "Failed to install dependencies"
    exit 1
fi

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    print_status "Creating .env file..."
    cp .env.example .env
    print_success ".env file created from .env.example"
    print_warning "Please edit .env file with your configuration"
else
    print_success ".env file already exists"
fi

# Create uploads directory
print_status "Creating uploads directory..."
mkdir -p uploads
print_success "Uploads directory created"

# Check if PostgreSQL is running
print_status "Checking PostgreSQL connection..."
if command -v psql &> /dev/null; then
    # Try to connect to PostgreSQL
    if psql -h localhost -U postgres -c '\q' 2>/dev/null; then
        print_success "PostgreSQL is running and accessible"
        
        # Create database if it doesn't exist
        print_status "Creating database if it doesn't exist..."
        psql -h localhost -U postgres -c "CREATE DATABASE nestjs_mastery;" 2>/dev/null || print_warning "Database might already exist"
        print_success "Database setup completed"
    else
        print_warning "PostgreSQL is not accessible. Please make sure PostgreSQL is running and configured."
        print_warning "You can start PostgreSQL with: brew services start postgresql (on macOS)"
    fi
else
    print_warning "PostgreSQL client not found. Please install PostgreSQL."
    print_warning "On macOS: brew install postgresql"
    print_warning "On Ubuntu: sudo apt-get install postgresql postgresql-contrib"
fi

# Check if Redis is running
print_status "Checking Redis connection..."
if command -v redis-cli &> /dev/null; then
    if redis-cli ping 2>/dev/null | grep -q "PONG"; then
        print_success "Redis is running and accessible"
    else
        print_warning "Redis is not accessible. Please make sure Redis is running."
        print_warning "You can start Redis with: brew services start redis (on macOS)"
    fi
else
    print_warning "Redis client not found. Please install Redis."
    print_warning "On macOS: brew install redis"
    print_warning "On Ubuntu: sudo apt-get install redis-server"
fi

# Build the application
print_status "Building the application..."
npm run build

if [ $? -eq 0 ]; then
    print_success "Application built successfully"
else
    print_error "Failed to build application"
    exit 1
fi

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Edit .env file with your database and Redis configuration"
echo "2. Make sure PostgreSQL and Redis are running"
echo "3. Start the application with: npm run start:dev"
echo "4. Visit http://localhost:3000/api/docs for API documentation"
echo ""
echo "🔧 Available commands:"
echo "  npm run start:dev    - Start development server"
echo "  npm run start:prod   - Start production server"
echo "  npm run build        - Build the application"
echo "  npm run test         - Run tests"
echo "  npm run test:e2e     - Run e2e tests"
echo ""
echo "📚 Documentation:"
echo "  - API Docs: http://localhost:3000/api/docs"
echo "  - README.md: Comprehensive project documentation"
echo ""
echo "Happy coding! 🚀"
