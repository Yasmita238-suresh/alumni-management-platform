const express = require('express');
const router = express.Router();
const Profile = require('../models/Profile');
const User = require('../models/User');
const { authenticate, authorize } = require('../middleware/auth');

// GET /api/profiles - Get all profiles with optional filtering
router.get('/', async (req, res) => {
  try {
    const { department, company, jobRole } = req.query;
    
    // Build query
    const query = {};
    if (department) query.department = department;
    if (company) query.company = company;
    if (jobRole) query.jobTitle = new RegExp(jobRole, 'i');

    const profiles = await Profile.find(query)
      .populate('userId', 'username email')
      .sort({ createdAt: -1 });

    const formattedProfiles = profiles.map(profile => ({
      id: profile._id,
      userId: profile.userId._id,
      username: profile.userId.username,
      jobTitle: profile.jobTitle,
      company: profile.company,
      department: profile.department,
      experience: profile.experience,
      careerJourney: profile.careerJourney,
      profileImage: profile.profileImage
    }));

    res.json({
      success: true,
      profiles: formattedProfiles
    });
  } catch (error) {
    console.error('Get profiles error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching profiles'
    });
  }
});

// GET /api/profiles/:id - Get single profile
router.get('/:id', async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id)
      .populate('userId', 'username email');

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'Profile not found'
      });
    }

    res.json({
      success: true,
      profile: {
        id: profile._id,
        userId: profile.userId._id,
        username: profile.userId.username,
        jobTitle: profile.jobTitle,
        company: profile.company,
        department: profile.department,
        experience: profile.experience,
        careerJourney: profile.careerJourney,
        profileImage: profile.profileImage
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching profile'
    });
  }
});

// POST /api/profiles - Create profile (Alumni only)
router.post('/', authenticate, authorize('Alumni'), async (req, res) => {
  try {
    const { jobTitle, company, department, experience, careerJourney, profileImage } = req.body;

    // Validation
    if (!jobTitle || !company || !department || !experience || !careerJourney) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be provided'
      });
    }

    // Check if profile already exists
    const existingProfile = await Profile.findOne({ userId: req.user.userId });
    if (existingProfile) {
      return res.status(400).json({
        success: false,
        message: 'Profile already exists. Use PUT to update.'
      });
    }

    const profile = new Profile({
      userId: req.user.userId,
      jobTitle,
      company,
      department,
      experience,
      careerJourney,
      profileImage: profileImage || null
    });

    await profile.save();

    res.status(201).json({
      success: true,
      message: 'Profile created successfully',
      profile
    });
  } catch (error) {
    console.error('Create profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error creating profile'
    });
  }
});

// PUT /api/profiles/:id - Update profile (Alumni only, own profile)
router.put('/:id', authenticate, authorize('Alumni'), async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'Profile not found'
      });
    }

    // Check ownership
    if (profile.userId.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only update your own profile'
      });
    }

    const { jobTitle, company, department, experience, careerJourney, profileImage } = req.body;

    // Update fields
    if (jobTitle) profile.jobTitle = jobTitle;
    if (company) profile.company = company;
    if (department) profile.department = department;
    if (experience) profile.experience = experience;
    if (careerJourney) profile.careerJourney = careerJourney;
    if (profileImage !== undefined) profile.profileImage = profileImage;
    
    profile.updatedAt = Date.now();

    await profile.save();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      profile
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating profile'
    });
  }
});

module.exports = router;
