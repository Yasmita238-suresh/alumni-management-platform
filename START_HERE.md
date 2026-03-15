# 🚀 Quick Start Guide - Alumni Management Platform

## Start the Application in 3 Steps

### Step 1: Ensure MongoDB is Running
```bash
# MongoDB should be running on localhost:27017
# If not already running, start it with:
mongod
```

### Step 2: Start Backend Server
Open **Terminal 1** and run:
```bash
npm run server
```

You should see:
```
Server running on port 5000
MongoDB connected
```

### Step 3: Start Frontend
Open **Terminal 2** and run:
```bash
cd client
npm start
```

The browser will automatically open to: http://localhost:3000

---

## 🎯 First Time Setup

If this is your first time running the app, create test users:

```bash
# In a third terminal, from project root:
node create-test-users.js
```

This creates three test accounts:
- **Student**: kiro@gmail.com / kiro@123
- **Alumni**: alumni@test.com / password123
- **Admin**: admin@test.com / admin123

---

## 🌐 Access the Application

1. **Homepage**: http://localhost:3000
   - Click role-based login buttons (Student/Alumni/Admin)
   - Or click "Register" to create a new account

2. **Login with Test Credentials**:
   - Student: `kiro@gmail.com` / `kiro@123`
   - Alumni: `alumni@test.com` / `password123`
   - Admin: `admin@test.com` / `admin123`

3. **Explore Features**:
   - Students: Search alumni, send connection requests, browse jobs
   - Alumni: Edit profile, manage connections, post jobs
   - Admin: Manage users, view analytics

---

## ✅ Verify Everything is Working

### Backend Health Check
Visit: http://localhost:5000/health

Should return:
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

### Frontend Check
- Homepage loads with pastel colors
- Navbar shows role-based login buttons
- No console errors in browser DevTools

---

## 🎨 What You'll See

### Design Features
- **Pastel rainbow color palette** (Sky Blue, Mint Green, Pink, Lavender, Cream, Peach)
- **Professional SVG icons** (no emojis)
- **Gradient backgrounds** on navbar and hero sections
- **Smooth animations** and hover effects
- **Mobile responsive** design

### Key Features
- **Role-based dashboards** for Students, Alumni, and Admins
- **Connection system** for student-alumni networking
- **Real-time messaging** between connected users
- **Job portal** with resume uploads
- **Notification system** with auto-refresh
- **Search and filter** functionality

---

## 🛑 Troubleshooting

### Backend won't start
```bash
# Check if MongoDB is running
mongod

# Reinstall dependencies
npm install

# Check .env file exists
cat .env
```

### Frontend shows proxy errors
```bash
# Make sure backend is running first (Terminal 1)
# Then start frontend (Terminal 2)
cd client
npm start
```

### Can't login with test credentials
```bash
# Create test users again
node create-test-users.js
```

### MongoDB connection error
```bash
# Test MongoDB connection
node test-connection.js

# If fails, check MongoDB is running on port 27017
```

---

## 📱 Test the Features

### As a Student
1. Login with: `kiro@gmail.com` / `kiro@123`
2. Go to "Search Alumni" tab
3. Send a connection request
4. Check "Jobs & Internships" tab
5. Apply for a job with PDF resume

### As an Alumni
1. Login with: `alumni@test.com` / `password123`
2. Edit your profile in "My Profile" tab
3. Check "Connection Requests" tab
4. Accept a student's request
5. Post a job in "Job Portal" tab
6. Send a message to connected student

### As an Admin
1. Login with: `admin@test.com` / `admin123`
2. View all users in "User Management"
3. Check platform analytics
4. Monitor user activity

---

## 🎉 You're All Set!

The Alumni Management Platform is now running with:
- ✅ Professional pastel design
- ✅ All emojis removed (replaced with SVG icons)
- ✅ Job portal with resume uploads
- ✅ Real-time notifications
- ✅ Messaging system
- ✅ Role-based access control

Enjoy exploring the platform! 🚀

---

## 📚 More Documentation

- `CURRENT_STATUS.md` - Complete project status
- `README.md` - Project overview
- `TROUBLESHOOTING.md` - Common issues and solutions
- `TESTING_GUIDE.md` - Feature testing checklist
- `JOB_PORTAL_SETUP.md` - Job portal documentation

---

**Need Help?**
1. Check if both terminals are running
2. Verify MongoDB is connected
3. Review browser console for errors
4. Check `TROUBLESHOOTING.md` for solutions
