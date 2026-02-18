const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  service: String,
  date: String,
  status: String
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);