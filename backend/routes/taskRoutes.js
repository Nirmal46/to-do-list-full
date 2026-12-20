const router = require('express').Router();
const mongoose = require('mongoose');
const Task = require('../models/Task');
const allowed = ['title', 'description', 'isCompleted', 'dueDate'];
function validate(data, update = false) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return 'Please provide valid task information.';
  const keys = Object.keys(data);
  if (!keys.length || keys.some(k => !allowed.includes(k))) return 'Please provide valid task fields.';
  if (!update && !('title' in data)) return 'Task title is required.';
  if ('title' in data && (typeof data.title !== 'string' || !data.title.trim() || data.title.trim().length > 100)) return 'Title is required and must not exceed 100 characters.';
  if ('description' in data && (typeof data.description !== 'string' || data.description.length > 1000)) return 'Description must be a string of at most 1000 characters.';
  if ('isCompleted' in data && typeof data.isCompleted !== 'boolean') return 'isCompleted must be true or false.';
  if ('dueDate' in data && data.dueDate !== null && (typeof data.dueDate !== 'string' || !data.dueDate.trim() || Number.isNaN(Date.parse(data.dueDate)))) return 'Please provide a valid due date.';
  return null;
}
router.get('/', async (req, res, next) => { try { const filter = { user: req.user._id }; if (req.query.completed !== undefined) { if (!['true','false'].includes(req.query.completed)) return res.status(400).json({ message: 'completed must be true or false.' }); filter.isCompleted = req.query.completed === 'true'; } res.json(await Task.find(filter).sort({ createdAt: -1 })); } catch (e) { next(e); } });
router.post('/', async (req, res, next) => { try { const error = validate(req.body); if (error) return res.status(400).json({ message: error }); const task = await Task.create({ ...req.body, user: req.user._id }); res.status(201).json(task); } catch (e) { next(e); } });
router.get('/:id', async (req, res, next) => { try { if (!mongoose.isObjectIdOrHexString(req.params.id)) return res.status(400).json({ message: 'Invalid task ID.' }); const task = await Task.findOne({ _id: req.params.id, user: req.user._id }); if (!task) return res.status(404).json({ message: 'Task not found.' }); res.json(task); } catch (e) { next(e); } });
router.patch('/:id', async (req, res, next) => { try { if (!mongoose.isObjectIdOrHexString(req.params.id)) return res.status(400).json({ message: 'Invalid task ID.' }); const error = validate(req.body, true); if (error) return res.status(400).json({ message: error }); const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, req.body, { new: true, runValidators: true }); if (!task) return res.status(404).json({ message: 'Task not found.' }); res.json(task); } catch (e) { next(e); } });
router.delete('/:id', async (req, res, next) => { try { if (!mongoose.isObjectIdOrHexString(req.params.id)) return res.status(400).json({ message: 'Invalid task ID.' }); const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id }); if (!task) return res.status(404).json({ message: 'Task not found.' }); res.json({ message: 'Task deleted successfully.', task }); } catch (e) { next(e); } });
module.exports = router;
