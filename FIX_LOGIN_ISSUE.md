# 🔧 Quick Fix for Login Issues

## Problem: "Invalid Credentials" Error

Follow these 3 simple steps to fix login issues:

---

## Step 1: Recreate Test Users

```bash
npm run create-users
```

OR

```bash
node create-test-users.js
```

This will:
- Delete old users
- Create fresh users with correct passwords
- Verify passwords work

---

## Step 2: Test Login Works

```bash
npm run test-login
```

OR

```bash
node test-login.js
```

This will test if login credentials work correctly.

---

## Step 3: Login with Correct Credentials

Open http://localhost:3000 and login with:

### Student Account
```
Email: kiro@gmail.com
Password: kiro@123
```

### Alumni Account
```
Email: alumni1@test.com
Password: password123
```

### Admin Account
```
Email: admin1@test.com
Password: password123
```

---

## ✅ Logout is Already Working!

When you're logged in, you'll see a **Logout** button in the top-right corner of the navbar:

```
[Dashboard] [🔔] (username) [Logout]
```

Click it to logout and return to the login page.

---

## Helpful Commands

```bash
# Create/recreate test users
npm run create-users

# Check what users exist in database
npm run debug-users

# Test if login credentials work
npm run test-login

# Test MongoDB connection
npm run test-db

# Start backend server
npm run server

# Start frontend (in new terminal)
cd client
npm start
```

---

## Still Not Working?

1. Make sure MongoDB is running
2. Make sure backend server is running (Terminal 1)
3. Make sure frontend is running (Terminal 2)
4. Check backend terminal for error messages
5. Check browser console (F12) for errors

See `LOGIN_TROUBLESHOOTING.md` for detailed troubleshooting steps.

---

## Quick Start (Fresh Setup)

```bash
# Terminal 1 - Backend
npm run create-users    # Create test users
npm run server          # Start backend

# Terminal 2 - Frontend
cd client
npm start               # Start frontend

# Browser
# Go to http://localhost:3000
# Login with: kiro@gmail.com / kiro@123
```

---

**That's it! Your login should work now.** 🎉
