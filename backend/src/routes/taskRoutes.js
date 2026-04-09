const express = require('express');
const router = express.Router();
const { getTasks, getTasksByStudent, createTask, updateTask, markTaskComplete, deleteTask } = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect); // All task routes protected

router.route('/').get(getTasks).post(createTask);
router.get('/student/:studentId', getTasksByStudent);
router.route('/:id').put(updateTask).delete(deleteTask);
router.patch('/:id/complete', markTaskComplete);

module.exports = router;
