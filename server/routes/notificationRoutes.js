// server/routes/notificationRoutes.js
const express = require('express');
const { protect } = require('../middleware/auth');
const {
  getNotifications,
  deleteNotification
} = require('../controllers/notificationController');

const router = express.Router();

// List
router.get('/',          protect, getNotifications);
// **Delete** instead of PUT
router.delete('/:id',    protect, deleteNotification);

module.exports = router;
