# Testing Guide - Alumni Management Platform

## Manual Testing Checklist

### 1. Authentication Flow

#### Registration
- [ ] Navigate to /register
- [ ] Register as Student with valid data
- [ ] Verify redirect to student-dashboard
- [ ] Logout
- [ ] Register as Alumni with valid data
- [ ] Verify redirect to alumni-dashboard
- [ ] Logout
- [ ] Register as Admin with valid data
- [ ] Verify redirect to admin-dashboard
- [ ] Try registering with existing email (should fail)
- [ ] Try registering with password < 6 chars (should fail)

#### Login
- [ ] Navigate to /login
- [ ] Login with valid credentials
- [ ] Verify redirect to correct dashboard based on role
- [ ] Try login with wrong password (should fail)
- [ ] Try login with non-existent email (should fail)
- [ ] Verify token is stored in localStorage

#### Logout
- [ ] Click logout button
- [ ] Verify redirect to login page
- [ ] Verify token is removed from localStorage
- [ ] Try accessing protected route (should redirect to login)

### 2. Student Dashboard

#### Alumni Search
- [ ] Navigate to student-dashboard
- [ ] View all alumni profiles (no filters)
- [ ] Filter by department
- [ ] Filter by company
- [ ] Filter by job role
- [ ] Combine multiple filters
- [ ] Clear filters
- [ ] Verify empty state when no results

#### View Alumni Profile
- [ ] Click "View Full Profile" on an alumni card
- [ ] Verify all profile fields are displayed
- [ ] Verify profile image (if available)

#### Send Connection Request
- [ ] Open an alumni profile
- [ ] Add optional message
- [ ] Click "Send Connection Request"
- [ ] Verify success message
- [ ] Verify button is disabled after sending
- [ ] Try sending duplicate request (should fail)

#### My Connections
- [ ] Navigate to "My Connections" tab
- [ ] Verify all sent requests are displayed
- [ ] Check status badges (pending/accepted/rejected)
- [ ] Verify "Message" button appears for accepted connections
- [ ] Click "Message" button (should navigate to messages)

### 3. Alumni Dashboard

#### Profile Management
- [ ] Navigate to alumni-dashboard
- [ ] Go to "My Profile" tab
- [ ] Fill in all required fields:
  - Job Title
  - Company
  - Department
  - Experience
  - Career Journey
- [ ] Add optional profile image URL
- [ ] Click "Create Profile"
- [ ] Verify success message
- [ ] Refresh page and verify data persists
- [ ] Update profile information
- [ ] Verify update success message
- [ ] Check for missing field indicators

#### Connection Requests
- [ ] Navigate to "Connection Requests" tab
- [ ] Verify pending requests are displayed
- [ ] View student information
- [ ] Read optional message from student
- [ ] Click "Accept" on a request
- [ ] Verify request is removed from list
- [ ] Verify success message
- [ ] Click "Reject" on another request
- [ ] Verify request is removed from list
- [ ] Check empty state when no pending requests

### 4. Admin Dashboard

#### Analytics Overview
- [ ] Navigate to admin-dashboard
- [ ] Go to "Analytics" tab
- [ ] Verify metric cards display:
  - Total Users
  - Students count
  - Alumni count
  - Admins count
  - Active Connections
  - Total Messages
  - Connection Requests
- [ ] Check User Growth chart (last 30 days)
- [ ] Check Connection Trends chart (last 30 days)
- [ ] Verify data accuracy

#### User Management
- [ ] Navigate to "User Management" tab
- [ ] Verify all users are displayed in table
- [ ] Search by username
- [ ] Search by email
- [ ] Filter by role (Student/Alumni/Admin)
- [ ] Clear filters
- [ ] Click "Deactivate" on a user
- [ ] Verify status changes to "Inactive"
- [ ] Try logging in as deactivated user (should fail)
- [ ] Click "Activate" to reactivate user
- [ ] Verify status changes to "Active"
- [ ] Click "Delete" on a user
- [ ] Confirm deletion in modal
- [ ] Verify user is removed from list
- [ ] Verify cascading deletion (profile, connections, messages)

### 5. Messaging System (Future Enhancement)

Note: Basic messaging routes are implemented but UI is not yet complete.

- [ ] Navigate to /messages/:userId
- [ ] Send a message to connected user
- [ ] Verify message appears in conversation
- [ ] Verify chronological ordering
- [ ] Check message persistence after refresh

### 6. Authorization & Security

#### Role-Based Access
- [ ] Login as Student
- [ ] Try accessing /alumni-dashboard (should redirect)
- [ ] Try accessing /admin-dashboard (should redirect)
- [ ] Login as Alumni
- [ ] Try accessing /student-dashboard (should redirect)
- [ ] Try accessing /admin-dashboard (should redirect)
- [ ] Login as Admin
- [ ] Verify access to all dashboards

