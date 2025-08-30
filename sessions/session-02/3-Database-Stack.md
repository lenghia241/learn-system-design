# Database Stack: PostgreSQL + Prisma + Redis

**Session 2 - Topic 3: Understanding Our Database Architecture**

---

## 🎯 **Learning Objective**
Understand the three database technologies in our stack, why we need each one, and how to set them up securely.

---

## 🗄️ **STEP 1: EXPLAIN WHAT & WHY**

### **PostgreSQL - The Main Database**

**What is PostgreSQL?**
- A powerful, reliable database that stores our events permanently
- Used by Netflix, Instagram, Spotify, and thousands of companies
- Stores data in tables with rows and columns

**Why PostgreSQL for Event Sourcing?**
- **ACID Transactions**: All events save together or none save (atomicity)
- **JSON Support**: Can store event data as flexible JSON
- **Performance**: Fast queries with proper indexes
- **Reliability**: Battle-tested for mission-critical applications

**Example Storage:**
```sql
events_table:
| id  | stream_id | type         | data                    | timestamp           |
|-----|-----------|--------------|-------------------------|---------------------|
| 1   | task-123  | TaskCreated  | {"title": "Fix bug"}    | 2024-01-15 10:30:00 |
| 2   | task-123  | TaskAssigned | {"assignee": "John"}    | 2024-01-15 10:35:00 |
```

### **Prisma - The JavaScript Interface**

**What is Prisma?**
- A tool that lets us talk to PostgreSQL using TypeScript instead of SQL
- Provides type safety and prevents database errors
- Handles database migrations automatically

**Why Prisma instead of raw SQL?**
- **Type Safety**: Prevents bugs at compile time
- **Developer Experience**: Auto-completion and error checking
- **Migrations**: Automatically updates database structure
- **Query Builder**: Easier to read and maintain

**Example Comparison:**
```sql
-- Raw SQL (prone to typos and errors)
SELECT * FROM events WHERE stream_id = 'task-123' ORDER BY version ASC;
```

```typescript
// Prisma TypeScript (type-safe and readable)
const events = await prisma.event.findMany({
  where: { streamId: 'task-123' },
  orderBy: { version: 'asc' }
})
```

### **Redis - The Fast Cache**

**What is Redis?**
- Super-fast in-memory storage for frequently accessed data
- Used for caching to improve performance
- Stores data temporarily (lost when server restarts)

**Why Redis for caching?**
- **Speed**: 100x faster than database queries
- **Scalability**: Reduces load on PostgreSQL
- **Real-time**: Perfect for live updates and notifications

**Performance Comparison:**
```
Database Query:    50-200ms (slow)
Redis Cache:       1-5ms   (super fast)
```

**Cache Strategy:**
```typescript
// First request: Read from database (slow)
const events = await prisma.event.findMany({ where: { streamId: 'task-123' }})
await redis.set('task-123', JSON.stringify(events)) // Cache it

// Subsequent requests: Read from cache (fast)
const cachedEvents = await redis.get('task-123')
return JSON.parse(cachedEvents)
```

---

## 💻 **STEP 2: EXPLAIN SETUP REQUIREMENTS**

### **For Local Development (FREE)**

**PostgreSQL Setup:**
- **Option 1**: Install PostgreSQL locally (free forever)
- **Option 2**: Use Docker (easier, also free)
- **No registration required**
- **No credit card needed**

**Prisma Setup:**
- Just an npm package (`npm install prisma @prisma/client`)
- **No external service needed**
- **No registration required**

**Redis Setup:**
- **Option 1**: Install Redis locally (free)
- **Option 2**: Use Docker (easier)
- **No registration required**
- **No credit card needed**

### **For Production (Later - PAID)**

**Database Hosting:**
- **Supabase**: Free tier, then $25/month
- **Railway**: $5/month
- **AWS RDS**: $15-50/month

**Redis Hosting:**
- **Upstash**: Free tier, then $0.20/100k requests
- **Redis Cloud**: Free tier, then $7/month

---

## 🔒 **STEP 3: SECURITY IMPLEMENTATION**

### **Environment Variables Setup**

**What are Environment Variables?**
- Secret configuration values stored outside your code
- Never committed to Git (stays secure)
- Different values for development vs production

**File Structure:**
```
project/
├── .env.local          # Your local secrets (NEVER commit)
├── .env.example        # Template showing what variables needed
├── .gitignore          # Ensures .env.local never gets committed
└── src/lib/db.ts       # Code that uses environment variables
```

### **Security Best Practices**

**✅ GOOD - Using Environment Variables:**
```typescript
// src/lib/db.ts
const databaseUrl = process.env.DATABASE_URL
const redisUrl = process.env.REDIS_URL

if (!databaseUrl) {
  throw new Error('DATABASE_URL environment variable is required')
}
```

**❌ BAD - Hardcoded Secrets:**
```typescript
// NEVER DO THIS - secrets visible in code
const databaseUrl = "postgresql://user:mypassword123@localhost:5432/taskflow"
const redisUrl = "redis://localhost:6379"
```

**Environment Variable Naming Convention:**
```bash
# .env.local
DATABASE_URL="postgresql://username:password@localhost:5432/taskflow_dev"
REDIS_URL="redis://localhost:6379"
NEXTAUTH_SECRET="your-random-secret-key-here"
```

---

## 📋 **STEP 4: VERIFICATION CHECKLIST**

Before we start coding, verify understanding:

**Database Stack Roles:**
- [ ] PostgreSQL = permanent storage for events
- [ ] Prisma = TypeScript interface to PostgreSQL  
- [ ] Redis = fast cache for performance

**Setup Requirements:**
- [ ] All three can run locally (free)
- [ ] No external registrations needed for development
- [ ] Production hosting requires paid services later

**Security Practices:**
- [ ] Secrets go in `.env.local` file
- [ ] `.env.local` is in `.gitignore`  
- [ ] Code uses `process.env.VARIABLE_NAME`
- [ ] Never hardcode passwords/URLs in code

---

**Next Step:** Create the local development setup guide with exact installation commands.
