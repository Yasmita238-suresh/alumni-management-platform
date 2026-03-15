const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const JobApplication = require('../models/JobApplication');
const Notification = require('../models/Notification');
const { authenticate, authorize } = require('../middleware/auth');

// GET /api/jobs - Get all active jobs
router.get('/', authenticate, async (req, res) => {
  try {
    const { jobType, location, search } = req.query;
    
    let query = { isActive: true };
    
    if (jobType) query.jobType = jobType;
    if (location) query.location = new RegExp(location, 'i');
    if (search) {
      query.$or = [
        { title: new RegExp(search, 'i') },
        { company: new RegExp(search, 'i') },
        { description: new RegExp(search, 'i') }
      ];
    }
    
    const jobs = await Job.find(query)
      .populate('postedBy', 'username email')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      jobs
    });
  } catch (error) {
    console.error('Get jobs error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching jobs'
    });
  }
});

// GET /api/jobs/my/posted - Get jobs posted by current alumni (MUST BE BEFORE /:id)
router.get('/my/posted', authenticate, authorize('Alumni'), async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user.userId })
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      jobs
    });
  } catch (error) {
    console.error('Get my jobs error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching your jobs'
    });
  }
});

// GET /api/jobs/:id - Get single job
router.get('/:id', authenticate, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('postedBy', 'username email');
    
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }
    
    res.json({
      success: true,
      job
    });
  } catch (error) {
    console.error('Get job error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching job'
    });
  }
});

// POST /api/jobs - Create job (Alumni only)
router.post('/', authenticate, authorize('Alumni'), async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      jobType,
      description,
      requirements,
      salary,
      applicationDeadline
    } = req.body;
    
    // Validation
    if (!title || !company || !location || !jobType || !description || !requirements || !applicationDeadline) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be provided'
      });
    }
    
    // Fetch user details since JWT only has userId and role
    const poster = await require('../models/User').findById(req.user.userId).select('username');

    const job = new Job({
      title,
      company,
      location,
      jobType,
      description,
      requirements,
      salary,
      applicationDeadline,
      postedBy: req.user.userId,
      postedByName: poster ? poster.username : 'Alumni'
    });
    
    await job.save();
    
    res.status(201).json({
      success: true,
      message: 'Job posted successfully',
      job
    });
  } catch (error) {
    console.error('Create job error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error creating job'
    });
  }
});

// PUT /api/jobs/:id - Update job (Alumni only, own jobs)
router.put('/:id', authenticate, authorize('Alumni'), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }
    
    // Check ownership
    if (job.postedBy.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only update your own job postings'
      });
    }
    
    const {
      title,
      company,
      location,
      jobType,
      description,
      requirements,
      salary,
      applicationDeadline,
      isActive
    } = req.body;
    
    if (title) job.title = title;
    if (company) job.company = company;
    if (location) job.location = location;
    if (jobType) job.jobType = jobType;
    if (description) job.description = description;
    if (requirements) job.requirements = requirements;
    if (salary !== undefined) job.salary = salary;
    if (applicationDeadline) job.applicationDeadline = applicationDeadline;
    if (isActive !== undefined) job.isActive = isActive;
    
    await job.save();
    
    res.json({
      success: true,
      message: 'Job updated successfully',
      job
    });
  } catch (error) {
    console.error('Update job error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating job'
    });
  }
});

// DELETE /api/jobs/:id - Delete job (Alumni only, own jobs)
router.delete('/:id', authenticate, authorize('Alumni'), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }
    
    // Check ownership
    if (job.postedBy.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only delete your own job postings'
      });
    }
    
    await Job.findByIdAndDelete(req.params.id);
    
    res.json({
      success: true,
      message: 'Job deleted successfully'
    });
  } catch (error) {
    console.error('Delete job error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error deleting job'
    });
  }
});

module.exports = router;
