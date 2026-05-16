const express = require('express');
const router = express.Router();
const {
  getAllTables,
  getTableById,
  createTable,
  updateTable,
  deleteTable,
} = require('../controllers/tableController');
const { protect, isAdmin } = require('../middleware/auth');

router.get('/', getAllTables);
router.get('/:id', getTableById);
router.post('/', protect, isAdmin, createTable);
router.put('/:id', protect, isAdmin, updateTable);
router.delete('/:id', protect, isAdmin, deleteTable);

module.exports = router;
