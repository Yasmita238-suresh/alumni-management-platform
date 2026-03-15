const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const Connection = require('../models/Connection');
const User = require('../models/User');
const Notification = require('../models/Notification');
const { authenticate } = require('../middleware/auth');

// POST /api/messages - Send message
router.post('/', authenticate, async (req, res) => {
  try {
    const { recipientId, content } = req.body;

    // Validation
    if (!recipientId || !content) {
      return res.status(400).json({
        success: false,
        message: 'Recipient ID and content are required'
      });
    }

    if (content.length < 1 || content.length > 2000) {
      return res.status(400).json({
        success: false,
        message: 'Message content must be between 1 and 2000 characters'
      });
    }

    // Check for accepted connection
    const connection = await Connection.findOne({
      $or: [
        { studentId: req.user.userId, alumniId: recipientId, status: 'accepted' },
        { studentId: recipientId, alumniId: req.user.userId, status: 'accepted' }
      ]
    });

    if (!connection) {
      return res.status(403).json({
        success: false,
        message: 'You can only message users with accepted connections'
      });
    }

    const message = new Message({
      senderId: req.user.userId,
      recipientId,
      content
    });

    await message.save();

    // Create notification for recipient
    const sender = await User.findById(req.user.userId);
    const notification = new Notification({
      userId: recipientId,
      type: 'message',
      title: 'New Message',
      message: `${sender.username} sent you a message`,
      relatedId: message._id
    });
    await notification.save();

    res.status(201).json({
      success: true,
      message: {
        id: message._id,
        senderId: message.senderId,
        recipientId: message.recipientId,
        content: message.content,
        timestamp: message.timestamp
      }
    });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error sending message'
    });
  }
});

// GET /api/messages/:userId - Get messages with specific user
router.get('/:userId', authenticate, async (req, res) => {
  try {
    const otherUserId = req.params.userId;

    // Verify accepted connection exists
    const connection = await Connection.findOne({
      $or: [
        { studentId: req.user.userId, alumniId: otherUserId, status: 'accepted' },
        { studentId: otherUserId, alumniId: req.user.userId, status: 'accepted' }
      ]
    });

    if (!connection) {
      return res.status(403).json({
        success: false,
        message: 'You can only view messages with accepted connections'
      });
    }

    // Find all messages between the two users
    const messages = await Message.find({
      $or: [
        { senderId: req.user.userId, recipientId: otherUserId },
        { senderId: otherUserId, recipientId: req.user.userId }
      ]
    })
      .populate('senderId', 'username')
      .populate('recipientId', 'username')
      .sort({ timestamp: 1 }); // Ascending order (chronological)

    const formattedMessages = messages.map(msg => ({
      id: msg._id,
      senderId: msg.senderId._id,
      senderName: msg.senderId.username,
      recipientId: msg.recipientId._id,
      recipientName: msg.recipientId.username,
      content: msg.content,
      timestamp: msg.timestamp
    }));

    res.json({
      success: true,
      messages: formattedMessages
    });
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching messages'
    });
  }
});

module.exports = router;
