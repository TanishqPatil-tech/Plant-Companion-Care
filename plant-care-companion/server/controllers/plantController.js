const Plant = require('../models/Plant');

const getPlants = async (req, res) => {
  try {
    const plants = await Plant.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(plants);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getPlantById = async (req, res) => {
  try {
    const plant = await Plant.findOne({ _id: req.params.id, userId: req.user.id });
    if (!plant) return res.status(404).json({ message: 'Plant not found' });
    res.json(plant);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createPlant = async (req, res) => {
  const { name, species, photoUrl, wateringFrequency, notes } = req.body;
  try {
    const plant = await Plant.create({
      userId: req.user.id,
      name, species, photoUrl, wateringFrequency, notes,
    });
    res.status(201).json(plant);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updatePlant = async (req, res) => {
  try {
    const plant = await Plant.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );
    if (!plant) return res.status(404).json({ message: 'Plant not found' });
    res.json(plant);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deletePlant = async (req, res) => {
  try {
    const plant = await Plant.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!plant) return res.status(404).json({ message: 'Plant not found' });
    res.json({ message: 'Plant deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getPlants, getPlantById, createPlant, updatePlant, deletePlant };
