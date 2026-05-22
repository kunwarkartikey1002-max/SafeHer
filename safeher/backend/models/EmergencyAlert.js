const mongoose = require('mongoose');

const emergencyAlertSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    latitude: {
      type: Number,
      required: true,
    },
    longitude: {
      type: Number,
      required: true,
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [longitude, latitude] for geospatial queries
      },
    },
    emergencyType: {
      type: String,
      enum: ['SOS', 'Medical', 'Fire', 'Harassment', 'Other'],
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['Active', 'Assigned', 'Resolved', 'False_Alarm'],
      default: 'Active',
      index: true,
    },
    assignedPolice: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // Referencing the police officer assigned
      index: true,
    },
    assignedStation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'PoliceStation',
    },
    resolvedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Pre-save middleware to populate GeoJSON coordinates from lat/lng
emergencyAlertSchema.pre('save', function (next) {
  if (this.latitude && this.longitude) {
    this.location = {
      type: 'Point',
      coordinates: [this.longitude, this.latitude],
    };
  }
  next();
});

// Index for optimized geospatial queries (finding nearest alerts)
emergencyAlertSchema.index({ location: '2dsphere' });
// Compound index to quickly find active alerts for a specific type
emergencyAlertSchema.index({ status: 1, emergencyType: 1 });

module.exports = mongoose.model('EmergencyAlert', emergencyAlertSchema);
