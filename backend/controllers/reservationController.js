const Reservation = require('../models/Reservation');
const Room = require('../models/Room');
const Table = require('../models/Table');
const User = require('../models/User');

// @desc    Create reservation
// @route   POST /api/reservations
const createReservation = async (req, res) => {
  try {
    const {
      type,
      room,
      table,
      checkIn,
      checkOut,
      date,
      timeSlot,
      guests,
      specialRequests,
    } = req.body;

    let totalPrice = 0;

    if (type === 'room') {
      if (!room || !checkIn || !checkOut) {
        return res.status(400).json({
          success: false,
          message: 'Room, checkIn and checkOut are required for room reservations',
        });
      }

      const roomDoc = await Room.findById(room);
      if (!roomDoc) {
        return res.status(404).json({ success: false, message: 'Room not found' });
      }

      const checkInDate = new Date(checkIn);
      const checkOutDate = new Date(checkOut);

      if (checkInDate >= checkOutDate) {
        return res.status(400).json({
          success: false,
          message: 'Check-out must be after check-in',
        });
      }

      if (checkInDate < new Date()) {
        return res.status(400).json({
          success: false,
          message: 'Check-in date cannot be in the past',
        });
      }

      // Check for conflicts
      const conflict = await Reservation.findOne({
        room,
        status: { $in: ['pending', 'confirmed'] },
        $or: [{ checkIn: { $lt: checkOutDate }, checkOut: { $gt: checkInDate } }],
      });

      if (conflict) {
        return res.status(400).json({
          success: false,
          message: 'Room is not available for the selected dates',
        });
      }

      const nights = Math.ceil(
        (checkOutDate - checkInDate) / (1000 * 60 * 60 * 24)
      );
      totalPrice = nights * roomDoc.price;
    } else if (type === 'table') {
      if (!table || !date || !timeSlot) {
        return res.status(400).json({
          success: false,
          message: 'Table, date and timeSlot are required for table reservations',
        });
      }

      const tableDoc = await Table.findById(table);
      if (!tableDoc) {
        return res.status(404).json({ success: false, message: 'Table not found' });
      }

      const reservationDate = new Date(date);
      if (reservationDate < new Date(new Date().setHours(0, 0, 0, 0))) {
        return res.status(400).json({
          success: false,
          message: 'Reservation date cannot be in the past',
        });
      }

      // Check for conflicts
      const conflict = await Reservation.findOne({
        table,
        date: reservationDate,
        timeSlot,
        status: { $in: ['pending', 'confirmed'] },
      });

      if (conflict) {
        return res.status(400).json({
          success: false,
          message: 'Table is already reserved for this time slot',
        });
      }

      totalPrice = 0; // Table reservations are free (or set a fixed price)
    } else {
      return res.status(400).json({ success: false, message: 'Invalid reservation type' });
    }

    const reservation = await Reservation.create({
      user: req.user._id,
      type,
      room: type === 'room' ? room : null,
      table: type === 'table' ? table : null,
      checkIn: type === 'room' ? checkIn : null,
      checkOut: type === 'room' ? checkOut : null,
      date: type === 'table' ? date : null,
      timeSlot: type === 'table' ? timeSlot : null,
      guests,
      totalPrice,
      specialRequests,
    });

    await reservation.populate([
      { path: 'user', select: 'name email' },
      { path: 'room' },
      { path: 'table' },
    ]);

    res.status(201).json({ success: true, reservation });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get current user's reservations
// @route   GET /api/reservations/my
const getUserReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({ user: req.user._id })
      .populate('room', 'roomNumber type price images')
      .populate('table', 'tableNumber location capacity')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: reservations.length, reservations });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get all reservations (admin)
// @route   GET /api/reservations
const getAllReservations = async (req, res) => {
  try {
    const { status, type } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (type) filter.type = type;

    const reservations = await Reservation.find(filter)
      .populate('user', 'name email phone')
      .populate('room', 'roomNumber type price')
      .populate('table', 'tableNumber location capacity')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: reservations.length, reservations });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get reservation by ID
// @route   GET /api/reservations/:id
const getReservationById = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('room')
      .populate('table');

    if (!reservation) {
      return res.status(404).json({ success: false, message: 'Reservation not found' });
    }

    // Only admin or the owner can view
    if (
      req.user.role !== 'admin' &&
      reservation.user._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    res.json({ success: true, reservation });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Update reservation status (admin)
// @route   PUT /api/reservations/:id/status
const updateReservationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
      .populate('user', 'name email')
      .populate('room', 'roomNumber type')
      .populate('table', 'tableNumber location');

    if (!reservation) {
      return res.status(404).json({ success: false, message: 'Reservation not found' });
    }

    res.json({ success: true, reservation });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Cancel reservation (user)
// @route   DELETE /api/reservations/:id
const cancelReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);

    if (!reservation) {
      return res.status(404).json({ success: false, message: 'Reservation not found' });
    }

    // Only owner or admin can cancel
    if (
      req.user.role !== 'admin' &&
      reservation.user.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    if (reservation.status !== 'pending' && req.user.role !== 'admin') {
      return res.status(400).json({
        success: false,
        message: 'Only pending reservations can be cancelled',
      });
    }

    reservation.status = 'cancelled';
    await reservation.save();

    res.json({ success: true, message: 'Reservation cancelled', reservation });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get dashboard stats (admin)
// @route   GET /api/dashboard/stats
const getDashboardStats = async (req, res) => {
  try {
    const totalRooms = await Room.countDocuments();
    const totalTables = await Table.countDocuments();
    const totalReservations = await Reservation.countDocuments();
    const totalUsers = await User.countDocuments({ role: 'user' });

    const reservationsByStatus = await Reservation.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const revenueData = await Reservation.aggregate([
      { $match: { status: { $in: ['confirmed', 'completed'] } } },
      { $group: { _id: null, totalRevenue: { $sum: '$totalPrice' } } },
    ]);

    const totalRevenue = revenueData.length > 0 ? revenueData[0].totalRevenue : 0;

    const recentReservations = await Reservation.find()
      .populate('user', 'name email')
      .populate('room', 'roomNumber type')
      .populate('table', 'tableNumber location')
      .sort({ createdAt: -1 })
      .limit(10);

    // Monthly revenue for last 6 months
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyRevenue = await Reservation.aggregate([
      {
        $match: {
          status: { $in: ['confirmed', 'completed'] },
          createdAt: { $gte: sixMonthsAgo },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          revenue: { $sum: '$totalPrice' },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    res.json({
      success: true,
      stats: {
        totalRooms,
        totalTables,
        totalReservations,
        totalUsers,
        totalRevenue,
        reservationsByStatus,
        recentReservations,
        monthlyRevenue,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  createReservation,
  getUserReservations,
  getAllReservations,
  getReservationById,
  updateReservationStatus,
  cancelReservation,
  getDashboardStats,
};
