const mongoose = require('mongoose');
const { CAMPAIGN_STATUSES, COMPANY_SIZES } = require('../utils/constants');

const campaignSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Campaign name is required'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    targetIndustry: {
      type: String,
      trim: true,
      default: '',
    },
    targetLocation: {
      type: String,
      trim: true,
      default: '',
    },
    minIntentScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    targetCompanySizes: [
      {
        type: String,
        enum: COMPANY_SIZES,
      },
    ],
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
    },
    endDate: {
      type: Date,
      required: [true, 'End date is required'],
    },
    status: {
      type: String,
      enum: CAMPAIGN_STATUSES,
      default: 'Draft',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Creator reference is required'],
    },
  },
  {
    timestamps: true,
    collection: 'Campaigns',
  }
);

module.exports = mongoose.model('Campaign', campaignSchema);
