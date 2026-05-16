const Table = require('../models/Table');

// @desc    Get all tables
// @route   GET /api/tables
const getAllTables = async (req, res) => {
  try {
    const { location, isAvailable } = req.query;
    const filter = {};

    if (location) filter.location = location;
    if (isAvailable !== undefined) filter.isAvailable = isAvailable === 'true';

    const tables = await Table.find(filter).sort({ tableNumber: 1 });
    res.json({ success: true, count: tables.length, tables });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get table by ID
// @route   GET /api/tables/:id
const getTableById = async (req, res) => {
  try {
    const table = await Table.findById(req.params.id);
    if (!table) {
      return res.status(404).json({ success: false, message: 'Table not found' });
    }
    res.json({ success: true, table });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Create table (admin)
// @route   POST /api/tables
const createTable = async (req, res) => {
  try {
    const table = await Table.create(req.body);
    res.status(201).json({ success: true, table });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Update table (admin)
// @route   PUT /api/tables/:id
const updateTable = async (req, res) => {
  try {
    const table = await Table.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!table) {
      return res.status(404).json({ success: false, message: 'Table not found' });
    }
    res.json({ success: true, table });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Delete table (admin)
// @route   DELETE /api/tables/:id
const deleteTable = async (req, res) => {
  try {
    const table = await Table.findByIdAndDelete(req.params.id);
    if (!table) {
      return res.status(404).json({ success: false, message: 'Table not found' });
    }
    res.json({ success: true, message: 'Table deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getAllTables,
  getTableById,
  createTable,
  updateTable,
  deleteTable,
};
