const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getPlants, getPlantById, createPlant, updatePlant, deletePlant } = require('../controllers/plantController');

router.get('/', protect, getPlants);
router.get('/:id', protect, getPlantById);
router.post('/', protect, createPlant);
router.put('/:id', protect, updatePlant);
router.delete('/:id', protect, deletePlant);

module.exports = router;