#### API Authorization
Using Postman or Thunder Client:

- [ ] Try accessing /api/profiles without token (should fail)
- [ ] Try accessing /api/users as Student (should return 403)
- [ ] Try accessing /api/users as Alumni (should return 403)
- [ ] Try accessing /api/users as Admin (should succeed)
- [ ] Try creating profile as Student (should return 403)
- [ ] Try creating profile as Alumni (should succeed)
- [ ] Try sending connection as Alumni (should return 403)
- [ ] Try sending connection as Student (should succeed)

### 7. Responsive Design

#### Mobile (< 768px)
- [ ] Open app on mobile device or use browser dev tools
- [ ] Verify hamburger menu appears in navbar
- [ ] Click hamburger menu
- [ ] Verify menu items are displayed
- [ ] Navigate through all pages
- [ ] Verify forms are usable
- [ ] Verify tables scroll horizontally
- [ ] Check touch targets are adequate size

#### Tablet (768px - 1024px)
- [ ] Resize browser to tablet size
- [ ] Verify layout adjusts appropriately
- [ ] Check grid layouts (2 columns instead of 3)
- [ ] Verify navigation is accessible

#### Desktop (> 1024px)
- [ ] Verify full layout is displayed
- [ ] Check 3-column grids
- [ ] Verify optimal spacing

### 8. Error Handling

#### Network Errors
- [ ] Stop backend server
- [ ] Try any API operation
- [ ] Verify error message is displayed
- [ ] Restart server
- [ ] Verify operations work again

#### Validation Errors
- [ ] Try submitting empty forms
- [ ] Verify validation messages
- [ ] Try invalid email format
- [ ] Try short password
- [ ] Verify field-specific errors

#### 404 Errors
- [ ] Navigate to /nonexistent-route
- [ ] Verify appropriate handling

### 9. Data Persistence

- [ ] Create data (user, profile, connection)
- [ ] Refresh browser
- [ ] Verify data persists
- [ ] Logout and login
- [ ] Verify data is still present
- [ ] Restart server
- [ ] Verify data persists in MongoDB

### 10. Performance

- [ ] Check page load times
- [ ] Verify no console errors
- [ ] Check network tab for API response times
- [ ] Verify images load properly
- [ ] Check for memory leaks (long session)

## API Testing with Postman/Thunder Client

### Setup
1. Create a new collection "Alumni Platform"
2. Add environment variables:
   - `baseUrl`: http://localhost:5000
   - `token`: (will be set after login)

### Test Sequence

#### 1. Register User
```
POST {{baseUrl}}/api/auth/register
Body:
{
  "username": "test_user",
  "email": "test@example.com",
  "password": "password123",
  "role": "Student"
}
```
Expected: 201, returns token and user object

#### 2. Login
```
POST {{baseUrl}}/api/auth/login
Body:
{
  "email": "test@example.com",
  "password": "password123"
}
```
Expected: 200, returns token and user object
Action: Save token to environment variable

#### 3. Get Profiles
```
GET {{baseUrl}}/api/profiles
Headers:
Authorization: Bearer {{token}}
```
Expected: 200, returns array of profiles

#### 4. Create Profile (as Alumni)
```
POST {{baseUrl}}/api/profiles
Headers:
Authorization: Bearer {{token}}
Body:
{
  "jobTitle": "Software Engineer",
  "company": "Tech Corp",
  "department": "Computer Science",
  "experience": "5 years in web development",
  "careerJourney": "Started as intern, grew to senior engineer"
}
```
Expected: 201, returns created profile

#### 5. Create Connection (as Student)
```
POST {{baseUrl}}/api/connections
Headers:
Authorization: Bearer {{token}}
Body:
{
  "alumniId": "alumni_user_id_here",
  "message": "Would love to connect!"
}
```
Expected: 201, returns connection object

#### 6. Get Analytics (as Admin)
```
GET {{baseUrl}}/api/analytics
Headers:
Authorization: Bearer {{token}}
```
Expected: 200, returns analytics object

## Automated Testing (Future)

The project includes test dependencies (jest, supertest, fast-check) for future automated testing:

```bash
npm test
```

Test files should be created in:
- `server/__tests__/` for backend tests
- `client/src/__tests__/` for frontend tests

## Bug Reporting

When reporting bugs, include:
1. Steps to reproduce
2. Expected behavior
3. Actual behavior
4. Browser/environment details
5. Console errors (if any)
6. Network errors (if any)

## Test Data Cleanup

To reset test data:
1. Access MongoDB Atlas
2. Delete all documents in collections
3. Or drop the entire database and restart

## Success Criteria

All tests should pass with:
- ✅ No console errors
- ✅ Proper error messages displayed
- ✅ Data persists correctly
- ✅ Authorization works as expected
- ✅ Responsive design works on all devices
- ✅ All user workflows complete successfully
