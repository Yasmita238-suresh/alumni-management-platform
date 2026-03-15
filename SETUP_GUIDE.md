# Alumni Management Platform - Setup Guide

## Quick Start Guide

### Step 1: Install Backend Dependencies

```bash
npm install
```

This will install:
- express
- mongoose
- bcryptjs
- jsonwebtoken
- dotenv
- cors
- express-validator
- nodemon (dev)
- concurrently (dev)

### Step 2: Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your MongoDB connection string and JWT secret:

```
PORT=5000
MONGODB_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/alumni_platform
JWT_SECRET=your_super_secret_jwt_key_here
NODE_ENV=development
```

**Important:** 
- Get your MongoDB URI from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Generate a strong JWT secret (you can use: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)

### Step 3: Install Frontend Dependencies

```bash
cd client
npm install
```

This will install:
- react
- react-dom
- react-router-dom
- axios
- tailwindcss
- react-scripts

### Step 4: Start the Application

From the root directory:

```bash
# Start both backend and frontend
npm run dev
```

Or start them separately:

```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
cd client
npm start
```

### Step 5: Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/health

## First Time Setup

### Create Admin Account

1. Go to http://localhost:3000/register
2. Fill in the form:
   - Username: admin
   - Email: admin@example.com
   - Password: admin123
   - Role: Admin
3. Click Register

### Create Test Accounts

**Alumni Account:**
- Username: john_alumni
- Email: john@example.com
- Password: password123
- Role: Alumni

**Student Account:**
- Username: jane_student
- Email: jane@example.com
- Password: password123
- Role: Student

## Testing the Platform

### As Alumni:
1. Login with alumni credentials
2. Go to "My Profile" tab
3. Fill in your professional profile
4. Go to "Connection Requests" to see incoming requests

### As Student:
1. Login with student credentials
2. Go to "Search Alumni" tab
3. Search for alumni by filters
4. Send connection requests
5. Check "My Connections" tab for status

### As Admin:
1. Login with admin credentials
2. View analytics dashboard
3. Manage users in "User Management" tab

## Troubleshooting

### MongoDB Connection Issues

If you see "MongoDB connection error":
1. Check your MONGODB_URI in .env
2. Ensure your IP is whitelisted in MongoDB Atlas
3. Verify database user credentials

### Port Already in Use

If port 5000 or 3000 is in use:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:5000 | xargs kill -9
```

### CORS Issues

If you see CORS errors:
1. Ensure backend is running on port 5000
2. Check client/package.json has `"proxy": "http://localhost:5000"`

### JWT Token Issues

If authentication fails:
1. Clear browser localStorage
2. Verify JWT_SECRET is set in .env
3. Check token expiration (24 hours by default)

## Project Structure

```
alumni-management-platform/
├── server/
│   ├── models/
│   │   ├── User.js
│   │   ├── Profile.js
│   │   ├── Connection.js
│   │   └── Message.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── profile.js
│   │   ├── connection.js
│   │   ├── messages.js
│   │   ├── users.js
│   │   └── analytics.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   └── index.js
├── client/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── PrivateRoute.js
│   │   │   ├── AlumniSearch.js
│   │   │   ├── AlumniCard.js
│   │   │   ├── ConnectionRequestList.js
│   │   │   ├── ProfileEditor.js
│   │   │   ├── IncomingRequestsList.js
│   │   │   ├── AnalyticsOverview.js
│   │   │   └── UserManagementTable.js
│   │   ├── pages/
│   │   │   ├── Homepage.js
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   ├── StudentDashboard.js
│   │   │   ├── AlumniDashboard.js
│   │   │   └── AdminDashboard.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── services/
│   │   │   └── authService.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## API Endpoints Reference

### Authentication
- POST /api/auth/register - Register new user
- POST /api/auth/login - User login

### Profiles
- GET /api/profiles - Get all profiles (with filters)
- GET /api/profiles/:id - Get single profile
- POST /api/profiles - Create profile (Alumni only)
- PUT /api/profiles/:id - Update profile (Alumni only)

### Connections
- POST /api/connections - Create connection request (Student only)
- GET /api/connections - Get connections (role-based)
- PUT /api/connections/:id/accept - Accept request (Alumni only)
- PUT /api/connections/:id/reject - Reject request (Alumni only)

### Messages
- POST /api/messages - Send message
- GET /api/messages/:userId - Get conversation

### Admin
- GET /api/users - Get all users (Admin only)
- GET /api/users/:id - Get user by ID (Admin only)
- PUT /api/users/:id/status - Update user status (Admin only)
- DELETE /api/users/:id - Delete user (Admin only)
- GET /api/analytics - Get platform analytics (Admin only)

## Development Tips

### Hot Reload
Both frontend and backend support hot reload:
- Backend: nodemon watches for changes
- Frontend: React hot reload is enabled

### Debugging
Add console.log statements or use:
```javascript
// Backend
console.log('Debug:', variable);

// Frontend
console.log('Debug:', variable);
```

### Database Inspection
Use MongoDB Compass or Atlas UI to inspect your database collections.

## Production Deployment

### Environment Variables
Set these in your production environment:
- MONGODB_URI (production database)
- JWT_SECRET (strong secret key)
- NODE_ENV=production
- PORT (if different from 5000)

### Build Frontend
```bash
cd client
npm run build
```

### Serve Static Files
Update server/index.js to serve the built React app:
```javascript
if (process.env.NODE_ENV === 'production') {
  app.use(express.static('client/build'));
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html'));
  });
}
```

## Support

For issues or questions:
1. Check this guide first
2. Review the README.md
3. Check the spec files in .kiro/specs/alumni-management-platform/

## Next Steps

After setup:
1. Create test accounts for all three roles
2. Test the complete workflow: Student → Alumni → Admin
3. Customize the branding and colors in Tailwind config
4. Add your institution's logo and information
5. Configure email notifications (future enhancement)
