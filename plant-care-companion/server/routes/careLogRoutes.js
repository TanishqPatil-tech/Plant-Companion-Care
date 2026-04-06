const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getLogs, createLog, deleteLog } = require('../controllers/careLogController');

router.get('/:plantId', protect, getLogs);
router.post('/', protect, createLog);
router.delete('/:id', protect, deleteLog);

module.exports = router;
