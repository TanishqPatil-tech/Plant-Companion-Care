const CareLog = require('../models/CareLog');

const getLogs = async (req, res) => {
  try {
    const logs = await CareLog.find({ plantId: req.params.plantId, userId: req.user.id })
      .sort({ date: -1 });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createLog = async (req, res) => {
  const { plantId, type, date, notes } = req.body;
  try {
    const log = await CareLog.create({ plantId, userId: req.user.id, type, date, notes });
    res.status(201).json(log);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteLog = async (req, res) => {
  try {
    const log = await CareLog.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!log) return res.status(404).json({ message: 'Log not found' });
    res.json({ message: 'Log deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getLogs, createLog, deleteLog };
