# Troubleshooting Guide

## Issue 1: MongoDB IP Not Whitelisted

### Symptoms
- Backend shows: "MongoNetworkError: connection refused"
- Error message: "IP address not whitelisted"

### Solution

1. **Go to MongoDB Atlas** (https://cloud.mongodb.com)
2. **Click your cluster name**
3. **Click "Network Access" in left sidebar**
4. **Click "ADD IP ADDRESS" button**
5. **Click "ALLOW ACCESS FROM ANYWHERE"**
6. **It will auto-fill: `0.0.0.0/0`**
7. **Click "Confirm"**
8. **WAIT 3-5 MINUTES** (this is important!)
9. **Restart your backend server**

### Verify It's Working
```bash
# Stop backend (Ctrl+C)
# Start again
npm run server

# You should see:
# Server running on port 5000
# MongoDB connected ✓
```

---

## Issue 2: Registration Not Working

### Check These Steps:

### Step 1: Verify Backend is Running
Open http://localhost:5000/health in browser
- Should show: `{"status":"OK","message":"Server is running"}`
- If not, backend is not running

### Step 2: Check Browser Console
1. Open browser (Chrome/Edge)
2. Press F12 to open Developer Tools
3. Go to "Console" tab
4. Try to register
5. Look for errors (red text)

### Step 3: Check Backend Terminal
When you try to register, you should see:
```
Registration attempt: { username: 'test', email: 'test@test.com', role: 'Student' }
Creating new user...
User saved successfully: 507f1f77bcf86cd799439011
Registration successful for: test@test.com
```

If you see errors, they will tell you what's wrong.

### Step 4: Common Registration Errors

**Error: "All fields are required"**
- Make sure all form fields are filled
- Check username, email, password, and role

**Error: "Password must be at least 6 characters"**
- Use a password with 6+ characters

**Error: "Email already registered"**
- This email is already in the database
- Try a different email
- Or delete the user from MongoDB Atlas

**Error: "Invalid role"**
- Role must be exactly: Student, Alumni, or Admin
- Check capitalization

**Error: "Server error during registration"**
- Check backend terminal for detailed error
- Usually a MongoDB connection issue

---

## Issue 3: Can't Connect to Backend

### Symptoms
- Frontend shows: "Proxy error: Could not proxy request"
- Registration/Login buttons don't work

### Solution

**Make sure BOTH servers are running:**

Terminal 1:
```bash
npm run server
# Should show: Server running on port 5000
```

Terminal 2:
```bash
cd client
npm start
# Should show: Compiled successfully!
```

---

## Issue 4: Port Already in Use

### Symptoms
- Error: "Port 5000 is already in use"

### Solution (Windows)
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual number)
taskkill /PID 12345 /F
```

### Solution (Mac/Linux)
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

---

## Issue 5: MongoDB Connection String Issues

### Check Your .env File

Open `.env` and verify:
```env
MONGODB_URI=mongodb+srv://user2000:test1234@alumni-connect-cluster.9zh1upd.mongodb.net/alumni_platform?retryWrites=true&w=majority&appName=alumni-connect-cluster
```

**Common Issues:**
- ❌ Password has special characters (use URL encoding)
- ❌ Missing database name (`/alumni_platform`)
- ❌ Wrong username or password
- ❌ Cluster name is wrong

### Test Connection
```bash
# In backend terminal, you should see:
MongoDB connected ✓

# If you see error, check:
# 1. Username and password are correct
# 2. IP is whitelisted (wait 5 minutes after adding)
# 3. Database user has read/write permissions
```

---

## Issue 6: Frontend Shows Blank Page

### Solution

1. **Check browser console (F12)**
   - Look for JavaScript errors

2. **Clear browser cache**
   - Ctrl+Shift+Delete
   - Clear cached images and files

3. **Restart frontend**
   ```bash
   # Stop frontend (Ctrl+C)
   cd client
   npm start
   ```

---

## Issue 7: Registration Works But Can't Login

### Check:
1. **Use the EXACT same email and password**
2. **Check backend terminal for login errors**
3. **Verify user exists in MongoDB Atlas:**
   - Go to MongoDB Atlas
   - Click "Browse Collections"
   - Find "users" collection
   - Check if your user is there

---

## Debug Checklist

When something doesn't work, check in this order:

1. ✅ Is backend running? (Terminal 1 shows "Server running")
2. ✅ Is MongoDB connected? (Terminal 1 shows "MongoDB connected")
3. ✅ Is frontend running? (Terminal 2 shows "Compiled successfully")
4. ✅ Is browser on http://localhost:3000?
5. ✅ Check browser console (F12) for errors
6. ✅ Check backend terminal for errors
7. ✅ Is IP whitelisted in MongoDB Atlas?
8. ✅ Wait 5 minutes after whitelisting IP

---

## Still Not Working?

### Get Detailed Logs

1. **Stop both servers**
2. **Start backend with logs:**
   ```bash
   npm run server
   ```
3. **Try to register**
4. **Copy ALL the output from backend terminal**
5. **Check what error message appears**

### Common Error Messages and Solutions

**"MongoServerError: bad auth"**
- Wrong username or password in .env
- Check MongoDB Atlas → Database Access → Database Users

**"ECONNREFUSED"**
- Backend is not running
- Start backend: `npm run server`

**"Network error"**
- Check internet connection
- Check if MongoDB Atlas is accessible

**"JWT must be provided"**
- Token not being sent
- Check if you're logged in
- Try logging out and back in

---

## Quick Reset

If everything is broken, try this:

```bash
# 1. Stop all servers (Ctrl+C in both terminals)

# 2. Delete node_modules
rm -rf node_modules client/node_modules

# 3. Reinstall
npm install
cd client && npm install && cd ..

# 4. Restart
npm run dev
```

---

## Contact Support

If none of these solutions work:
1. Check the error message in backend terminal
2. Check the error message in browser console (F12)
3. Take screenshots of both
4. Note what you were trying to do when it failed
