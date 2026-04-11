const express = require("express");
const router = express.Router();
const Notification = require("../models/notification");

const User = require("../models/users");
const Booking = require("../models/bookingmodels");
const Mechanic = require("../models/mechanic");


// DASHBOARD STATS
router.get("/dashboard/stats", async (req, res) => {

  try {

    const totalUsers = await User.countDocuments();

    const totalBookings = await Booking.countDocuments();

    const totalMechanics = await Mechanic.countDocuments();

    const revenueData = await Booking.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$service_price" }
        }
      }
    ]);

    const totalRevenue = revenueData.length > 0 ? revenueData[0].total : 0;

    res.json({
      totalUsers,
      totalBookings,
      totalMechanics,
      totalRevenue
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }

});


// ADMIN NOTIFICATIONS
router.get("/dashboard/notifications", async (req, res) => {

  try {

    const notifications = await Notification
      .find()
      .sort({ createdAt: -1 })
      .limit(10)
      .populate("user_id", "fname lname email");

    res.json(notifications);

  } catch (error) {

    res.status(500).json({ message: "Server error" });

  }

});

module.exports = router;