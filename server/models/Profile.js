const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  jobTitle: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  company: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  department: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  experience: {
    type: String,
    required: true,
    trim: true,
    maxlength: 500
  },
  careerJourney: {
    type: String,
    required: true,
    trim: true,
    maxlength: 2000
  },
  profileImage: {
    type: String,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

profileSchema.index({ department: 1 });
profileSchema.index({ company: 1 });
profileSchema.index({ userId: 1 });

module.exports = mongoose.model('Profile', profileSchema);
