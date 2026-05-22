const mongoose = require('mongoose');

const incidentReportSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Please add an incident title'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please add an incident description'],
    },
    date: {
      type: Date,
      default: Date.now,
      index: true,
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        index: '2dsphere',
      },
      address: String,
    },
    status: {
      type: String,
      enum: ['Pending', 'Under_Investigation', 'Closed'],
      default: 'Pending',
      index: true,
    },
    media: [
      {
        type: String, // URLs to images/videos
      },
    ],
    isAnonymous: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index to sort incidents by date efficiently
incidentReportSchema.index({ date: -1, status: 1 });

module.exports = mongoose.model('IncidentReport', incidentReportSchema);
