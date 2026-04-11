//import mongoose
const mongoose = require('mongoose');
//connect to the database 
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);//connect to the mongodb
    console.log('MongoDB Connected');
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
