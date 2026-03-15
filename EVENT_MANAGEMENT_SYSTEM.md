# Event Management System Documentation

## Overview
The Event Management System allows administrators to create and manage events (reunions, webinars, workshops, etc.), while alumni and students can browse, register, and track their event participation.

---

## Features

### For Admins
✅ Create new events with detailed information
✅ Manage all events (view, edit, delete)
✅ Track event registrations
✅ View attendee details
✅ Export registration data to CSV
✅ Send automatic notifications to all alumni when events are created

### For Alumni & Students
✅ Browse upcoming events
✅ Filter events by type, mode, and date
✅ View detailed event information
✅ Register for events with a form
✅ Receive notifications about new events
✅ Track their registered events
✅ Cancel registrations before event date
✅ Access meeting links for online events

---

## Database Models

### Event Model
```javascript
{
  title: String (required),
  description: String (required),
  eventType: Enum ['Reunion', 'Webinar', 'Workshop', 'Conference', 'Networking', 'Other'],
  date: Date (required),
  time: String (required),
  duration: String (required),
  location: String (required),
  mode: Enum ['Online', 'Offline', 'Hybrid'],
  meetingLink: String (optional),
  maxAttendees: Number (optional),
  registrationDeadline: Date (required),
  imageUrl: String (optional),
  agenda: String (optional),
  speakers: Array of {
    name: String,
    designation: String,
    topic: String
  },
  isActive: Boolean (default: true),
  createdBy: ObjectId (User),
  createdByName: String,
  timestamps: true
}
```

### EventRegistration Model
```javascript
{
  event: ObjectId (Event, required),
  user: ObjectId (User, required),
  userName: String (required),
  userEmail: String (required),
  userRole: String (required),
  phone: String (optional),
  company: String (optional),
  designation: String (optional),
  graduationYear: String (optional),
  specialRequirements: String (optional),
  status: Enum ['Registered', 'Attended', 'Cancelled'],
  registeredAt: Date (default: now),
  timestamps: true
}
```

---

## API Endpoints

### Event Routes (`/api/events`)

#### 1. Get All Events
```
GET /api/events
Auth: Required
Query Params:
  - eventType: Filter by event type
  - mode: Filter by mode (Online/Offline/Hybrid)
  - upcoming: true/false (filter upcoming events)
Response: { events: [...] }
```

#### 2. Get Single Event
```
GET /api/events/:id
Auth: Required
Response: { event: {...} }
```

#### 3. Create Event (Admin Only)
```
POST /api/events
Auth: Required (Admin)
Body: {
  title, description, eventType, date, time, duration,
  location, mode, meetingLink, maxAttendees,
  registrationDeadline, agenda, speakers
}
Response: { event: {...}, message: 'Event created successfully' }
Note: Sends notifications to all alumni users
```

#### 4. Update Event (Admin Only)
```
PUT /api/events/:id
Auth: Required (Admin)
Body: Event fields to update
Response: { event: {...}, message: 'Event updated successfully' }
Note: Notifies registered users about the update
```

#### 5. Delete Event (Admin Only)
```
DELETE /api/events/:id
Auth: Required (Admin)
Response: { message: 'Event deleted successfully' }
Note: Deletes all registrations for the event
```

#### 6. Get Admin's Events
```
GET /api/events/admin/my-events
Auth: Required (Admin)
Response: { events: [...] }
```

#### 7. Get Event Registrations (Admin Only)
```
GET /api/events/:id/registrations
Auth: Required (Admin)
Response: { registrations: [...] }
```

### Event Registration Routes (`/api/event-registrations`)

#### 1. Register for Event
```
POST /api/event-registrations
Auth: Required
Body: {
  eventId, phone, company, designation,
  graduationYear, specialRequirements
}
Response: { registration: {...}, message: 'Successfully registered' }
Validations:
  - Event must exist and be active
  - Registration deadline not passed
  - Not already registered
  - Event not full (if maxAttendees set)
```

#### 2. Get User's Registrations
```
GET /api/event-registrations/my-registrations
Auth: Required
Response: { registrations: [...] }
```

#### 3. Cancel Registration
```
DELETE /api/event-registrations/:id
Auth: Required
Response: { message: 'Registration cancelled successfully' }
Validation: Cannot cancel for past events
```

#### 4. Update Registration Status (Admin Only)
```
PUT /api/event-registrations/:id/status
Auth: Required (Admin)
Body: { status: 'Registered' | 'Attended' | 'Cancelled' }
Response: { registration: {...}, message: 'Status updated' }
```

---

## Frontend Components

### 1. EventList Component
**Location**: `client/src/components/EventList.js`

**Purpose**: Display list of all events with filters

**Features**:
- Filter by event type (Reunion, Webinar, Workshop, etc.)
- Filter by mode (Online, Offline, Hybrid)
- Filter upcoming vs all events
- Show registration status
- Display event details (date, time, location)
- Show available spots
- Click to view details

