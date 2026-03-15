# Event Management System - Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Start the Application
Make sure both backend and frontend are running:

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

### Step 2: Create an Event (As Admin)

1. Login as Admin: `admin@test.com` / `admin123`
2. Go to Admin Dashboard
3. Click "Event Management" tab
4. Click "Create New Event"
5. Fill in the form:
   - **Title**: "Alumni Reunion 2026"
   - **Event Type**: Reunion
   - **Date**: Select a future date
   - **Time**: 18:00
   - **Duration**: 3 hours
   - **Location**: Main Campus Auditorium
   - **Mode**: Offline
   - **Registration Deadline**: One week before event
   - **Description**: Add event details
6. Click "Create Event"
7. ✅ All alumni will receive a notification!

### Step 3: Register for Event (As Alumni/Student)

1. Login as Alumni: `alumni@test.com` / `password123`
2. Go to Alumni Dashboard
3. Click "Events" tab
4. Browse available events
5. Click on an event to view details
6. Click "Register Now"
7. Fill in the registration form
8. Click "Submit Registration"
9. ✅ Check "My Registrations" tab to see your registered events!

---

## 📋 Quick Feature Overview

### Admin Can:
- ✅ Create events (Reunion, Webinar, Workshop, Conference, Networking)
- ✅ Set event details (date, time, location, mode)
- ✅ Limit attendees (optional)
- ✅ Set registration deadline
- ✅ View all registrations
- ✅ Export attendee list to CSV
- ✅ Track event attendance

### Alumni & Students Can:
- ✅ Browse upcoming events
- ✅ Filter by type and mode
- ✅ View event details
- ✅ Register with personal info
- ✅ Track registered events
- ✅ Cancel registrations
- ✅ Access meeting links (online events)
- ✅ Receive notifications

---

## 🎯 Test Scenarios

### Scenario 1: Create a Webinar
```
Admin creates:
- Title: "Career Growth Strategies"
- Type: Webinar
- Mode: Online
- Meeting Link: https://zoom.us/j/123456
- Max Attendees: 50
```

### Scenario 2: Alumni Registers
```
Alumni fills form:
- Phone: +1234567890
- Company: Tech Corp
- Designation: Senior Engineer
- Graduation Year: 2018
- Special Requirements: None
```

### Scenario 3: Track Attendees
```
Admin views registrations:
- See all registered users
- Export to CSV
- Mark as "Attended" after event
```

---

## 🔔 Notification Flow

1. **Admin creates event** → All alumni get notified
2. **User registers** → User + Admin get notified
3. **Admin updates event** → Registered users get notified
4. **User cancels** → User gets notified

---

## 📱 Dashboard Tabs

### Student Dashboard (5 tabs)
1. Search Alumni
2. My Connections
3. Jobs & Internships
4. **Events** ← NEW
5. **My Registrations** ← NEW

### Alumni Dashboard (6 tabs)
1. My Profile
2. Connection Requests
3. Messages
4. Job Portal
5. **Events** ← NEW
6. **My Registrations** ← NEW

### Admin Dashboard (3 tabs)
1. Analytics
2. User Management
3. **Event Management** ← NEW

---

## 🎨 Event Types Available

- **Reunion** - Alumni gatherings
- **Webinar** - Online seminars
- **Workshop** - Skill development sessions
- **Conference** - Large-scale events
- **Networking** - Professional networking
- **Other** - Custom events

---

## 🌐 Event Modes

- **Online** - Virtual events with meeting links
- **Offline** - Physical venue events
- **Hybrid** - Both online and offline

---

## ✅ Validation Rules

### Cannot Register If:
- ❌ Registration deadline passed
- ❌ Event is full (max attendees reached)
- ❌ Already registered
- ❌ Event date has passed

### Cannot Cancel If:
- ❌ Event date has passed

---

## 📊 Admin Features

### View Registrations Table
Shows:
- Name, Email, Role
- Phone, Company, Designation
- Graduation Year
- Registration Status
- Registration Date

### Export to CSV
Downloads file: `{Event_Title}_registrations.csv`

Contains all attendee information for external use.

---

## 🎯 Quick Tips

1. **Set realistic deadlines** - Give users enough time to register
2. **Add meeting links** - For online/hybrid events
3. **Limit attendees** - For venue capacity management
4. **Update agenda** - Keep users informed
5. **Export early** - Download attendee list before event
6. **Mark attendance** - Update status after event

---

## 🔍 Finding Events

### Filter Options:
- **Event Type** - Reunion, Webinar, Workshop, etc.
- **Mode** - Online, Offline, Hybrid
- **Upcoming** - Show only future events

### Event Card Shows:
- Title and type
- Date, time, location
- Registration status
- Available spots (if limited)
- Registration deadline

---

## 📞 Common Questions

**Q: Can students register for events?**
A: Yes! Both students and alumni can register.

**Q: How do I get the meeting link?**
A: It's shown on the event details page and in "My Registrations".

**Q: Can I cancel my registration?**
A: Yes, before the event date.

**Q: Who gets notified when I create an event?**
A: All alumni users receive a notification.

**Q: Can I edit an event after creating it?**
A: Yes, admins can update event details. Registered users will be notified.

**Q: What happens if event is full?**
A: Registration button is disabled and shows "Event Full".

---

## 🎉 Success Indicators

You'll know it's working when:
- ✅ Alumni see notification bell light up after event creation
- ✅ Event appears in "Events" tab for all users
- ✅ Registration form submits successfully
- ✅ Event shows in "My Registrations" tab
- ✅ Admin can see registration count
- ✅ CSV export downloads successfully

---

## 🚨 Troubleshooting

### Event not showing?
- Check if event date is in the future
- Verify "Upcoming" filter setting
- Ensure event is marked as active

### Can't register?
- Check registration deadline
- Verify event isn't full
- Make sure you're not already registered

### Notifications not appearing?
- Click the bell icon in navbar
- Check if you're logged in as correct role
- Refresh the page

---

## 📚 Related Documentation

- `EVENT_MANAGEMENT_SYSTEM.md` - Complete technical documentation
- `CURRENT_STATUS.md` - Overall project status
- `START_HERE.md` - Application setup guide

---

## 🎊 You're All Set!

The Event Management System is ready to use. Create your first event and watch the notifications flow!

**Happy Event Planning! 🎉**
