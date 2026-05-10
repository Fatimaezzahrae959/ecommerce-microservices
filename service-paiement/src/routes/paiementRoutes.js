const express = require('express');
const router = express.Router();
const paiementController = require('../controllers/paiementController');

router.post('/', paiementController.initierPaiement);
router.get('/:id', paiementController.statutPaiement);

module.exports = router;