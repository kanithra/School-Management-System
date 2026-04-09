const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  dueDate: { type: Date },
  status: { type: String, enum: ['pending', 'completed'], default: 'pending' },
  subject: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);
