const mongoose = require('mongoose');

const paiementSchema = new mongoose.Schema({
  commandeId: { type: String, required: true },
  utilisateurId: { type: String, required: true },
  montant: { type: Number, required: true },
  methode: {
    type: String,
    enum: ['carte', 'paypal', 'virement'],
    required: true
  },
  statut: {
    type: String,
    enum: ['en_attente', 'accepte', 'refuse'],
    default: 'en_attente'
  },
  reference: { type: String, unique: true }
}, { timestamps: true });

module.exports = mongoose.model('Paiement', paiementSchema);