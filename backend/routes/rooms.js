const express = require('express');
const router = express.Router();
const {
  getAllRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
  checkAvailability,
} = require('../controllers/roomController');
const { protect, isAdmin } = require('../middleware/auth');

router.get('/', getAllRooms);
router.get('/:id', getRoomById);
router.get('/:id/availability', checkAvailability);
router.post('/', protect, isAdmin, createRoom);
router.put('/:id', protect, isAdmin, updateRoom);
router.delete('/:id', protect, isAdmin, deleteRoom);

module.exports = router;
