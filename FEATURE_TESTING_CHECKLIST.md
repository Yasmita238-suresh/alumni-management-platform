# Feature Testing Checklist

Use this checklist to verify all features are working correctly.

## Prerequisites
- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:3000
- [ ] MongoDB Atlas connection working
- [ ] No console errors in browser or terminal

## 1. Homepage & Navigation
- [ ] Visit http://localhost:3000
- [ ] Homepage displays with hero section
- [ ] "Get Started" and "Login" buttons visible
- [ ] Feature cards show for Students, Alumni, and Admins
- [ ] Navbar displays at top

## 2. User Registration
- [ ] Click "Get Started" or "Register"
- [ ] Fill in registration form:
  - Username: testuser1
  - Email: testuser1@test.com
  - Password: password123
  - Role: Student
- [ ] Submit form
- [ ] Should redirect to Student Dashboard
- [ ] Navbar shows username and logout button

## 3. User Login
- [ ] Logout from current session
- [ ] Click "Login"
- [ ] Enter credentials:
  - Email: testuser1@test.com
  - Password: password123
- [ ] Submit form
- [ ] Should redirect to Student Dashboard

## 4. Student Features

### 4.1 Search Alumni
- [ ] Login as Student
- [ ] Go to "Search Alumni" tab
- [ ] Search without filters shows all alumni
- [ ] Apply filters (department, company, job role)
- [ ] Results update based on filters
- [ ] Click "View Profile" on an alumni card
- [ ] Profile modal/page shows full details

### 4.2 Send Connection Request
- [ ] From alumni profile, click "Send Connection Request"
- [ ] Button should disable after sending
- [ ] Success message appears
- [ ] Go to "My Connections" tab
- [ ] New request appears with "pending" status

### 4.3 View Connection Status
- [ ] "My Connections" tab shows all sent requests
- [ ] Status badges are color-coded:
  - Yellow for pending
  - Green for accepted
  - Red for rejected
- [ ] Date sent is displayed

### 4.4 Message Alumni (After Acceptance)
- [ ] Wait for alumni to accept request (or test with accepted connection)
- [ ] "Message" button appears for accepted connections
- [ ] Click "Message" button
- [ ] Redirects to messaging page

## 5. Alumni Features

### 5.1 Create Profile
- [ ] Register new user with Alumni role:
  - Username: alumni1
  - Email: alumni1@test.com
  - Password: password123
  - Role: Alumni
- [ ] Go to "My Profile" tab
- [ ] Fill in profile form:
  - Job Title: Software Engineer
  - Company: Tech Corp
  - Department: Computer Science
  - Experience: 5 years
  - Career Journey: (write a brief story)
- [ ] Click "Save Profile"
- [ ] Success message appears

### 5.2 Review Connection Requests
- [ ] Go to "Connection Requests" tab
- [ ] Pending requests from students appear
- [ ] Each request shows:
  - Student name
  - Date sent
  - Optional message
- [ ] "Accept" and "Reject" buttons visible

### 5.3 Accept Connection Request
- [ ] Click "Accept" on a pending request
- [ ] Success message appears
- [ ] Request disappears from pending list
- [ ] Go to "Messages" tab
- [ ] Accepted connection appears in list

### 5.4 Message Students
- [ ] Go to "Messages" tab
- [ ] List shows all accepted connections
- [ ] Click "Message" button
- [ ] Redirects to messaging page

## 6. Messaging System

### 6.1 Send Messages
- [ ] Open messaging page with a connected user
- [ ] Type a message in input field
- [ ] Character counter shows (X/2000)
- [ ] Click "Send" button
- [ ] Message appears in chat
- [ ] Message shows on right side (sent)
- [ ] Timestamp displays

### 6.2 Receive Messages
- [ ] Have the other user send a message
- [ ] Wait up to 3 seconds (auto-refresh)
- [ ] New message appears automatically
- [ ] Message shows on left side (received)
- [ ] Sender name and timestamp display

### 6.3 Message History
- [ ] All previous messages display in chronological order
- [ ] Sent messages are blue (right side)
- [ ] Received messages are gray (left side)
- [ ] Timestamps show time or date

