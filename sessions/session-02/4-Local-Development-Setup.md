# Local Development Setup Guide

**Session 2 - Topic 4: Installing PostgreSQL, Prisma, Redis Locally**

---

## 🎯 **Learning Objective**
Set up our complete database stack on your local machine with proper security practices.

---

## 🚀 **STEP 1: Install PostgreSQL**

### **Option A: Using Homebrew (Recommended for Mac)**

```bash
# Install PostgreSQL
brew install postgresql@15

# Start PostgreSQL service
brew services start postgresql@15

# Create your user database
createdb taskflow_dev
```

### **Option B: Using Docker (Cross-platform)**

```bash
# Create docker-compose.yml in project root
# Run PostgreSQL in container
docker run --name postgres-dev \
  -e POSTGRES_DB=taskflow_dev \
  -e POSTGRES_USER=taskflow_user \
  -e POSTGRES_PASSWORD=dev_password_123 \
  -p 5432:5432 \
  -d postgres:15
```

### **Verify PostgreSQL Installation**

```bash
# Test connection
psql -h localhost -p 5432 -U taskflow_user -d taskflow_dev

# You should see:
# taskflow_dev=#
```

---

## 🚀 **STEP 2: Install Redis**

### **Option A: Using Homebrew (Mac)**

```bash
# Install Redis
brew install redis

# Start Redis service
brew services start redis

# Test Redis
redis-cli ping
# Should return: PONG
```

### **Option B: Using Docker**

```bash
# Run Redis in container
docker run --name redis-dev \
  -p 6379:6379 \
  -d redis:7-alpine

# Test Redis
docker exec redis-dev redis-cli ping
# Should return: PONG
```

---

## 🚀 **STEP 3: Install Prisma & Setup**

### **Install Prisma Packages**

```bash
# Navigate to project directory
cd /Users/nghiale/CascadeProjects/FullStack-System-Design-Learning/project

# Install Prisma CLI and client
npm install prisma @prisma/client
npm install redis @types/redis

# Initialize Prisma
npx prisma init
```

### **Configure Prisma Schema**

Prisma creates `prisma/schema.prisma` - we already have this file configured.

---

## 🔒 **STEP 4: SECURITY SETUP**

### **Create Environment Files**

**Create `.env.local`:**
```bash
# Create the secret environment file
touch .env.local

# Add to .env.local (replace with your actual values):
DATABASE_URL="postgresql://taskflow_user:dev_password_123@localhost:5432/taskflow_dev"
REDIS_URL="redis://localhost:6379"
NEXTAUTH_SECRET="your-random-32-character-secret-key-here"
```

**Create `.env.example`:**
```bash
# Create template file for other developers
touch .env.example

# Add to .env.example:
DATABASE_URL="postgresql://username:password@localhost:5432/database_name"
REDIS_URL="redis://localhost:6379"
NEXTAUTH_SECRET="your-secret-key-here"
```

### **Update .gitignore**

```bash
# Add to .gitignore to prevent committing secrets
echo ".env.local" >> .gitignore
echo ".env" >> .gitignore
echo "*.env" >> .gitignore
```

### **Create Database Configuration**

**Create `src/lib/db.ts`:**
```typescript
import { PrismaClient } from '@prisma/client'
import { Redis } from 'redis'

// Validate environment variables
const databaseUrl = process.env.DATABASE_URL
const redisUrl = process.env.REDIS_URL

if (!databaseUrl) {
  throw new Error('DATABASE_URL environment variable is required')
}

if (!redisUrl) {
  throw new Error('REDIS_URL environment variable is required')
}

// Create Prisma client (singleton pattern)
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}

// Create Redis client
export const redis = new Redis(redisUrl)
```

---

## 🚀 **STEP 5: Generate Database Tables**

### **Run Prisma Migrations**

```bash
# Generate Prisma client
npx prisma generate

# Create and run first migration
npx prisma migrate dev --name init

# Open Prisma Studio to view tables
npx prisma studio
```

### **Expected Output**
```
✔ Generated Prisma Client
✔ The following migration(s) have been created and applied:
  20240130123456_init/
    └─ migration.sql

✔ Running generate... ✓
```

---

## 🧪 **STEP 6: Test the Setup**

### **Create Test Script**

**Create `test-db-connection.js`:**
```javascript
const { PrismaClient } = require('@prisma/client')
const { Redis } = require('redis')

async function testDatabaseConnection() {
  try {
    // Test PostgreSQL
    const prisma = new PrismaClient()
    await prisma.$connect()
    console.log('✅ PostgreSQL connected successfully')
    await prisma.$disconnect()
    
    // Test Redis
    const redis = new Redis(process.env.REDIS_URL)
    await redis.ping()
    console.log('✅ Redis connected successfully')
    await redis.disconnect()
    
    console.log('🎉 All database connections working!')
  } catch (error) {
    console.error('❌ Database connection failed:', error.message)
    process.exit(1)
  }
}

testDatabaseConnection()
```

### **Run Test**

```bash
# Load environment variables and test
node -r dotenv/config test-db-connection.js dotenv_config_path=.env.local
```

---

## ✅ **STEP 7: SECURITY VERIFICATION CHECKLIST**

**Environment Variables:**
- [ ] `.env.local` created with database credentials
- [ ] `.env.example` created as template
- [ ] `.env.local` added to `.gitignore`
- [ ] No hardcoded secrets in any `.ts` or `.js` files

**Database Security:**
- [ ] PostgreSQL uses non-default password
- [ ] Database user has limited permissions (not root/admin)
- [ ] Connection string uses environment variables

**Code Security:**
- [ ] All database connections use `process.env.VARIABLE_NAME`
- [ ] Error handling prevents credential leakage
- [ ] Prisma client properly configured with environment variables

---

## 🚨 **Common Issues & Solutions**

### **PostgreSQL Connection Refused**
```bash
# Check if PostgreSQL is running
brew services list | grep postgresql
# If not running: brew services start postgresql@15
```

### **Redis Connection Failed**
```bash
# Check Redis status
brew services list | grep redis
# If not running: brew services start redis
```

### **Prisma Migration Errors**
```bash
# Reset database if needed
npx prisma migrate reset
npx prisma migrate dev --name init
```

---

**Next Step:** Verify all services are running and environment variables are properly configured before building the Event Store.
