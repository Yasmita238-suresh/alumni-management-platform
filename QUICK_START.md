# Quick Start - Alumni Management Platform

## 5-Minute Setup

### 1. Install Dependencies (2 minutes)
```bash
npm install
cd client && npm install && cd ..
```

### 2. Configure Environment (1 minute)
```bash
cp .env.example .env
```

Edit `.env` and add:
- MongoDB URI from MongoDB Atlas
- JWT Secret (any random string)

### 3. Start Application (1 minute)
```bash
npm run dev
```

### 4. Create Test Accounts (1 minute)

Visit http://localhost:3000/register and create:

**Admin Account:**
- Email: admin@test.com
- Password: admin123
- Role: Admin

**Alumni Account:**
- Email: alumni@test.com
- Password: alumni123
- Role: Alumni

**Student Account:**
- Email: student@test.com
- Password: student123
- Role: Student

## Test the Platform

1. **As Alumni**: Create your profile
2. **As Student**: Search alumni and send connection request
3. **As Alumni**: Accept the connection request
4. **As Admin**: View analytics and manage users

## Need Help?

- Full setup: See SETUP_GUIDE.md
- Testing: See TESTING_GUIDE.md
- Deployment: See DEPLOYMENT_GUIDE.md
