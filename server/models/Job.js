const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  company: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  location: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  jobType: {
    type: String,
    required: true,
    enum: ['Full-time', 'Part-time', 'Internship', 'Contract', 'Remote']
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 5000
  },
  requirements: {
    type: String,
    required: true,
    trim: true,
    maxlength: 3000
  },
  salary: {
    type: String,
    trim: true,
    maxlength: 100
  },
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  postedByName: {
    type: String,
    required: true
  },
  applicationDeadline: {
    type: Date,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

jobSchema.index({ postedBy: 1 });
jobSchema.index({ jobType: 1 });
jobSchema.index({ isActive: 1 });
jobSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Job', jobSchema);
