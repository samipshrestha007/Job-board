const express = require('express');
const { protect } = require('../middleware/auth');
const {
  getJobs,
  postJob,
  applyJob,
  getEmployerJobs,
  deleteJob,
  updateJob
} = require('../controllers/jobController');


const router = express.Router();
router.get('/employer/:employerId', protect, getEmployerJobs);
router.delete('/:id', protect, deleteJob);
router.get('/', getJobs);
router.post('/', protect, postJob);
router.post('/:jobId/apply', protect, applyJob);
router.put('/:id', protect, updateJob);


module.exports = router;
