const express = require('express');
const router = express.Router();
const userController = require('../controller/userControllers');

// Register
router.post('/registration', userController.registerUser);

// Get all users
router.get('/', userController.getAllUsers);

// Delete user
router.delete('/:id', userController.deleteUser);

module.exports = router;