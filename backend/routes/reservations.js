const express = require('express');
const router = express.Router();
const {
  createReservation,
  getUserReservations,
  getAllReservations,
  getReservationById,
  updateReservationStatus,
  cancelReservation,
} = require('../controllers/reservationController');
const { protect, isAdmin } = require('../middleware/auth');

router.post('/', protect, createReservation);
router.get('/my', protect, getUserReservations);
router.get('/', protect, isAdmin, getAllReservations);
router.get('/:id', protect, getReservationById);
router.put('/:id/status', protect, isAdmin, updateReservationStatus);
router.delete('/:id', protect, cancelReservation);

module.exports = router;
