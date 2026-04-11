//import mongoose
const mongoose = require('mongoose');
//User schema
const userSchema = new mongoose.Schema({
  fname: {
    type: String,
    required: true
  },
  lname: {
    type: String,
    required: true
  },
  mnumber: {
    type: String,
    required: true
  },
  gender: {
    type: String,
    required: true
  },
  email: {
    type: String,
    unique: true,
    required: true
  },
  address: {
    type: String,
  },
  password: {
    type: String,
    required: true
  },

  // ROLE WITH ENUM
  role: {
    type: String,
    enum: ['user', 'admin'], 
    default: 'user'
  },

  otp: {
    type: String,
    default: null,
    select: false
  },
  otpExpiry: {
    type: Date,
    default: null
  }

}, { timestamps: true });

module.exports = mongoose.models.User || mongoose.model("User", userSchema);
