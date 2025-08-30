# Git Version Control Setup

**Session 2 - Topic 5: Setting Up Git for Professional Development**

---

## 🎯 **Learning Objective**
Set up Git version control for our project with proper security practices to track our Staff Engineer learning journey.

---

## 📚 **STEP 1: EXPLAIN WHAT & WHY**

### **What is Git?**
- **Version Control System**: Tracks changes to your code over time
- **Time Machine**: Can go back to any previous version of your project
- **Collaboration Tool**: Multiple developers can work on same project safely
- **Backup System**: Your code is saved in multiple places

### **Why Git for Our Learning Project?**
- **Progress Tracking**: Save each session's achievements
- **Safety Net**: Never lose work due to mistakes or crashes  
- **Portfolio Building**: Professional history of your development
- **Deployment Ready**: Required for hosting on Vercel, Netlify, etc.
- **Industry Standard**: All professional developers use Git

### **Git vs GitHub/GitLab**
- **Git**: Tool that runs on your computer (local)
- **GitHub**: Online service that stores Git repositories (remote)
- **Analogy**: Git = Camera, GitHub = Photo sharing service

---

## 💻 **STEP 2: EXPLAIN SETUP REQUIREMENTS**

### **Prerequisites**
- **Git Installation**: Usually pre-installed on Mac, downloadable for Windows
- **No Registration Required**: Git works locally (GitHub is optional)
- **No Cost**: Git is completely free

### **Optional (But Recommended)**
- **GitHub Account**: Free online backup and portfolio showcase
- **No Credit Card**: GitHub free tier is sufficient for learning

---

## 🔒 **STEP 3: SECURITY IMPLEMENTATION**

### **Critical Security Rule**
**NEVER commit secrets to Git - they become public forever**

### **Files That Must Be Ignored**
```bash
# Secret files (NEVER commit these)
.env.local
.env
*.env
.env.*

# Dependencies (can be regenerated)
node_modules/
.next/

# Build outputs
dist/
build/

# Database files
*.db
*.sqlite

# IDE files
.vscode/
.idea/
```

### **Security Verification Process**
Before every Git commit:
1. Check `.gitignore` includes all secret files
2. Run `git status` to see what will be committed
3. Verify no `.env` files or passwords are listed
4. Only commit after security verification

---

## 🚀 **STEP 4: Git SETUP PROCESS**

### **Step 4.1: Verify Git Installation**
```bash
# Check if Git is installed
git --version
# Should show: git version 2.x.x

# If not installed (unlikely on Mac):
# brew install git
```

### **Step 4.2: Configure Git Identity**
```bash
# Set your identity (used in commit history)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Verify configuration
git config --list
```

### **Step 4.3: Initialize Git Repository**
```bash
# Navigate to project directory
cd /Users/nghiale/CascadeProjects/FullStack-System-Design-Learning

# Initialize Git repository
git init

# Verify repository created
ls -la
# Should see .git/ directory
```

### **Step 4.4: Create Comprehensive .gitignore**
```bash
# Create .gitignore file
cat > .gitignore << 'EOF'
# Environment variables (SECURITY CRITICAL)
.env
.env.local
.env.*.local
*.env

# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Next.js build outputs
.next/
out/
dist/
build/

# Database files
*.db
*.sqlite
*.db-journal

# IDE and editor files
.vscode/
.idea/
*.swp
*.swo
*~

# OS generated files
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db

# Logs
logs
*.log

# Runtime data
pids
*.pid
*.seed
*.pid.lock

# Coverage directory used by tools like istanbul
coverage/
.nyc_output/

# Temporary folders
tmp/
temp/
EOF
```

### **Step 4.5: Security Verification**
```bash
# Check what files Git will track
git status

# CRITICAL: Verify .env files are NOT listed
# If you see any .env files, add them to .gitignore immediately
```

### **Step 4.6: Create Initial Commit**
```bash
# Add all files (except those in .gitignore)
git add .

# Verify what will be committed (SECURITY CHECK)
git status
# Should NOT see any .env files or secrets

# Create initial commit
git commit -m "Initial commit: Project setup and documentation

- Added session documentation with numbered files
- Created Event Sourcing types and architecture
- Set up database schema (Prisma)
- Configured security practices (.gitignore)
- Session 1: FUDGES framework and system design
- Session 2: Next.js App Router and Event Sourcing"
```

---

## 📈 **STEP 5: Git WORKFLOW FOR LEARNING**

### **After Each Session**
```bash
# 1. Add new/changed files
git add .

# 2. SECURITY CHECK - verify no secrets
git status

# 3. Commit with descriptive message
git commit -m "Session X: [Topic] - [What you learned/built]"

# Example:
git commit -m "Session 2: Database Setup - PostgreSQL, Prisma, Redis configuration"
```

### **Commit Message Format**
```
Session X: [Topic] - [Brief description]

- Specific thing 1 you learned/built
- Specific thing 2 you learned/built  
- Key concept or file created
```

### **Viewing Your Progress**
```bash
# See all commits (your learning timeline)
git log --oneline

# See what changed in last commit
git show

# See current status
git status
```

---

## 🔍 **STEP 6: SECURITY VERIFICATION CHECKLIST**

**Before Every Commit:**
- [ ] `.gitignore` includes `.env*` patterns
- [ ] Run `git status` and verify no secret files listed
- [ ] Check no database passwords in any committed files
- [ ] Verify no API keys in any committed files
- [ ] Only commit after security verification passes

**Red Flags (NEVER commit these):**
- Any file containing passwords or API keys
- Files with `.env` in the name
- Database connection strings with actual passwords
- Any file in `.gitignore`

---

## 🎯 **STEP 7: Optional GitHub Setup**

### **Why GitHub?**
- **Online Backup**: Code safe even if computer crashes
- **Portfolio**: Showcase your learning journey
- **Collaboration**: Share with others later
- **Deployment**: Required for Vercel, Netlify hosting

### **GitHub Setup (Optional)**
```bash
# 1. Create account at github.com (free)
# 2. Create new repository "FullStack-System-Design-Learning"
# 3. Connect local Git to GitHub

git remote add origin https://github.com/yourusername/FullStack-System-Design-Learning.git
git branch -M main
git push -u origin main
```

---

**Next Step:** Verify Git setup and create initial commit with security verification.
