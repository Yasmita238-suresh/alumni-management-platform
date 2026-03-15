const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const Event = require('../models/Event');
const EventRegistration = require('../models/EventRegistration');
const Notification = require('../models/Notification');
const User = require('../models/User');

// Get all events (public - for alumni and students)
router.get('/', authenticate, async (req, res) => {
  try {
    const { eventType, mode, upcoming } = req.query;
    
    let query = { isActive: true };
    
    if (eventType) {
      query.eventType = eventType;
    }
    
    if (mode) {
      query.mode = mode;
    }
    
    if (upcoming === 'true') {
      query.date = { $gte: new Date() };
    }
    
    const events = await Event.find(query)
      .sort({ date: 1 })
      .populate('createdBy', 'username email');
    
    // Check if user is registered for each event
    const eventsWithRegistration = await Promise.all(
      events.map(async (event) => {
        const registration = await EventRegistration.findOne({
          event: event._id,
          user: req.user.id
        });
        
        const totalRegistrations = await EventRegistration.countDocuments({
          event: event._id,
          status: { $ne: 'Cancelled' }
        });
        
        return {
          ...event.toObject(),
          isRegistered: !!registration,
          registrationStatus: registration?.status,
          totalRegistrations,
          spotsLeft: event.maxAttendees ? event.maxAttendees - totalRegistrations : null
        };
      })
    );
    
    res.json({ events: eventsWithRegistration });
  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single event details
router.get('/:id', authenticate, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('createdBy', 'username email');
    
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    
    const registration = await EventRegistration.findOne({
      event: event._id,
      user: req.user.id
    });
    
    const totalRegistrations = await EventRegistration.countDocuments({
      event: event._id,
      status: { $ne: 'Cancelled' }
    });
    
    res.json({
      event: {
        ...event.toObject(),
        isRegistered: !!registration,
        registrationStatus: registration?.status,
        totalRegistrations,
        spotsLeft: event.maxAttendees ? event.maxAttendees - totalRegistrations : null
      }
    });
  } catch (error) {
    console.error('Error fetching event:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new event (Admin only)
router.post('/', authenticate, async (req, res) => {
  try {
    if (req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Only admins can create events' });
    }

    // Fetch admin's username from DB since JWT doesn't include it
    const adminUser = await User.findById(req.user.id).select('username');
    
    const event = new Event({
      ...req.body,
      createdBy: req.user.id,
      createdByName: adminUser ? adminUser.username : 'Admin'
    });
    
    await event.save();
    
    // Send notifications to all alumni and student users
    const users = await User.find({ role: { $in: ['Alumni', 'Student'] } }).select('_id');
    
    if (users.length > 0) {
      const notifications = users.map(u => ({
        userId: u._id,
        type: 'job_posted', // reusing closest available type
        title: 'New Event Posted',
        message: `${event.title} - ${event.eventType} on ${new Date(event.date).toLocaleDateString()}`
      }));
      await Notification.insertMany(notifications);
    }
    
    res.status(201).json({ event, message: 'Event created successfully' });
  } catch (error) {
    console.error('Error creating event:', error);
    res.status(500).json({ message: error.message || 'Server error' });
  }
});

// Update event (Admin only)
router.put('/:id', authenticate, async (req, res) => {
  try {
    if (req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Only admins can update events' });
    }
    
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    
    // Notify registered users about the update
    const registrations = await EventRegistration.find({
      event: event._id,
      status: 'Registered'
    });
    
    const notifications = registrations.map(reg => ({
      userId: reg.user,
      type: 'job_posted',
      title: 'Event Updated',
      message: `${event.title} has been updated. Please check the latest details.`
    }));
    
    if (notifications.length > 0) {
      await Notification.insertMany(notifications);
    }
    
    res.json({ event, message: 'Event updated successfully' });
  } catch (error) {
    console.error('Error updating event:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete event (Admin only)
router.delete('/:id', authenticate, async (req, res) => {
  try {
    if (req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Only admins can delete events' });
    }
    
    const event = await Event.findByIdAndDelete(req.params.id);
    
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    
    // Delete all registrations for this event
    await EventRegistration.deleteMany({ event: event._id });
    
    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    console.error('Error deleting event:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get events created by admin (Admin only)
router.get('/admin/my-events', authenticate, async (req, res) => {
  try {
    if (req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    const events = await Event.find()
      .sort({ createdAt: -1 });
    
    // Get registration count for each event
    const eventsWithStats = await Promise.all(
      events.map(async (event) => {
        const totalRegistrations = await EventRegistration.countDocuments({
          event: event._id,
          status: { $ne: 'Cancelled' }
        });
        
        return {
          ...event.toObject(),
          totalRegistrations
        };
      })
    );
    
    res.json({ events: eventsWithStats });
  } catch (error) {
    console.error('Error fetching admin events:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get event registrations (Admin only)
router.get('/:id/registrations', authenticate, async (req, res) => {
  try {
    if (req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Only admins can view registrations' });
    }
    
    const registrations = await EventRegistration.find({
      event: req.params.id
    })
      .populate('user', 'username email role')
      .sort({ registeredAt: -1 });
    
    res.json({ registrations });
  } catch (error) {
    console.error('Error fetching registrations:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
