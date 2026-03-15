const mongoose = require('mongoose');

const connectionSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  alumniId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    required: true,
    enum: ['pending', 'accepted', 'rejected'],
    default: 'pending'
  },
  message: {
    type: String,
    trim: true,
    maxlength: 500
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

connectionSchema.index({ studentId: 1, alumniId: 1 }, { unique: true });
connectionSchema.index({ status: 1 });
connectionSchema.index({ alumniId: 1, status: 1 });

module.exports = mongoose.model('Connection', connectionSchema);
