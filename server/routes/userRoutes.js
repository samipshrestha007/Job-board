const express = require('express');
const { protect } = require('../middleware/auth');
const { getEmployees, applyEmployee } = require('../controllers/userController');
const router = express.Router();

router.get('/',                  protect, getEmployees);
router.post('/:employeeId/apply', protect, applyEmployee);

module.exports = router;