**Used In**: Student Dashboard, Alumni Dashboard

### 2. EventDetailsPage Component
**Location**: `client/src/pages/EventDetailsPage.js`

**Purpose**: Show detailed event information and registration form

**Features**:
- Complete event details
- Event agenda and speakers
- Meeting link (for online events)
- Registration form with fields:
  - Phone number
  - Company/Organization
  - Designation
  - Graduation year
  - Special requirements
- Registration validation
- Show if event is full or deadline passed
- Cancel registration option

**Route**: `/event/:eventId`

### 3. AdminEventManagement Component
**Location**: `client/src/components/AdminEventManagement.js`

**Purpose**: Admin interface for creating and managing events

**Features**:
- Create new event form with all fields
- View all created events
- View registration count per event
- View detailed registrations list
- Export registrations to CSV
- Delete events
- Navigate to event details

**Used In**: Admin Dashboard

### 4. MyEventRegistrations Component
**Location**: `client/src/components/MyEventRegistrations.js`

**Purpose**: Show user's registered events

**Features**:
- List all registered events
- Show registration status
- Display event details
- Meeting links for online events
- Cancel registration option
- Navigate to event details

**Used In**: Student Dashboard, Alumni Dashboard

---

## Dashboard Integration

### Student Dashboard
**New Tabs Added**:
1. **Events** - Browse all upcoming events
2. **My Registrations** - View registered events

**Total Tabs**: 5
- Search Alumni
- My Connections
- Jobs & Internships
- Events (NEW)
- My Registrations (NEW)

### Alumni Dashboard
**New Tabs Added**:
1. **Events** - Browse all upcoming events
2. **My Registrations** - View registered events

**Total Tabs**: 6
- My Profile
- Connection Requests
- Messages
- Job Portal
- Events (NEW)
- My Registrations (NEW)

### Admin Dashboard
**New Tab Added**:
1. **Event Management** - Create and manage events

**Total Tabs**: 3
- Analytics
- User Management
- Event Management (NEW)

---

## Notification System Integration

### Automatic Notifications Sent:

1. **When Admin Creates Event**
   - Sent to: All Alumni users
   - Title: "New Event Posted"
   - Message: "{Event Title} - {Event Type} on {Date}"

2. **When User Registers**
   - Sent to: User
   - Title: "Event Registration Successful"
   - Message: "You have successfully registered for {Event Title}"
   
   - Sent to: All Admins
   - Title: "New Event Registration"
   - Message: "{User Name} registered for {Event Title}"

3. **When Admin Updates Event**
   - Sent to: All registered users
   - Title: "Event Updated"
   - Message: "{Event Title} has been updated. Please check the latest details."

4. **When User Cancels Registration**
   - Sent to: User
   - Title: "Event Registration Cancelled"
   - Message: "Your registration for {Event Title} has been cancelled"

5. **When Admin Updates Registration Status**
   - Sent to: User
   - Title: "Event Registration Status Updated"
   - Message: "Your registration status for {Event Title} has been updated to {Status}"

---

## User Flow

### Admin Creating an Event

1. Admin logs in and goes to Admin Dashboard
2. Clicks on "Event Management" tab
3. Clicks "Create New Event" button
4. Fills in event details:
   - Title, Description
   - Event Type (Reunion, Webinar, etc.)
   - Date, Time, Duration
   - Location, Mode
   - Meeting Link (if online)
   - Max Attendees (optional)
   - Registration Deadline
   - Agenda, Speakers (optional)
5. Clicks "Create Event"
6. System sends notifications to all alumni
7. Event appears in event list

### Alumni/Student Registering for Event

1. User logs in and goes to their dashboard
2. Clicks on "Events" tab
3. Browses events and applies filters
4. Clicks on an event to view details
5. Reviews event information
6. Clicks "Register Now"
7. Fills in registration form:
   - Phone number
   - Company/Organization
   - Designation
   - Graduation Year
   - Special Requirements
8. Clicks "Submit Registration"
9. Receives confirmation notification
10. Event appears in "My Registrations" tab

### Admin Tracking Attendees

1. Admin goes to "Event Management" tab
2. Clicks "View Registrations" on an event
3. Sees table with all registrations:
   - Name, Email, Role
   - Phone, Company
   - Registration Status
   - Registration Date
4. Can export data to CSV
5. Can update registration status (Registered/Attended/Cancelled)

---

## Validation Rules

### Event Creation
- All required fields must be filled
- Date must be in the future
- Registration deadline must be before event date
- Max attendees must be positive number (if provided)

### Event Registration
- User must be authenticated
- Event must exist and be active
- Registration deadline must not have passed
- User cannot register twice for same event
- Event must not be full (if max attendees set)
- Cannot register for past events

### Registration Cancellation
- Can only cancel own registration
- Cannot cancel for past events
- Status changes to "Cancelled"

