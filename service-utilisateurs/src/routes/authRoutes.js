const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/inscription', authController.inscription);
router.post('/connexion', authController.connexion);
router.get('/profil', authMiddleware, authController.profil);

module.exports = router;