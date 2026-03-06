const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/dbConnection');

dotenv.config();
connectDB();

const app = express();

/* ✅ CORS */
app.use(cors({
  origin: 'http://localhost:4200',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

/* ✅ JSON BODY PARSER */
app.use(express.json());

/* ✅ IMPORT ROUTES */
const mechanicRoutes = require('./routes/mechanicRoutes');

/* ✅ ROUTES */
app.use('/api/users', require('./routes/users'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/contact', require('./routes/contactRoutes'));
app.use('/api/mechanics', mechanicRoutes);   // now it will work

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});