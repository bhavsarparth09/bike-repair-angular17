const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({

  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  booking_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "booking"
  },

  message: {
    type: String,
    required: true
  },

  type: {
    type: String,
    default: "booking_update"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Notification", notificationSchema);