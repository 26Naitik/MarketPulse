const User = require('../models/User');
const { ALL_ROLES, ROLES } = require('../utils/constants');
const { isValidObjectId } = require('../utils/validateObjectId');
const { formatUserResponse } = require('../services/authService');

/**
 * @desc    Get all users (Admin sees all; Sales Manager sees Sales Representatives)
 * @route   GET /api/users
 * @access  Private (Admin, Sales Manager)
 */
const getUsers = async (req, res, next) => {
  try {
    const filter = {};
    if (req.user.role === ROLES.SALES_MANAGER) {
      filter.role = ROLES.SALES_REP;
    }

    const users = await User.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      users: users.map(formatUserResponse),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new user with an assigned role
 * @route   POST /api/users
 * @access  Private (Admin only)
 */
const createUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required.',
      });
    }

    if (role && !ALL_ROLES.includes(role)) {
      return res.status(400).json({
        success: false,
        message: `Invalid role. Allowed roles: ${ALL_ROLES.join(', ')}`,
      });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'A user with this email already exists.',
      });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || ROLES.SALES_REP,
    });

    res.status(201).json({
      success: true,
      message: 'User created successfully.',
      user: formatUserResponse(user),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update user details, role, or active status
 * @route   PUT /api/users/:id
 * @access  Private (Admin only)
 */
const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID.',
      });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      });
    }

    const { name, email, role, isActive } = req.body;

    if (
      id === req.user._id.toString() &&
      isActive !== undefined &&
      Boolean(isActive) === false
    ) {
      return res.status(400).json({
        success: false,
        message: 'You cannot deactivate your own active Admin account.',
      });
    }

    if (role && !ALL_ROLES.includes(role)) {
      return res.status(400).json({
        success: false,
        message: `Invalid role. Allowed roles: ${ALL_ROLES.join(', ')}`,
      });
    }

    if (name !== undefined) user.name = name.trim();
    if (email !== undefined) user.email = email.toLowerCase().trim();
    if (role !== undefined) user.role = role;
    if (isActive !== undefined) user.isActive = Boolean(isActive);

    await user.save();

    res.status(200).json({
      success: true,
      message: 'User updated successfully.',
      user: formatUserResponse(user),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a user account
 * @route   DELETE /api/users/:id
 * @access  Private (Admin only)
 */
const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID.',
      });
    }

    if (id === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'You cannot delete your own active Admin account.',
      });
    }

    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'User deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
};
