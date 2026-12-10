const mongoose = require('mongoose');
const {
  COMPANY_SIZES,
  COMPANY_STATUSES,
  INTENT_LEVELS,
} = require('../utils/constants');

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    website: {
      type: String,
      trim: true,
      default: '',
    },
    industry: {
      type: String,
      required: [true, 'Industry is required'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    employeeCount: {
      type: Number,
      min: 0,
      default: 0,
    },
    annualRevenue: {
      type: Number,
      min: 0,
      default: 0,
    },
    companySize: {
      type: String,
      enum: COMPANY_SIZES,
      default: 'Small',
    },
    status: {
      type: String,
      enum: COMPANY_STATUSES,
      default: 'Prospect',
    },
    intentScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    intentLevel: {
      type: String,
      enum: INTENT_LEVELS,
      default: 'Low',
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  {
    timestamps: true,
    collection: 'Companies',
  }
);

companySchema.index({ name: 1 });
companySchema.index({ industry: 1 });
companySchema.index({ location: 1 });
companySchema.index({ companySize: 1 });
companySchema.index({ status: 1 });
companySchema.index({ intentScore: -1 });

module.exports = mongoose.model('Company', companySchema);
