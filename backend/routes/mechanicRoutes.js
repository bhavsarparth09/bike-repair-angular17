const express = require("express");
const router = express.Router();
const Mechanic = require("../models/mechanic");
const mechanicController = require("../controllers/mechanicController");


// REGISTER MECHANIC
router.post("/", mechanicController.registerMechanic);


// GET all mechanics
router.get("/", async (req, res) => {
  try {
    const mechanics = await Mechanic.find();
    res.json(mechanics);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// DELETE mechanic
router.delete("/:id", async (req, res) => {
  try {
    await Mechanic.findByIdAndDelete(req.params.id);
    res.json({ message: "Mechanic deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;