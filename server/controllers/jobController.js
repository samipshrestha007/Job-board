// server/controllers/jobController.js

const Job          = require('../models/Job');
const User         = require('../models/User');
const Notification = require('../models/Notification');

/**
 * GET /api/jobs
 * Public: list all jobs, including poster's name
 */
async function getJobs(req, res) {
  try {
    const jobs = await Job.find()
      .populate('poster', 'name');  // include the employer’s name
    return res.json(jobs);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

/**
 * POST /api/jobs
 * Protected: create a new job with salary and poster
 */
async function postJob(req, res) {
  try {
    const { title, description, company, location, contact, salary } = req.body;

    // Validate required salary
    if (salary == null || isNaN(salary)) {
      return res.status(400).json({ error: 'Salary is required and must be a number' });
    }

    const job = await Job.create({
      title,
      description,
      company,
      location,
      contact,
      salary: Number(salary),
      poster: req.user.id
    });

    return res.status(201).json(job);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

/**
 * POST /api/jobs/:jobId/apply
 * Protected: job-seeker applies to a job; notifies the poster
 */
async function applyJob(req, res) {
  try {
    const applicantId = req.user.id;
    const jobId       = req.params.jobId;

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    const applicant = await User.findById(applicantId);
    if (!applicant) {
      return res.status(404).json({ error: 'Applicant not found' });
    }

    const message = `${applicant.name} applied to your job "${job.title}"`;

    await Notification.create({
      user:    job.poster,    // who receives the notification
      from:    applicantId,
      type:    'applyJob',
      job:     jobId,
      message
    });

    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = {
  getJobs,
  postJob,
  applyJob
};
