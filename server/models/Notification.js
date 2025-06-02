const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  user:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },   // recipient
  from:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },   // actor
  type:     { type: String, enum: ['applyJob','applyEmployee'], required: true },
  job:      { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },                    // for job applies
  message:  { type: String, required: true },
  read:     { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
