const mongoose = require('mongoose');
const { CAMPAIGN_ACCOUNT_STATUSES } = require('../utils/constants');

const campaignAccountSchema = new mongoose.Schema(
  {
    campaignId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Campaign',
      required: [true, 'Campaign reference is required'],
    },
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: [true, 'Company reference is required'],
    },
    enquiriesCount: {
      type: Number,
      min: 0,
      default: 0,
    },
    convertedLeadsCount: {
      type: Number,
      min: 0,
      default: 0,
    },
    status: {
      type: String,
      enum: CAMPAIGN_ACCOUNT_STATUSES,
      default: 'Targeted',
    },
  },
  {
    timestamps: true,
    collection: 'CampaignAccounts',
  }
);

// Prevent duplicate linking of the same company to the same campaign
campaignAccountSchema.index({ campaignId: 1, companyId: 1 }, { unique: true });

module.exports = mongoose.model('CampaignAccount', campaignAccountSchema);
