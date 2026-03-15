const express = require('express');
const router = express.Router();
const Connection = require('../models/Connection');
const User = require('../models/User');
const { authenticate, authorize } = require('../middleware/auth');

// POST /api/connections - Create connection request (Student only)
router.post('/', authenticate, authorize('Student'), async (req, res) => {
  try {
    const { alumniId, message } = req.body;

    if (!alumniId) {
      return res.status(400).json({
        success: false,
        message: 'Alumni ID is required'
      });
    }

    // Verify alumni exists and has Alumni role
    const alumni = await User.findById(alumniId);
    if (!alumni || alumni.role !== 'Alumni') {
      return res.status(400).json({
        success: false,
        message: 'Invalid alumni ID'
      });
    }

    // Prevent self-connection
    if (alumniId === req.user.userId) {
      return res.status(400).json({
        success: false,
        message: 'Cannot send connection request to yourself'
      });
    }

    // Check for existing connection
    const existingConnection = await Connection.findOne({
      studentId: req.user.userId,
      alumniId
    });

    if (existingConnection) {
      return res.status(400).json({
        success: false,
        message: 'Connection request already exists'
      });
    }

    const connection = new Connection({
      studentId: req.user.userId,
      alumniId,
      message: message || '',
      status: 'pending'
    });

    await connection.save();

    res.status(201).json({
      success: true,
      message: 'Connection request sent successfully',
      connection: {
        id: connection._id,
        studentId: connection.studentId,
        alumniId: connection.alumniId,
        status: connection.status,
        createdAt: connection.createdAt
      }
    });
  } catch (error) {
    console.error('Create connection error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error creating connection request'
    });
  }
});

// GET /api/connections - Get connections (role-based filtering)
router.get('/', authenticate, async (req, res) => {
  try {
    let connections;

    if (req.user.role === 'Student') {
      // Students see their sent requests
      connections = await Connection.find({ studentId: req.user.userId })
        .populate('alumniId', 'username email')
        .populate('studentId', 'username email')
        .sort({ createdAt: -1 });
    } else if (req.user.role === 'Alumni') {
      // Alumni see all their connections (pending and accepted)
      // If status query param is provided, filter by it
      const statusFilter = req.query.status 
        ? { alumniId: req.user.userId, status: req.query.status }
        : { alumniId: req.user.userId };
      
      connections = await Connection.find(statusFilter)
        .populate('studentId', 'username email')
        .populate('alumniId', 'username email')
        .sort({ createdAt: -1 });
    } else {
      return res.status(403).json({
        success: false,
        message: 'Invalid role for this endpoint'
      });
    }

    const formattedConnections = connections.map(conn => ({
      id: conn._id,
      studentId: conn.studentId._id,
      studentName: conn.studentId.username,
      alumniId: conn.alumniId._id,
      alumniName: conn.alumniId.username,
      status: conn.status,
      message: conn.message,
      createdAt: conn.createdAt
    }));

    res.json({
      success: true,
      connections: formattedConnections
    });
  } catch (error) {
    console.error('Get connections error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching connections'
    });
  }
});

// PUT /api/connections/:id/accept - Accept connection (Alumni only)
router.put('/:id/accept', authenticate, authorize('Alumni'), async (req, res) => {
  try {
    const connection = await Connection.findById(req.params.id);

    if (!connection) {
      return res.status(404).json({
        success: false,
        message: 'Connection request not found'
      });
    }

    // Verify current user is the alumni in the connection
    if (connection.alumniId.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only accept your own connection requests'
      });
    }

    // Verify connection is pending
    if (connection.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Connection request is not pending'
      });
    }

    connection.status = 'accepted';
    connection.updatedAt = Date.now();
    await connection.save();

    res.json({
      success: true,
      message: 'Connection request accepted'
    });
  } catch (error) {
    console.error('Accept connection error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error accepting connection'
    });
  }
});

// PUT /api/connections/:id/reject - Reject connection (Alumni only)
router.put('/:id/reject', authenticate, authorize('Alumni'), async (req, res) => {
  try {
    const connection = await Connection.findById(req.params.id);

    if (!connection) {
      return res.status(404).json({
        success: false,
        message: 'Connection request not found'
      });
    }

    // Verify current user is the alumni in the connection
    if (connection.alumniId.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only reject your own connection requests'
      });
    }

    // Verify connection is pending
    if (connection.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Connection request is not pending'
      });
    }

    connection.status = 'rejected';
    connection.updatedAt = Date.now();
    await connection.save();

    res.json({
      success: true,
      message: 'Connection request rejected'
    });
  } catch (error) {
    console.error('Reject connection error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error rejecting connection'
    });
  }
});

module.exports = router;
