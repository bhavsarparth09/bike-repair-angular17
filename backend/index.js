//import paackages 
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

//import config(database)
const connectDB = require('./config/dbConnection');
dotenv.config();
connectDB();

//create express app
const app = express();

//middleware
//cors
app.use(cors({
  origin: 'http://localhost:4200',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

//json body parser
app.use(express.json());

//imports all routes
const mechanicRoutes = require('./routes/mechanicRoutes');
const contactRoutes = require('./routes/contactRoutes');
const dashboardRoutes = require("./routes/dashboard");
const notificationRoutes = require('./routes/notificationRoutes');
//ROUTES
app.use('/api/notifications', notificationRoutes);
app.use('/api/users', require('./routes/users'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/contact', require('./routes/contactRoutes'));
app.use('/api/mechanics', mechanicRoutes); 
app.use("/api", dashboardRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});