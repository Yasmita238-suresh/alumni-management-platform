# 🚀 Getting Started with Alumni Management Platform

Welcome! This guide will help you get the platform running in just a few minutes.

---

## ⚡ Quick Start (5 Minutes)

### Step 1: Start the Backend
Open your first terminal and run:
```bash
npm run server
```

You should see:
```
✓ MongoDB connected successfully
✓ Server running on port 5000
```

### Step 2: Start the Frontend
Open a second terminal and run:
```bash
cd client
npm start
```

Your browser will automatically open to http://localhost:3000

### Step 3: Create Your First Account
1. Click "Get Started" or "Register"
2. Fill in the form:
   - Username: `student1`
   - Email: `student1@test.com`
   - Password: `password123`
   - Role: **Student**
3. Click "Register"
4. You'll be redirected to the Student Dashboard

### Step 4: Create an Alumni Account
1. Logout (click your username → Logout)
2. Register again:
   - Username: `alumni1`
   - Email: `alumni1@test.com`
   - Password: `password123`
   - Role: **Alumni**
3. Click "Register"
4. You'll be redirected to the Alumni Dashboard

### Step 5: Create Alumni Profile
1. You're now on the Alumni Dashboard
2. Go to "My Profile" tab
3. Fill in your profile:
   - Job Title: `Software Engineer`
   - Company: `Tech Corp`
   - Department: `Computer Science`
   - Experience: `5 years of experience in web development`
   - Career Journey: `Started as a junior developer...`
4. Click "Save Profile"

### Step 6: Send Connection Request
1. Logout and login as Student (`student1@test.com`)
2. Go to "Search Alumni" tab
3. You'll see the alumni profile you just created
4. Click on the alumni card
5. Click "Send Connection Request"
6. Go to "My Connections" tab
7. You'll see your request with "pending" status

### Step 7: Accept Connection Request
1. Logout and login as Alumni (`alumni1@test.com`)
2. Go to "Connection Requests" tab
3. You'll see the pending request from the student
4. Click "Accept"
5. The request disappears from pending list

### Step 8: Send Messages
1. Go to "Messages" tab
2. You'll see the student in your connections list
3. Click "Message"
4. Type a message: `Hi! I'd be happy to help with your career questions.`
5. Click "Send"
6. Your message appears in the chat

### Step 9: Reply as Student
1. Logout and login as Student (`student1@test.com`)
2. Go to "My Connections" tab
3. Click "Message" next to the accepted connection
4. You'll see the alumni's message
5. Type a reply: `Thank you! I'm interested in web development.`
6. Click "Send"
7. Wait 3 seconds - messages auto-refresh!

### Step 10: Create Admin Account (Optional)
1. Logout and register as Admin:
   - Username: `admin1`
   - Email: `admin1@test.com`
   - Password: `password123`
   - Role: **Admin**
2. View all users and analytics

---

## 🎯 What You Just Did

✅ Started the full-stack application
✅ Created Student, Alumni, and Admin accounts
✅ Created an alumni profile
✅ Sent a connection request
✅ Accepted the connection
✅ Exchanged messages in real-time
✅ Experienced all core features

---

## 📱 User Interface Overview

### Student Dashboard
```
┌─────────────────────────────────────┐
│  Student Dashboard                  │
├─────────────────────────────────────┤
│  [Search Alumni] [My Connections]   │
├─────────────────────────────────────┤
│                                     │
│  Search Alumni Tab:                 │
│  - Filter by department/company     │
│  - View alumni profiles             │
│  - Send connection requests         │
│                                     │
│  My Connections Tab:                │
│  - View all sent requests           │
│  - See status (pending/accepted)    │
│  - Message accepted connections     │
│                                     │
└─────────────────────────────────────┘
```

### Alumni Dashboard
```
┌─────────────────────────────────────┐
│  Alumni Dashboard                   │
├─────────────────────────────────────┤
│  [My Profile] [Requests] [Messages] │
├─────────────────────────────────────┤
│                                     │
│  My Profile Tab:                    │
│  - Edit profile information         │
│  - Add career journey               │
│  - Save changes                     │
│                                     │
│  Connection Requests Tab:           │
│  - View pending requests            │
│  - Accept or reject                 │
│                                     │
│  Messages Tab:                      │
│  - View accepted connections        │
│  - Click to message students        │
│                                     │
└─────────────────────────────────────┘
```

