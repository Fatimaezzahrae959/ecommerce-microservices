const express = require('express');
const router = express.Router();
const commandeController = require('../controllers/commandeController');

router.post('/', commandeController.creerCommande);
router.get('/', commandeController.mesCommandes);
router.put('/:id/statut', commandeController.mettreAJourStatut);

module.exports = router;