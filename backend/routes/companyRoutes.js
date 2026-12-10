const express = require('express');
const {
  getCompanies,
  createCompany,
  getCompanyById,
  updateCompany,
  deleteCompany,
} = require('../controllers/companyController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const { ROLES } = require('../utils/constants');

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(getCompanies)
  .post(authorizeRoles(ROLES.ADMIN, ROLES.SALES_MANAGER), createCompany);

router
  .route('/:id')
  .get(getCompanyById)
  .put(authorizeRoles(ROLES.ADMIN, ROLES.SALES_MANAGER), updateCompany)
  .delete(authorizeRoles(ROLES.ADMIN), deleteCompany);

module.exports = router;
