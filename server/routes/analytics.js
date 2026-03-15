const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Connection = require('../models/Connection');
const Message = require('../models/Message');
const { authenticate, authorize } = require('../middleware/auth');

// GET /api/analytics - Get platform analytics (Admin only)
router.get('/', authenticate, authorize('Admin'), async (req, res) => {
  try {
    // Count users by role
    const studentCount = await User.countDocuments({ role: 'Student' });
    const alumniCount = await User.countDocuments({ role: 'Alumni' });
    const adminCount = await User.countDocuments({ role: 'Admin' });
    const totalUsers = studentCount + alumniCount + adminCount;

    // Count connections by status
    const activeConnections = await Connection.countDocuments({ status: 'accepted' });
    const totalConnectionRequests = await Connection.countDocuments();

    // Count total messages
    const totalMessages = await Message.countDocuments();

    // Calculate user growth data (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const userGrowthData = await User.aggregate([
      {
        $match: {
          createdAt: { $gte: thirtyDaysAgo }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    const userGrowth = userGrowthData.map(item => ({
      date: item._id,
      count: item.count
    }));

    // Calculate connection trends (last 30 days)
    const connectionTrendsData = await Connection.aggregate([
      {
        $match: {
          createdAt: { $gte: thirtyDaysAgo }
        }
      },
      {
        $group: {
          _id: {
            date: {
              $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
            },
            status: '$status'
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id.date': 1 }
      }
    ]);

    // Format connection trends
    const connectionTrendsMap = {};
    connectionTrendsData.forEach(item => {
      const date = item._id.date;
      if (!connectionTrendsMap[date]) {
        connectionTrendsMap[date] = { date, accepted: 0, pending: 0, rejected: 0 };
      }
      connectionTrendsMap[date][item._id.status] = item.count;
    });

    const connectionTrends = Object.values(connectionTrendsMap);

    res.json({
      success: true,
      analytics: {
        totalUsers,
        studentCount,
        alumniCount,
        adminCount,
        activeConnections,
        totalMessages,
        totalConnectionRequests,
        userGrowth,
        connectionTrends
      }
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching analytics'
    });
  }
});

module.exports = router;
