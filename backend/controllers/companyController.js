const Company = require('../models/Company');
const Contact = require('../models/Contact');
const Activity = require('../models/Activity');
const User = require('../models/User');
const {
  ROLES,
  COMPANY_SIZES,
  COMPANY_STATUSES,
} = require('../utils/constants');
const { isValidObjectId } = require('../utils/validateObjectId');

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const SORTABLE_FIELDS = {
  intentScore: 'intentScore',
  annualRevenue: 'annualRevenue',
  createdAt: 'createdAt',
  name: 'name',
};

/**
 * Validates and resolves an optional assigned user ID.
 * Returns { userId } on success or { status, message } on validation failure.
 */
const resolveAssignedUser = async (assignedTo) => {
  if (!assignedTo) {
    return { userId: null };
  }
  if (!isValidObjectId(assignedTo)) {
    return { status: 400, message: 'Invalid assigned user ID.' };
  }
  const userExists = await User.findById(assignedTo);
  if (!userExists) {
    return { status: 404, message: 'Assigned user not found.' };
  }
  return { userId: assignedTo };
};

/**
 * @desc    Get companies with role scoping, search, filters, sorting, and pagination
 * @route   GET /api/companies
 * @access  Private (All authenticated roles; Sales Reps see assigned companies)
 */
const getCompanies = async (req, res, next) => {
  try {
    const {
      search = '',
      industry = '',
      location = '',
      companySize = '',
      status = '',
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 10,
    } = req.query;

    const query = {};

    // Sales Representatives only see companies assigned to them
    if (req.user.role === ROLES.SALES_REP) {
      query.assignedTo = req.user._id;
    }

    if (search.trim()) {
      query.name = { $regex: escapeRegex(search.trim()), $options: 'i' };
    }
    if (industry.trim()) {
      query.industry = { $regex: escapeRegex(industry.trim()), $options: 'i' };
    }
    if (location.trim()) {
      query.location = { $regex: escapeRegex(location.trim()), $options: 'i' };
    }
    if (companySize && COMPANY_SIZES.includes(companySize)) {
      query.companySize = companySize;
    }
    if (status && COMPANY_STATUSES.includes(status)) {
      query.status = status;
    }

    const sortField = SORTABLE_FIELDS[sortBy] || 'createdAt';
    const sortDirection = sortOrder === 'asc' ? 1 : -1;

    const parsedPage = Math.max(1, parseInt(page, 10) || 1);
    const parsedLimit = Math.min(50, Math.max(1, parseInt(limit, 10) || 10));
    const skip = (parsedPage - 1) * parsedLimit;

    const [companies, total] = await Promise.all([
      Company.find(query)
        .populate('assignedTo', 'name email role')
        .sort({ [sortField]: sortDirection })
        .skip(skip)
        .limit(parsedLimit),
      Company.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      companies,
      pagination: {
        page: parsedPage,
        limit: parsedLimit,
        total,
        totalPages: Math.ceil(total / parsedLimit) || 1,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new company account
 * @route   POST /api/companies
 * @access  Private (Admin, Sales Manager)
 */
const createCompany = async (req, res, next) => {
  try {
    const {
      name,
      website,
      industry,
      location,
      employeeCount,
      annualRevenue,
      companySize,
      status,
      assignedTo,
    } = req.body;

    if (!name || !industry || !location) {
      return res.status(400).json({
        success: false,
        message: 'Company name, industry, and location are required.',
      });
    }

    const assignedResult = await resolveAssignedUser(assignedTo);
    if (assignedResult.status) {
      return res.status(assignedResult.status).json({
        success: false,
        message: assignedResult.message,
      });
    }

    const company = await Company.create({
      name: name.trim(),
      website: website ? website.trim() : '',
      industry: industry.trim(),
      location: location.trim(),
      employeeCount: Number(employeeCount) || 0,
      annualRevenue: Number(annualRevenue) || 0,
      companySize: companySize || 'Small',
      status: status || 'Prospect',
      assignedTo: assignedResult.userId,
    });

    await company.populate('assignedTo', 'name email role');

    res.status(201).json({
      success: true,
      message: 'Company created successfully.',
      company,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single company details with contacts and recent activities
 * @route   GET /api/companies/:id
 * @access  Private (All roles; Sales Rep only for assigned companies)
 */
const getCompanyById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid company ID.',
      });
    }

    const company = await Company.findById(id).populate(
      'assignedTo',
      'name email role'
    );

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found.',
      });
    }

    if (
      req.user.role === ROLES.SALES_REP &&
      company.assignedTo?._id?.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. This company is not assigned to you.',
      });
    }

    const [contacts, activities] = await Promise.all([
      Contact.find({ companyId: id }).sort({ createdAt: -1 }),
      Activity.find({ companyId: id }).sort({ createdAt: -1 }).limit(20),
    ]);

    res.status(200).json({
      success: true,
      company,
      contacts,
      activities,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update company details
 * @route   PUT /api/companies/:id
 * @access  Private (Admin, Sales Manager)
 */
const updateCompany = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid company ID.',
      });
    }

    const company = await Company.findById(id);
    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found.',
      });
    }

    const {
      name,
      website,
      industry,
      location,
      employeeCount,
      annualRevenue,
      companySize,
      status,
      assignedTo,
    } = req.body;

    if (assignedTo !== undefined) {
      const assignedResult = await resolveAssignedUser(assignedTo);
      if (assignedResult.status) {
        return res.status(assignedResult.status).json({
          success: false,
          message: assignedResult.message,
        });
      }
      company.assignedTo = assignedResult.userId;
    }

    if (name !== undefined) company.name = name.trim();
    if (website !== undefined) company.website = website.trim();
    if (industry !== undefined) company.industry = industry.trim();
    if (location !== undefined) company.location = location.trim();
    if (employeeCount !== undefined) company.employeeCount = Number(employeeCount) || 0;
    if (annualRevenue !== undefined) company.annualRevenue = Number(annualRevenue) || 0;
    if (companySize !== undefined) company.companySize = companySize;
    if (status !== undefined) company.status = status;

    await company.save();
    await company.populate('assignedTo', 'name email role');

    res.status(200).json({
      success: true,
      message: 'Company updated successfully.',
      company,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a company account
 * @route   DELETE /api/companies/:id
 * @access  Private (Admin only)
 */
const deleteCompany = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid company ID.',
      });
    }

    const company = await Company.findByIdAndDelete(id);
    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Company deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCompanies,
  createCompany,
  getCompanyById,
  updateCompany,
  deleteCompany,
};
