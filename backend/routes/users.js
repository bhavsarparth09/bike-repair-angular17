const express = require('express');
const router = express.Router();
const userController = require('../controllers/userControllers');
const authMiddleware = require('../middleware/authmiddleware');
// Register
router.post('/registration', userController.registerUser);

// Get all users
router.get('/', userController.getAllUsers);
//Get Profile
router.get('/profile', authMiddleware, userController.getProfile);
//Update Profile
router.put('/profile', authMiddleware, userController.updateProfile);
//Forgot/Reset Password
router.post('/forgotpassword', userController.forgotPassword);
router.post('/resetpassword', userController.resetPassword);
// Delete user
router.delete('/:id', userController.deleteUser);
// Login
router.post('/login', userController.loginUser);
router.get('/', authMiddleware, userController.getAllUsers);
module.exports = router;