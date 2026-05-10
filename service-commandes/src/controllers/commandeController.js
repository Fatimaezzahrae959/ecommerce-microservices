const Commande = require('../models/Commande');

exports.creerCommande = async (req, res) => {
  try {
    const { produits, adresseLivraison } = req.body;
    const utilisateurId = req.headers['x-user-id'];

    const total = produits.reduce((sum, p) => sum + (p.prix * p.quantite), 0);

    const commande = await Commande.create({
      utilisateurId,
      produits,
      total,
      adresseLivraison
    });

    res.status(201).json({ message: 'Commande créée', commande });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
  }
};

exports.mesCommandes = async (req, res) => {
  try {
    const utilisateurId = req.headers['x-user-id'];
    const commandes = await Commande.find({ utilisateurId });
    res.json(commandes);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.mettreAJourStatut = async (req, res) => {
  try {
    const commande = await Commande.findByIdAndUpdate(
      req.params.id,
      { statut: req.body.statut },
      { new: true }
    );
    res.json({ message: 'Statut mis à jour', commande });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};