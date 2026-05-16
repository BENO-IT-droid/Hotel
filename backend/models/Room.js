const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  roomNumber: {
    type: String,
    required: [true, 'Room number is required'],
    unique: true,
    trim: true,
  },
  type: {
    type: String,
    enum: ['single', 'double', 'suite', 'deluxe'],
    required: [true, 'Room type is required'],
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0,
  },
  capacity: {
    type: Number,
    required: [true, 'Capacity is required'],
    min: 1,
  },
  description: {
    type: String,
    default: '',
  },
  amenities: {
    type: [String],
    default: [],
  },
  images: {
    type: [String],
    default: [],
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  floor: {
    type: Number,
    default: 1,
  },
});

module.exports = mongoose.model('Room', roomSchema);
