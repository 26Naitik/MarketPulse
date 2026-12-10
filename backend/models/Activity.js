const mongoose = require('mongoose');
const { ACTIVITY_EVENTS } = require('../utils/constants');

const activitySchema = new mongoose.Schema(
  {
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      default: null,
    },
    visitorId: {
      type: String,
      trim: true,
      default: '',
    },
    eventType: {
      type: String,
      required: [true, 'Event type is required'],
      enum: ACTIVITY_EVENTS,
    },
    visitedPage: {
      type: String,
      required: [true, 'Visited page is required'],
      trim: true,
    },
    sessionId: {
      type: String,
      required: [true, 'Session identifier is required'],
      trim: true,
    },
    scoreAwarded: {
      type: Number,
      min: 0,
      default: 0,
    },
    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    collection: 'Activities',
  }
);

activitySchema.index({ companyId: 1 });
activitySchema.index({ sessionId: 1 });
activitySchema.index({ eventType: 1 });
activitySchema.index({ createdAt: -1 });

module.exports = mongoose.model('Activity', activitySchema);