### Admin Dashboard
```
┌─────────────────────────────────────┐
│  Admin Dashboard                    │
├─────────────────────────────────────┤
│                                     │
│  Analytics Overview:                │
│  - Total users count                │
│  - Active connections               │
│  - Total messages                   │
│  - User growth trends               │
│                                     │
│  User Management:                   │
│  - View all users                   │
│  - Activate/deactivate accounts     │
│  - Delete users                     │
│  - Search and filter                │
│                                     │
└─────────────────────────────────────┘
```

### Messaging Interface
```
┌─────────────────────────────────────┐
│  ← Back    Chat with Alumni Name    │
├─────────────────────────────────────┤
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Hi! I'd be happy to help... │   │
│  │                      10:30am│   │
│  └─────────────────────────────┘   │
│                                     │
│   ┌─────────────────────────────┐  │
│   │ Thank you! I'm interested...│  │
│   │ 10:31am                     │  │
│   └─────────────────────────────┘  │
│                                     │
├─────────────────────────────────────┤
│  [Type your message...    ] [Send]  │
│  0/2000 characters                  │
└─────────────────────────────────────┘
```

---

## 🎓 Understanding User Roles

### Student Role
**Purpose**: Seek mentorship and career guidance

**Can Do**:
- ✅ Search for alumni mentors
- ✅ Send connection requests
- ✅ Message accepted connections
- ✅ View alumni profiles

**Cannot Do**:
- ❌ Create alumni profiles
- ❌ Accept/reject requests
- ❌ Access admin features

### Alumni Role
**Purpose**: Mentor students and share experience

**Can Do**:
- ✅ Create professional profile
- ✅ Review connection requests
- ✅ Accept or reject requests
- ✅ Message connected students
- ✅ Share career journey

**Cannot Do**:
- ❌ Send connection requests
- ❌ Access admin features

### Admin Role
**Purpose**: Manage platform and monitor activity

**Can Do**:
- ✅ View all users
- ✅ Manage user accounts
- ✅ View analytics
- ✅ Monitor engagement
- ✅ Activate/deactivate users
- ✅ Delete users

**Cannot Do**:
- ❌ Send connection requests
- ❌ Message users directly

---

## 🔧 Troubleshooting

### Backend Won't Start
**Problem**: `Error: listen EADDRINUSE: address already in use :::5000`

**Solution**: Port 5000 is already in use. Either:
1. Stop the other process using port 5000
2. Or change the port in `.env` file

### Frontend Won't Start
**Problem**: `Error: EADDRINUSE: address already in use :::3000`

**Solution**: Port 3000 is already in use. Either:
1. Stop the other process
2. Or the frontend will prompt you to use a different port (press Y)

### Can't Login
**Problem**: "Invalid credentials" error

**Solution**:
1. Make sure you registered the account first
2. Check email and password are correct
3. Check backend is running
4. Check browser console for errors

### Messages Not Appearing
**Problem**: Sent message doesn't show up

**Solution**:
1. Ensure connection is accepted (not pending)
2. Wait 3 seconds for auto-refresh
3. Refresh the page manually
4. Check browser console for errors

### MongoDB Connection Error
**Problem**: "MongoDB connection failed"

**Solution**:
1. Check `.env` file has correct MongoDB URI
2. Verify MongoDB Atlas IP whitelist includes your IP
3. Wait 5 minutes after adding IP to whitelist
4. Check internet connection

---

## 📚 Next Steps

Now that you have the basics working:

1. **Test All Features**: Use `FEATURE_TESTING_CHECKLIST.md`
2. **Read Documentation**: Check `QUICK_REFERENCE.md` for API details
3. **Customize**: Modify colors, branding, features
4. **Deploy**: Follow `DEPLOYMENT_GUIDE.md` for production
5. **Get Feedback**: Share with users and iterate

---

## 🎉 You're All Set!

You now have a fully functional Alumni Management Platform running locally. 

### What You Can Do Now:
- ✅ Create multiple test accounts
- ✅ Test all features thoroughly
- ✅ Customize the platform
- ✅ Deploy to production
- ✅ Start connecting students with alumni!

### Need Help?
- Check `TROUBLESHOOTING.md` for common issues
- Review `QUICK_REFERENCE.md` for API details
- Read `FEATURE_TESTING_CHECKLIST.md` for testing guide

---

**Happy Connecting! 🎓🤝**
