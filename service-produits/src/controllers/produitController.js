const Produit = require('../models/Produit');

// Lister tous les produits
exports.listerProduits = async (req, res) => {
  try {
    const { categorie, recherche } = req.query;
    let filtre = {};

    if (categorie) filtre.categorie = categorie;
    if (recherche) filtre.nom = { $regex: recherche, $options: 'i' };

    const produits = await Produit.find(filtre);
    res.json(produits);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Obtenir un produit par ID
exports.obtenirProduit = async (req, res) => {
  try {
    const produit = await Produit.findById(req.params.id);
    if (!produit) return res.status(404).json({ message: 'Produit introuvable' });
    res.json(produit);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Créer un produit
exports.creerProduit = async (req, res) => {
  try {
    const produit = await Produit.create(req.body);
    res.status(201).json({ message: 'Produit créé', produit });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
  }
};

// Modifier un produit
exports.modifierProduit = async (req, res) => {
  try {
    const produit = await Produit.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Produit modifié', produit });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Supprimer un produit
exports.supprimerProduit = async (req, res) => {
  try {
    await Produit.findByIdAndDelete(req.params.id);
    res.json({ message: 'Produit supprimé' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};