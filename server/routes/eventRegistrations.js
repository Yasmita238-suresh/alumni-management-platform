const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const Event = require('../models/Event');
const EventRegistration = require('../models/EventRegistration');
const Notification = require('../models/Notification');

// Register for an event
router.post('/', authenticate, async (req, res) => {
  try {
    const { eventId, phone, company, designation, graduationYear, specialRequirements } = req.body;

    // Fetch full user details since JWT only contains userId and role
    const User = require('../models/User');
    const currentUser = await User.findById(req.user.id).select('username email role');
    if (!currentUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Check if event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    
    // Check if event is still active
    if (!event.isActive) {
      return res.status(400).json({ message: 'Event is no longer active' });
    }
    
    // Check if registration deadline has passed
    if (new Date() > new Date(event.registrationDeadline)) {
      return res.status(400).json({ message: 'Registration deadline has passed' });
    }
    
    // Check if already registered
    const existingRegistration = await EventRegistration.findOne({
      event: eventId,
      user: req.user.id
    });
    
    if (existingRegistration) {
      return res.status(400).json({ message: 'You are already registered for this event' });
    }
    
    // Check if event is full
    if (event.maxAttendees) {
      const currentRegistrations = await EventRegistration.countDocuments({
        event: eventId,
        status: { $ne: 'Cancelled' }
      });
      
      if (currentRegistrations >= event.maxAttendees) {
        return res.status(400).json({ message: 'Event is full' });
      }
    }
    
    // Create registration
    const registration = new EventRegistration({
      event: eventId,
      user: req.user.id,
      userName: currentUser.username,
      userEmail: currentUser.email,
      userRole: currentUser.role,
      phone,
      company,
      designation,
      graduationYear,
      specialRequirements
    });
    
    await registration.save();
    
    // Create notification for user
    await Notification.create({
      userId: req.user.id,
      type: 'job_posted',
      title: 'Event Registration Successful',
      message: `You have successfully registered for ${event.title}`
    });
    
    // Create notification for admin
    const adminUsers = await require('../models/User').find({ role: 'Admin' });
    const adminNotifications = adminUsers.map(admin => ({
      userId: admin._id,
      type: 'job_posted',
      title: 'New Event Registration',
      message: `${currentUser.username} registered for ${event.title}`
    }));
    
    await Notification.insertMany(adminNotifications);
    
    res.status(201).json({
      registration,
      message: 'Successfully registered for the event'
    });
  } catch (error) {
    console.error('Error registering for event:', error);
    if (error.code === 11000) {
      return res.status(400).json({ message: 'You are already registered for this event' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's event registrations
router.get('/my-registrations', authenticate, async (req, res) => {
  try {
    const registrations = await EventRegistration.find({
      user: req.user.id
    })
      .populate('event')
      .sort({ registeredAt: -1 });
    
    res.json({ registrations });
  } catch (error) {
    console.error('Error fetching registrations:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Cancel event registration
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const registration = await EventRegistration.findOne({
      _id: req.params.id,
      user: req.user.id
    });
    
    if (!registration) {
      return res.status(404).json({ message: 'Registration not found' });
    }
    
    const event = await Event.findById(registration.event);
    
    // Check if event date has passed
    if (new Date() > new Date(event.date)) {
      return res.status(400).json({ message: 'Cannot cancel registration for past events' });
    }
    
    registration.status = 'Cancelled';
    await registration.save();
    
    // Notify user
    await Notification.create({
      userId: req.user.id,
      type: 'job_posted',
      title: 'Event Registration Cancelled',
      message: `Your registration for ${event.title} has been cancelled`
    });
    
    res.json({ message: 'Registration cancelled successfully' });
  } catch (error) {
    console.error('Error cancelling registration:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update registration status (Admin only)
router.put('/:id/status', authenticate, async (req, res) => {
  try {
    if (req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Only admins can update registration status' });
    }
    
    const { status } = req.body;
    
    const registration = await EventRegistration.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('event');
    
    if (!registration) {
      return res.status(404).json({ message: 'Registration not found' });
    }
    
    // Notify user about status change
    await Notification.create({
      userId: registration.user,
      type: 'job_posted',
      title: 'Event Registration Status Updated',
      message: `Your registration status for ${registration.event.title} has been updated to ${status}`
    });
    
    res.json({ registration, message: 'Registration status updated' });
  } catch (error) {
    console.error('Error updating registration status:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
