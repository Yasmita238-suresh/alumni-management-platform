# Quick Reference Guide

## 🚀 Starting the Application

### Terminal 1 - Backend
```bash
npm run server
```
Backend runs on: http://localhost:5000

### Terminal 2 - Frontend
```bash
cd client
npm start
```
Frontend runs on: http://localhost:3000

## 👥 User Roles & Access

### Student
- Search and discover alumni
- Send connection requests
- Message accepted connections
- View alumni profiles

### Alumni
- Create professional profile
- Review connection requests
- Accept/reject requests
- Message connected students

### Admin
- Manage all users
- View platform analytics
- Activate/deactivate accounts
- Delete users

## 🔑 Test Accounts

Create these accounts for testing:

### Student Account
- Email: student@test.com
- Password: password123
- Role: Student

### Alumni Account
- Email: alumni@test.com
- Password: password123
- Role: Alumni

### Admin Account
- Email: admin@test.com
- Password: password123
- Role: Admin

## 📡 API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

### Profiles
- GET `/api/profiles` - Get all alumni profiles (with filters)
- GET `/api/profiles/:id` - Get single profile
- POST `/api/profiles` - Create profile (Alumni only)
- PUT `/api/profiles/:id` - Update profile (Alumni only)

### Connections
- POST `/api/connections` - Send connection request (Student only)
- GET `/api/connections` - Get connections (role-based)
- GET `/api/connections?status=pending` - Get pending connections
- GET `/api/connections?status=accepted` - Get accepted connections
- PUT `/api/connections/:id/accept` - Accept request (Alumni only)
- PUT `/api/connections/:id/reject` - Reject request (Alumni only)

### Messages
- POST `/api/messages` - Send message
- GET `/api/messages/:userId` - Get conversation with user

### Users (Admin only)
- GET `/api/users` - Get all users
- GET `/api/users/:id` - Get user by ID
- PUT `/api/users/:id/status` - Update user status
- DELETE `/api/users/:id` - Delete user

### Analytics (Admin only)
- GET `/api/analytics` - Get platform analytics

## 🎨 Frontend Routes

### Public Routes
- `/` - Homepage
- `/login` - Login page
- `/register` - Registration page

### Protected Routes
- `/student-dashboard` - Student dashboard (Student only)
- `/alumni-dashboard` - Alumni dashboard (Alumni only)
- `/admin-dashboard` - Admin dashboard (Admin only)
- `/messages/:userId` - Messaging page (Student & Alumni)

## 🔧 Environment Variables

### Backend (.env)
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
```

### Frontend (client/.env)
```
REACT_APP_API_URL=http://localhost:5000
```

## 📦 Key Dependencies

### Backend
- express - Web framework
- mongoose - MongoDB ODM
- bcryptjs - Password hashing
- jsonwebtoken - JWT authentication
- cors - Cross-origin requests
- dotenv - Environment variables

### Frontend
- react - UI library
- react-router-dom - Routing
- axios - HTTP client
- tailwindcss - CSS framework

## 🎯 Common Tasks

### Create New User
1. Go to `/register`
2. Fill in form with username, email, password, role
3. Submit
4. Redirects to role-specific dashboard

### Send Connection Request
1. Login as Student
2. Go to "Search Alumni" tab
3. Find alumni and click "View Profile"
4. Click "Send Connection Request"
5. Check "My Connections" tab for status

### Accept Connection Request
1. Login as Alumni
2. Go to "Connection Requests" tab
3. Click "Accept" on pending request
4. Go to "Messages" tab to see connection

### Send Message
1. Ensure connection is accepted
2. Click "Message" button
3. Type message in input field
4. Click "Send"
5. Message appears in chat

### View Analytics
1. Login as Admin
2. Admin dashboard shows analytics automatically
3. View user counts, connections, messages
4. See growth and trend data

## 🐛 Troubleshooting

### Backend won't start
- Check MongoDB connection string in `.env`
- Ensure MongoDB Atlas IP whitelist includes your IP
- Check if port 5000 is already in use

### Frontend won't start
- Run `npm install` in client folder
- Check if port 3000 is already in use
- Clear browser cache

### Can't login
- Check backend is running
- Verify credentials are correct
- Check browser console for errors

### Messages not appearing
- Ensure connection is accepted
- Wait 3 seconds for auto-refresh
- Check browser console for errors

### 403 Forbidden errors
- Check user role matches required role
- Verify JWT token is valid
- Re-login if token expired

## 📊 Database Collections

### users
- Stores user accounts
- Fields: username, email, password (hashed), role, isActive

### profiles
- Stores alumni profiles
- Fields: userId, jobTitle, company, department, experience, careerJourney

### connections
- Stores connection requests
- Fields: studentId, alumniId, status, message, createdAt

### messages
- Stores chat messages
- Fields: senderId, recipientId, content, timestamp, isRead

## 🎓 Best Practices

### Security
- Never commit `.env` file
- Use strong JWT secret
- Hash all passwords with bcrypt
- Validate all user inputs

### Development
- Keep backend and frontend in separate terminals
- Check console for errors regularly
- Test with multiple user roles
- Clear browser cache when testing

### Deployment
- Set environment variables on hosting platform
- Use production MongoDB cluster
- Enable HTTPS
- Set appropriate CORS origins

## 📞 Support

For issues or questions:
1. Check TROUBLESHOOTING.md
2. Review FEATURE_TESTING_CHECKLIST.md
3. Check browser and terminal console logs
4. Verify environment variables are set correctly

## 🎉 Success Indicators

✅ Backend starts without errors
✅ Frontend loads at localhost:3000
✅ Can register and login
✅ Dashboards load based on role
✅ Can send connection requests
✅ Can send messages
✅ Analytics display for admin

If all indicators are ✅, you're good to go!
