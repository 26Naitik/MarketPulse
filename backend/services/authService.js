const User = require('../models/User');
const { ROLES, ALL_ROLES } = require('../utils/constants');

/**
 * Returns a sanitized user object safe for API responses.
 */
const formatUserResponse = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  isActive: user.isActive,
  createdAt: user.createdAt,
});

/**
 * Determines the initial role for public self-registration.
 * Security rule: if no users exist yet, the very first account becomes Admin
 * so the system can be initialized without hardcoded credentials.
 * Subsequent public registrations default to Sales Representative.
 */
const resolveRegistrationRole = async (requestedRole) => {
  const existingUsersCount = await User.countDocuments();
  if (existingUsersCount === 0) {
    return requestedRole && ALL_ROLES.includes(requestedRole)
      ? requestedRole
      : ROLES.ADMIN;
  }
  return ROLES.SALES_REP;
};

module.exports = {
  formatUserResponse,
  resolveRegistrationRole,
};
