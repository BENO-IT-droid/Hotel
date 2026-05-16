const mongoose = require('mongoose');

const tableSchema = new mongoose.Schema({
  tableNumber: {
    type: String,
    required: [true, 'Table number is required'],
    unique: true,
    trim: true,
  },
  capacity: {
    type: Number,
    required: [true, 'Capacity is required'],
    min: 1,
  },
  location: {
    type: String,
    enum: ['indoor', 'outdoor', 'rooftop', 'bar'],
    required: [true, 'Location is required'],
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  description: {
    type: String,
    default: '',
  },
});

module.exports = mongoose.model('Table', tableSchema);
