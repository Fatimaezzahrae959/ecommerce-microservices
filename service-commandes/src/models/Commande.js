const mongoose = require('mongoose');

const commandeSchema = new mongoose.Schema({
  utilisateurId: { type: String, required: true },
  produits: [{
    produitId: String,
    nom: String,
    prix: Number,
    quantite: Number
  }],
  total: { type: Number, required: true },
  statut: {
    type: String,
    enum: ['en_attente', 'confirmee', 'expediee', 'livree', 'annulee'],
    default: 'en_attente'
  },
  adresseLivraison: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Commande', commandeSchema);