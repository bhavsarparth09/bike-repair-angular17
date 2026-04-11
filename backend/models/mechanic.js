const mongoose = require("mongoose");

const mechanicSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    experience: String, 
    address: String,
    password: String
});

module.exports = mongoose.models.Mechanic || mongoose.model("Mechanic", mechanicSchema);