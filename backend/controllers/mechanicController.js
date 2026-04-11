const Mechanic = require('../models/mechanic');


/* REGISTER MECHANIC */

exports.registerMechanic = async (req, res) => {

  try {

    console.log(req.body); // 👈 add this

    const mechanic = new Mechanic(req.body);

    await mechanic.save();

    res.status(201).json({
      message: "Mechanic registered successfully",
      mechanic
    });

  } catch (error) {

    console.log(error); // 👈 important

    res.status(500).json({
      message: error.message
    });

  }

};


/* GET ALL MECHANICS */

exports.getAllMechanics = async (req, res) => {

  try {

    const mechanics = await Mechanic.find()
      .select('name specialization experience');

    res.json(mechanics);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

};
exports.deleteMechanic = async (req, res) => {

  try {

    const id = req.params.id;

    await Mechanic.findByIdAndDelete(id);

    res.json({
      message: "Mechanic deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};