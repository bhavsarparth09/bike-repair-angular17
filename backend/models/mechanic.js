const mongoose = require("mongoose");

const mechanicSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    experience: String,
    specialization: String,
    garage: String,
    address: String,
    password: String
});

module.exports = mongoose.model("Mechanic", mechanicSchema);