const mongoose = require('mongoose');
const taskSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: [true, 'Task title is required'], trim: true, maxlength: [100, 'Title cannot exceed 100 characters'] },
  description: { type: String, trim: true, maxlength: [1000, 'Description cannot exceed 1000 characters'], default: '' },
  isCompleted: { type: Boolean, default: false },
  dueDate: { type: Date, default: null }
}, { timestamps: true });
module.exports = mongoose.model('Task', taskSchema);
