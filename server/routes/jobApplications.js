const express = require('express');
const router = express.Router();
const JobApplication = require('../models/JobApplication');
const Job = require('../models/Job');
const Notification = require('../models/Notification');
const User = require('../models/User');
const { authenticate, authorize } = require('../middleware/auth');

// POST /api/job-applications - Apply for job (Student only)
router.post('/', authenticate, authorize('Student'), async (req, res) => {
  try {
    const { jobId, coverLetter, resumeUrl, resumeFileName } = req.body;
    
    // Validation
    if (!jobId || !resumeUrl || !resumeFileName) {
      return res.status(400).json({
        success: false,
        message: 'Job ID, resume URL, and resume file name are required'
      });
    }
    
    // Check if job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }
    
    // Check if already applied
    const existingApplication = await JobApplication.findOne({
      jobId,
      studentId: req.user.userId
    });
    
    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied for this job'
      });
    }
    
    // Get student info
    const student = await User.findById(req.user.userId);
    
    const application = new JobApplication({
      jobId,
      studentId: req.user.userId,
      studentName: student.username,
      studentEmail: student.email,
      coverLetter,
      resumeUrl,
      resumeFileName
    });
    
    await application.save();
    
    // Create notification for alumni
    const notification = new Notification({
      userId: job.postedBy,
      type: 'job_application',
      title: 'New Job Application',
      message: `${student.username} applied for your job: ${job.title}`,
      relatedId: application._id
    });
    await notification.save();
    
    res.status(201).json({
      success: true,
      message: 'Application submitted successfully',
      application
    });
  } catch (error) {
    console.error('Apply for job error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error submitting application'
    });
  }
});

// GET /api/job-applications/my - Get student's applications
router.get('/my', authenticate, authorize('Student'), async (req, res) => {
  try {
    const applications = await JobApplication.find({ studentId: req.user.userId })
      .populate('jobId')
      .sort({ appliedAt: -1 });
    
    res.json({
      success: true,
      applications
    });
  } catch (error) {
    console.error('Get my applications error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching applications'
    });
  }
});

// GET /api/job-applications/job/:jobId - Get applications for a job (Alumni only)
router.get('/job/:jobId', authenticate, authorize('Alumni'), async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    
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
        message: 'You can only view applications for your own jobs'
      });
    }
    
    const applications = await JobApplication.find({ jobId: req.params.jobId })
      .populate('studentId', 'username email')
      .sort({ appliedAt: -1 });
    
    res.json({
      success: true,
      applications
    });
  } catch (error) {
    console.error('Get job applications error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching applications'
    });
  }
});

// PUT /api/job-applications/:id/status - Update application status (Alumni only)
router.put('/:id/status', authenticate, authorize('Alumni'), async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!['pending', 'reviewed', 'shortlisted', 'rejected'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }
    
    const application = await JobApplication.findById(req.params.id)
      .populate('jobId');
    
    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }
    
    // Check ownership of job
    if (application.jobId.postedBy.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only update applications for your own jobs'
      });
    }
    
    application.status = status;
    await application.save();
    
    // Create notification for student
    const notification = new Notification({
      userId: application.studentId,
      type: 'job_application',
      title: 'Application Status Updated',
      message: `Your application for ${application.jobId.title} has been ${status}`,
      relatedId: application._id
    });
    await notification.save();
    
    res.json({
      success: true,
      message: 'Application status updated',
      application
    });
  } catch (error) {
    console.error('Update application status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating application status'
    });
  }
});

module.exports = router;
