const Booking = require('../models/bookingmodels');

const generateBookingId = () => {
    return 'BK' + Date.now();
};

exports.createBooking = async (req, res) => {
    try {
        const {
            bikeCompany,
            bikeModel,
            bikeNumPlate,
            bikeService,
            remarks,
            date,
            pickupDrop,
            price,
            customServices
        } = req.body;

        const booking = new Booking({
            user_id: req.user.id,
            booking_id: generateBookingId(),

            bike_brand: bikeCompany,
            bike_model: bikeModel,
            bike_number: bikeNumPlate,

            service_type: bikeService,
            service_price: price || 0,
            custom_services: customServices || [],

            problem_desc: remarks,
            time_slot: date,
            pickup_drop: pickupDrop === 'yes' ? 'Yes' : 'No'
        });

        await booking.save();

        res.status(201).json({
            message: 'Booking created successfully',
            booking
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getUserBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user_id: req.user.id })
            .sort({ createdAt: -1 });

        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.editBooking = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            bike_brand,
            bike_model,
            service_type,
            service_price,
            time_slot
        } = req.body;

        // Convert service number → string
        let serviceValue;
        if (service_type == 1) {
            serviceValue = 'General Service';
        } else if (service_type == 2) {
            serviceValue = 'All-Over Service';
        }

        const booking = await Booking.findOneAndUpdate(
            { _id: id, user_id: req.user.id }, // 🔐 security check
            {
                bike_brand,
                bike_model,
                service_type: serviceValue,
                service_price,
                time_slot
            },
            { new: true }
        );

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found or unauthorized'
            });
        }

        res.json({
            message: 'Booking updated successfully',
            booking
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.deleteBooking = async (req, res) => {
    try {
        const { id } = req.params;

        const booking = await Booking.findOneAndDelete({
            _id: id,
            user_id: req.user.id
        });

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found or unauthorized'
            });
        }

        res.json({
            message: 'Booking deleted successfully'
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// ADMIN – Get recent bookings
exports.getRecentBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .sort({ createdAt: -1 })   // latest first
            .limit(5)                  // only 5 records
            .select('bike_brand bike_model bike_number service_type service_price booking_status createdAt')
            .populate('user_id', 'name email'); // optional

        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// ADMIN – Get all bookings with user info
exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .sort({ createdAt: -1 })
            .populate('user_id', 'fname lname')
            .select(
                'bike_brand bike_model bike_number service_type problem_desc booking_status createdAt'
            );

        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// ADMIN – update booking status
exports.updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatus = [
            'Pending',
            'Confirmed',
            'In Progress',
            'Completed',
            'Cancelled'
        ];

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { booking_status: status },
            { new: true }
        );

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        res.json({
            message: 'Status updated successfully',
            booking
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.assignMechanic = async (req, res) => {

  try {

    const { mechanicId } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { assigned_mechanic: mechanicId },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found"
      });
    }

    res.json({
      message: "Mechanic assigned successfully",
      booking
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

};
