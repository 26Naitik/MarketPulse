const express = require('express');
const {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const { ROLES } = require('../utils/constants');

const router = express.Router();

// All user management endpoints require authentication
router.use(protect);

router.get('/', authorizeRoles(ROLES.ADMIN, ROLES.SALES_MANAGER), getUsers);
router.post('/', authorizeRoles(ROLES.ADMIN), createUser);
router.put('/:id', authorizeRoles(ROLES.ADMIN), updateUser);
router.delete('/:id', authorizeRoles(ROLES.ADMIN), deleteUser);

module.exports = router;
