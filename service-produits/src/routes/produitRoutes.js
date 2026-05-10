const express = require('express');
const router = express.Router();
const produitController = require('../controllers/produitController');

router.get('/', produitController.listerProduits);
router.get('/:id', produitController.obtenirProduit);
router.post('/', produitController.creerProduit);
router.put('/:id', produitController.modifierProduit);
router.delete('/:id', produitController.supprimerProduit);

module.exports = router;