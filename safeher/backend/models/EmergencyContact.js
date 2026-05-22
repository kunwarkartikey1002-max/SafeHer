const mongoose = require('mongoose');

const emergencyContactSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true, // Optimized query to find all contacts for a user
    },
    name: {
      type: String,
      required: [true, 'Please add a contact name'],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Please add a contact phone number'],
    },
    relation: {
      type: String,
      required: [true, 'Please add relation (e.g., Parent, Friend, Sibling)'],
    },
    isPrimary: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('EmergencyContact', emergencyContactSchema);
