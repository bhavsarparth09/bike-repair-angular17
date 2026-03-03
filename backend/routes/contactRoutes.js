const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const authMiddleware = require('../middleware/authmiddleware');

// Public
router.post('/', contactController.createContactMessage);

// Admin
router.get('/', authMiddleware, contactController.getAllContactMessages);
router.put('/:id/read', authMiddleware, contactController.markMessageAsRead);
router.delete('/:id', authMiddleware, contactController.deleteContactMessage);

module.exports = router;