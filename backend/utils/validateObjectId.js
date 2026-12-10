const mongoose = require('mongoose');

/**
 * Validates whether a string is a valid MongoDB ObjectId before querying.
 */
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

module.exports = { isValidObjectId };