### 6.4 Connection Verification
- [ ] Try to message a user without accepted connection
- [ ] Should show error message
- [ ] Cannot send messages without connection

## 7. Admin Features

### 7.1 User Management
- [ ] Register new user with Admin role:
  - Username: admin1
  - Email: admin1@test.com
  - Password: password123
  - Role: Admin
- [ ] Admin Dashboard displays
- [ ] User management table shows all users
- [ ] Table columns: username, email, role, status, date, actions

### 7.2 View User Details
- [ ] Click "View" on any user
- [ ] User details display
- [ ] Profile information shown (if alumni)

### 7.3 Activate/Deactivate Users
- [ ] Click "Deactivate" on an active user
- [ ] Status changes to inactive
- [ ] User cannot login when inactive
- [ ] Click "Activate" to restore access

### 7.4 Delete Users
- [ ] Click "Delete" on a user
- [ ] Confirmation modal appears
- [ ] Confirm deletion
- [ ] User removed from list
- [ ] Associated data deleted (profile, connections, messages)

### 7.5 Analytics Dashboard
- [ ] View analytics section
- [ ] Metric cards display:
  - Total Users
  - Students count
  - Alumni count
  - Admins count
  - Active Connections
  - Total Messages
  - Connection Requests
- [ ] User growth data shows (if available)
- [ ] Connection trends data shows (if available)

## 8. Security & Authorization

### 8.1 Role-Based Access
- [ ] Student cannot access Alumni profile editor
- [ ] Student cannot access Admin dashboard
- [ ] Alumni cannot access Admin dashboard
- [ ] Admin can access all features

### 8.2 Protected Routes
- [ ] Logout and try to access dashboard directly
- [ ] Should redirect to login page
- [ ] Login required for all protected routes

### 8.3 Token Expiration
- [ ] Wait 24 hours (or modify JWT expiration for testing)
- [ ] Token should expire
- [ ] User redirected to login

## 9. Responsive Design

### 9.1 Mobile View (< 768px)
- [ ] Resize browser to mobile width
- [ ] Navbar collapses to hamburger menu
- [ ] Cards stack vertically
- [ ] Forms are full width
- [ ] Buttons are touch-friendly
- [ ] Messaging interface adapts

### 9.2 Tablet View (768px - 1024px)
- [ ] Resize browser to tablet width
- [ ] Layout adjusts appropriately
- [ ] Grid columns reduce
- [ ] All features accessible

### 9.3 Desktop View (> 1024px)
- [ ] Full desktop layout displays
- [ ] Multi-column grids show
- [ ] Optimal spacing and sizing

## 10. Error Handling

### 10.1 Form Validation
- [ ] Try to register with invalid email
- [ ] Try to register with short password
- [ ] Try to login with wrong credentials
- [ ] Error messages display clearly

### 10.2 API Errors
- [ ] Stop backend server
- [ ] Try to perform any action
- [ ] Error messages display
- [ ] No app crashes

### 10.3 Network Issues
- [ ] Simulate slow network
- [ ] Loading states display
- [ ] Actions complete when network recovers

## 11. Edge Cases

### 11.1 Empty States
- [ ] New student with no connections
- [ ] Alumni with no pending requests
- [ ] No messages in conversation
- [ ] Empty search results
- [ ] All show appropriate messages

### 11.2 Duplicate Actions
- [ ] Try to send connection request twice
- [ ] Should show error or disable button
- [ ] Cannot create duplicate connections

### 11.3 Invalid Data
- [ ] Try to send empty message
- [ ] Try to send message > 2000 characters
- [ ] Validation prevents submission

## ✅ Testing Complete

If all items are checked, the platform is fully functional!

## 🐛 Found Issues?

Document any issues found:
1. Issue description
2. Steps to reproduce
3. Expected behavior
4. Actual behavior
5. Browser/device information

## 📝 Notes

- Test with multiple users simultaneously for best results
- Use different browsers to test compatibility
- Clear browser cache if experiencing issues
- Check browser console for any errors
- Check terminal for backend errors
