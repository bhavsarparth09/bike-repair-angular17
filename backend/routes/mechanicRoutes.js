const express = require("express");
const router = express.Router();
const Mechanic = require("../models/mechanic");

// GET all mechanics
router.get("/", async (req, res) => {
    const mechanics = await Mechanic.find();
    res.json(mechanics);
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