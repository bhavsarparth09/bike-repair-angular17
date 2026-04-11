const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    booking_id: {
      type: String,
      required: true,
      unique: true
    },

    bike_brand: {
      type: String,
      required: true,
      trim: true
    },

    bike_model: {
      type: String,
      required: true,
      trim: true
    },

    bike_number: {
      type: String,
      required: true,
      uppercase: true,
      trim: true
    },
    service_type: {
      type: String,
      required: true,
      enum: [
        'General Service',
        'All-Over Service',
        'Customize Service'
      ]
    },

    service_price: {
      type: Number,
      required: true
    },

    custom_services: [
      {
        name: String,
        price: Number
      }
    ],
    problem_desc: {
      type: String,
      trim: true
    },

    time_slot: {
      type: String,
      required: true
      // example: "10:00 AM - 12:00 PM"
    },

    pickup_drop: {
      type: String,
      enum: ['Yes', 'No'],
      default: 'No'
    },

    booking_status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'],
      default: 'Pending'
    },

    payment_status: {
      type: String,
      enum: ['Pending', 'Paid', 'Failed'],
      default: 'Pending'
    },
    assigned_mechanic: {
  type: mongoose.Schema.Types.ObjectId,
  ref: 'Mechanic',
  default: null
},
  },
  
  {
    timestamps: true // 👈 createdAt & updatedAt automatically
  }
);

module.exports = mongoose.models.Booking || mongoose.model("Booking", bookingSchema);