---

## CSV Export Format

When admin exports registrations, CSV includes:
- Name
- Email
- Role
- Phone
- Company
- Designation
- Graduation Year
- Status
- Registered At

Filename: `{Event Title}_registrations.csv`

---

## Design Features

### Professional Styling
- Pastel color palette applied
- Event type badges (Reunion, Webinar, etc.)
- Mode badges (Online, Offline, Hybrid)
- Status indicators (Registered, Attended, Cancelled)
- SVG icons for date, time, location
- Responsive design for mobile

### Color Coding
- Event Type badges: Secondary color (#C9E4DE)
- Mode badges: Lavender color (#DBCDF0)
- Registered status: Green
- Attended status: Blue
- Cancelled status: Red
- Primary actions: Sky Blue (#C6DEF1)

---

## Testing Checklist

### Admin Tests
- [ ] Create event with all fields
- [ ] Create event with optional fields empty
- [ ] View all created events
- [ ] View event registrations
- [ ] Export registrations to CSV
- [ ] Update event details
- [ ] Delete event
- [ ] Verify notifications sent to alumni

### Alumni/Student Tests
- [ ] Browse events with filters
- [ ] View event details
- [ ] Register for event
- [ ] View registration in "My Registrations"
- [ ] Receive registration notification
- [ ] Access meeting link (online events)
- [ ] Cancel registration
- [ ] Try to register twice (should fail)
- [ ] Try to register for full event (should fail)
- [ ] Try to register after deadline (should fail)

### Notification Tests
- [ ] Alumni receive notification when event created
- [ ] User receives notification on registration
- [ ] Admin receives notification on new registration
- [ ] Users receive notification on event update
- [ ] User receives notification on cancellation

---

## File Structure

```
server/
├── models/
│   ├── Event.js                    # Event schema
│   └── EventRegistration.js        # Registration schema
└── routes/
    ├── events.js                   # Event CRUD operations
    └── eventRegistrations.js       # Registration operations

client/src/
├── components/
│   ├── EventList.js                # Browse events
│   ├── AdminEventManagement.js     # Admin event management
│   └── MyEventRegistrations.js     # User's registrations
├── pages/
│   ├── EventDetailsPage.js         # Event details & registration
│   ├── StudentDashboard.js         # Updated with event tabs
│   ├── AlumniDashboard.js          # Updated with event tabs
│   └── AdminDashboard.js           # Updated with event tab
└── App.js                          # Updated with event route
```

---

## Environment Variables

No additional environment variables required. Uses existing:
- `MONGODB_URI` - Database connection
- `JWT_SECRET` - Authentication

---

## Future Enhancements (Optional)

1. **Email Notifications** - Send email reminders before events
2. **Calendar Integration** - Add to Google Calendar, iCal
3. **QR Code Check-in** - Generate QR codes for event check-in
4. **Event Photos** - Upload and display event photos
5. **Feedback Forms** - Post-event feedback collection
6. **Recurring Events** - Support for recurring events
7. **Event Categories** - Additional categorization
8. **Waitlist** - Waitlist for full events
9. **Event Analytics** - Detailed event statistics
10. **Social Sharing** - Share events on social media

---

## Troubleshooting

### Events not showing
- Check if events are marked as active
- Verify date filters
- Check user authentication

### Cannot register
- Verify registration deadline
- Check if event is full
- Ensure not already registered
- Check if event date has passed

### Notifications not received
- Check notification bell in navbar
- Verify user role (alumni for event creation notifications)
- Check notification model in database

### CSV export not working
- Ensure browser allows downloads
- Check if registrations exist
- Verify admin permissions

---

## API Response Examples

### Get Events Response
```json
{
  "events": [
    {
      "_id": "event123",
      "title": "Alumni Reunion 2026",
      "eventType": "Reunion",
      "date": "2026-06-15T00:00:00.000Z",
      "time": "18:00",
      "location": "Main Campus",
      "mode": "Offline",
      "isRegistered": true,
      "registrationStatus": "Registered",
      "totalRegistrations": 45,
      "spotsLeft": 5
    }
  ]
}
```

### Registration Response
```json
{
  "registration": {
    "_id": "reg123",
    "event": "event123",
    "user": "user123",
    "userName": "John Doe",
    "userEmail": "john@example.com",
    "status": "Registered",
    "registeredAt": "2026-05-01T10:30:00.000Z"
  },
  "message": "Successfully registered for the event"
}
```

---

## Summary

The Event Management System is now fully integrated into the Alumni Platform with:

✅ Complete CRUD operations for events
✅ Registration system with validation
✅ Admin tracking and CSV export
✅ Automatic notifications
✅ Professional UI with pastel colors
✅ Mobile responsive design
✅ Integration with all three dashboards

**Status**: Production Ready
**Last Updated**: February 24, 2026
**Version**: 1.0.0
