# Login Troubleshooting Guide

## Issue: "Invalid Credentials" Error When Logging In

If you're getting "Invalid credentials" error even with correct email and password, follow these steps:

---

## Step 1: Check Backend Server is Running

Make sure your backend server is running:

```bash
# Terminal 1
npm run server
```

You should see:
```
Server running on port 5000
MongoDB connected
```

If you see MongoDB connection errors, check `TROUBLESHOOTING.md`.

---

## Step 2: Debug Users in Database

Run the debug script to see what users exist:

```bash
node debug-users.js
```

This will show:
- All users in the database
- Their email addresses
- Which passwords match
- Login credentials

---

## Step 3: Recreate Test Users

If users don't exist or passwords don't match, recreate them:

```bash
node create-test-users.js
```

This will:
- Delete old test users (if they exist)
- Create fresh users with correct passwords
- Verify passwords work
- Show login credentials

---

## Step 4: Test Login with Correct Credentials

After recreating users, try logging in with:

### Student Account
- Email: `kiro@gmail.com`
- Password: `kiro@123`

### Alumni Account
- Email: `alumni1@test.com`
- Password: `password123`

### Admin Account
- Email: `admin1@test.com`
- Password: `password123`

---

## Step 5: Check Backend Logs

When you try to login, check the backend terminal for logs:

```
Login attempt: { email: 'kiro@gmail.com' }
User found: { username: 'kiro', role: 'Student', isActive: true }
Comparing password...
Password match result: true
Login successful for: kiro@gmail.com
```

If you see `Password match result: false`, the password in the database doesn't match what you're entering.

---

## Step 6: Check Browser Console

Open browser DevTools (F12) and check the Console tab for errors:

```javascript
// Should see successful login response
{
  success: true,
  message: "Login successful",
  token: "...",
  user: { ... }
}
```

If you see a 401 error, the credentials are wrong.

---

## Common Issues and Solutions

### Issue 1: Users Created with Different Password

**Problem**: You created users manually or with a different script, and passwords don't match.

**Solution**: Run `node create-test-users.js` to recreate users with correct passwords.

---

### Issue 2: Email Case Sensitivity

**Problem**: Email stored as `Kiro@gmail.com` but trying to login with `kiro@gmail.com`.

**Solution**: The User model converts emails to lowercase, so this shouldn't be an issue. But check the database with `node debug-users.js`.

---

### Issue 3: Password Has Extra Spaces

**Problem**: Password has leading/trailing spaces.

**Solution**: Make sure you're typing the password exactly:
- Student: `kiro@123` (no spaces)
- Alumni/Admin: `password123` (no spaces)

---

### Issue 4: Wrong Database

**Problem**: Users created in different database than the one you're connecting to.

**Solution**: Check `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/alumni_platform
```

Make sure it's the same database where you created users.

---

### Issue 5: Backend Not Connected to MongoDB

**Problem**: Backend server running but not connected to MongoDB.

**Solution**: 
1. Make sure MongoDB is running: `mongod`
2. Check backend terminal for "MongoDB connected" message
3. Run `node test-connection.js` to verify connection

---

## Logout Functionality

The logout button is already implemented in the Navbar. When logged in, you'll see:

```
[Dashboard] [🔔] (username) [Logout]
```

Clicking "Logout" will:
1. Clear the JWT token from localStorage
2. Clear user data from localStorage
3. Redirect to login page
4. Remove authentication from all API requests

---

## Testing Logout

1. Login with any account
2. You should see the Navbar with "Logout" button
3. Click "Logout"
4. You should be redirected to login page
5. Try accessing dashboard - you should be redirected to login

---

## Quick Fix Commands

```bash
# 1. Stop both servers (Ctrl+C in both terminals)

# 2. Make sure MongoDB is running
mongod

# 3. Recreate test users
node create-test-users.js

# 4. Start backend
npm run server

# 5. Start frontend (in new terminal)
cd client
npm start

# 6. Try logging in with:
# Email: kiro@gmail.com
# Password: kiro@123
```

---

## Still Having Issues?

If you're still having login issues after following all steps:

1. **Check Backend Logs**: Look at Terminal 1 (backend) when you try to login
2. **Check Browser Console**: Press F12 and look for errors
3. **Run Debug Script**: `node debug-users.js` to see what's in the database
4. **Check Network Tab**: In DevTools, check if the login request is reaching the server

### Debug Checklist:

- [ ] Backend server is running on port 5000
- [ ] MongoDB is connected
- [ ] Frontend is running on port 3000
- [ ] Test users exist in database (run `node debug-users.js`)
- [ ] Using correct email and password
- [ ] No errors in browser console
- [ ] No errors in backend terminal
- [ ] `.env` file exists with correct MongoDB URI

---

## Expected Login Flow

1. **User enters credentials** on login page
2. **Frontend sends POST request** to `/api/auth/login`
3. **Backend finds user** by email in database
4. **Backend compares password** using bcrypt
5. **Backend generates JWT token** if password matches
6. **Frontend stores token** in localStorage
7. **Frontend redirects** to appropriate dashboard
8. **Navbar shows logout button** and username

---

## Verification Steps

After successful login, verify:

- [ ] Redirected to correct dashboard (student/alumni/admin)
- [ ] Navbar shows "Dashboard" link
- [ ] Navbar shows notification bell
- [ ] Navbar shows username in parentheses
- [ ] Navbar shows "Logout" button
- [ ] Can access dashboard features
- [ ] Can logout successfully

---

**Last Updated**: February 24, 2026
