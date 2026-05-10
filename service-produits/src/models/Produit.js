const mongoose = require('mongoose');

const produitSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  description: { type: String, required: true },
  prix: { type: Number, required: true },
  categorie: { type: String, required: true },
  stock: { type: Number, default: 0 },
  image: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Produit', produitSchema);