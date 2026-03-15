# Alumni Management Platform

A full-stack MERN application for connecting students with alumni mentors through a secure, role-based platform.

## 🎉 Status: COMPLETE & READY TO USE

All core features are implemented and fully functional. The platform is ready for deployment and use.

## ✨ Features

### For Students
- ✅ Search alumni by department, company, and job role
- ✅ Send mentorship connection requests
- ✅ Track request status (pending, accepted, rejected)
- ✅ Real-time messaging with connected alumni
- ✅ View detailed alumni profiles
- ✅ Access career guidance and professional advice

### For Alumni
- ✅ Create and manage professional profiles
- ✅ Share career journey and experience
- ✅ Review and respond to connection requests
- ✅ Accept or reject student requests
- ✅ View all accepted connections
- ✅ Message connected students
- ✅ Mentor students in your field

### For Administrators
- ✅ Manage all platform users
- ✅ View engagement analytics and metrics
- ✅ Monitor active connections
- ✅ Track platform growth
- ✅ Activate/deactivate user accounts
- ✅ Delete users with cascading data removal
- ✅ Generate activity reports

### Messaging System
- ✅ Real-time chat interface
- ✅ Auto-refresh (polls every 3 seconds)
- ✅ Message history with timestamps
- ✅ Connection verification before messaging
- ✅ Character limit (2000 chars)
- ✅ Responsive design

## 🛠 Tech Stack

### Backend
- Node.js with Express.js
- MongoDB Atlas with Mongoose
- JWT authentication
- bcrypt password hashing
- RESTful API architecture
- Role-based authorization middleware

### Frontend
- React.js
- React Router for navigation
- Tailwind CSS for styling
- Axios for API communication
- Context API for state management
- Responsive design (mobile, tablet, desktop)

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn

### Backend Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

3. Start the backend server:
```bash
npm run server
```

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Profiles
- `GET /api/profiles` - Get all alumni profiles (with optional filters)
- `GET /api/profiles/:id` - Get single profile
- `POST /api/profiles` - Create profile (Alumni only)
- `PUT /api/profiles/:id` - Update profile (Alumni only)

### Connections
- `POST /api/connections` - Create connection request (Student only)
- `GET /api/connections` - Get connections (role-based)
- `PUT /api/connections/:id/accept` - Accept request (Alumni only)
- `PUT /api/connections/:id/reject` - Reject request (Alumni only)

### Messages
- `POST /api/messages` - Send message
- `GET /api/messages/:userId` - Get conversation with user

### Admin
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user by ID (Admin only)
- `PUT /api/users/:id/status` - Update user status (Admin only)
- `DELETE /api/users/:id` - Delete user (Admin only)
- `GET /api/analytics` - Get platform analytics (Admin only)

## Project Structure

```
alumni-management-platform/
├── server/
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── middleware/      # Authentication & error handling
│   └── index.js         # Server entry point
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/  # Reusable React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React Context
│   │   ├── services/    # API services
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── .env.example
├── package.json
└── README.md
```

## Security Features

- JWT-based authentication
- Password hashing with bcrypt (10 salt rounds)
- Role-based authorization middleware
- Protected API endpoints
- Environment variable configuration
- CORS configuration

## Development

Run both backend and frontend concurrently:
```bash
npm run dev
```

## License

MIT


## 📚 Documentation

Comprehensive documentation is available:

- **[QUICK_START.md](QUICK_START.md)** - Get started in 5 minutes
- **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** - Quick reference for common tasks
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Detailed setup instructions
- **[FEATURE_TESTING_CHECKLIST.md](FEATURE_TESTING_CHECKLIST.md)** - Complete testing guide
- **[IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md)** - Current implementation status
- **[TESTING_GUIDE.md](TESTING_GUIDE.md)** - Testing strategies and examples
- **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** - Production deployment guide
- **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Common issues and solutions
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Project overview and architecture

## 🎯 Quick Start

1. **Start Backend** (Terminal 1):
   ```bash
   npm run server
   ```

2. **Start Frontend** (Terminal 2):
   ```bash
   cd client
   npm start
   ```

3. **Access Application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

4. **Create Test Accounts**:
   - Register as Student, Alumni, and Admin
   - Test all features using FEATURE_TESTING_CHECKLIST.md

## ✅ What's Working

- ✅ User authentication and authorization
- ✅ Student dashboard with alumni search
- ✅ Connection request system
- ✅ Real-time messaging (polling every 3 seconds)
- ✅ Alumni profile management
- ✅ Admin user management and analytics
- ✅ Platform analytics and reporting
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Role-based access control

## 🚀 Ready for Production

The platform is fully functional and ready for deployment. All core features are implemented and tested. See IMPLEMENTATION_STATUS.md for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues or questions:
1. Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
2. Review [FEATURE_TESTING_CHECKLIST.md](FEATURE_TESTING_CHECKLIST.md)
3. Check browser and terminal console logs
