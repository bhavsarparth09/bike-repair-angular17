const express = require('express');
const router = express.Router();

const bookingController = require('../controllers/bookingController');
const authMiddleware = require('../middleware/authMiddleware');

// Create booking
router.post('/', authMiddleware, bookingController.createBooking);

// Get logged-in user's bookings
router.get('/my-bookings', authMiddleware, bookingController.getUserBookings);

router.get('/recent-bookings', authMiddleware, bookingController.getRecentBookings);
router.get('/all', authMiddleware, bookingController.getAllBookings);

router.put('/edit/:id', authMiddleware, bookingController.editBooking);
router.delete('/delete/:id', authMiddleware, bookingController.deleteBooking);
router.put('/status/:id', authMiddleware, bookingController.updateBookingStatus);
router.put('/assign-mechanic/:id', authMiddleware, bookingController.assignMechanic);
module.exports = router;
