// server/routes/jobRoutes.js
const express   = require('express');
const { protect }   = require('../middleware/auth');
const { getJobs, postJob, applyJob } = require('../controllers/jobController');

const router = express.Router();

router.get('/',            getJobs);
router.post('/',           protect, postJob);
router.post('/:jobId/apply', protect, applyJob);

module.exports = router;
