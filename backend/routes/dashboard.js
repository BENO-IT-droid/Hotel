const express = require('express');
const router = express.Router();
const { getDashboardStats } = require('../controllers/reservationController');
const { protect, isAdmin } = require('../middleware/auth');

router.get('/stats', protect, isAdmin, getDashboardStats);

module.exports = router;
