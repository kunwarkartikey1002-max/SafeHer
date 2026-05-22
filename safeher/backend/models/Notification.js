const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true, // Quickly retrieve notifications for a specific user
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['info', 'alert', 'warning', 'success'],
      default: 'info',
    },
    isRead: {
      type: Boolean,
      default: false,
      index: true, // Quickly find unread notifications
    },
    link: {
      type: String, // Optional URL to redirect to upon clicking
    },
  },
  {
    timestamps: true,
  }
);

// Compound index to quickly find unread notifications for a user
notificationSchema.index({ userId: 1, isRead: 1 });

module.exports = mongoose.model('Notification', notificationSchema);
