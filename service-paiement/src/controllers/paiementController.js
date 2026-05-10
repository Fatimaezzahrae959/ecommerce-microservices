const Paiement = require('../models/Paiement');

// Générer une référence unique
const genererReference = () => 'PAY-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();

exports.initierPaiement = async (req, res) => {
  try {
    const { commandeId, montant, methode } = req.body;
    const utilisateurId = req.headers['x-user-id'];

    // Simulation : 90% de chance de succès
    const succes = Math.random() > 0.1;

    const paiement = await Paiement.create({
      commandeId,
      utilisateurId,
      montant,
      methode,
      statut: succes ? 'accepte' : 'refuse',
      reference: genererReference()
    });

    res.status(201).json({
      message: succes ? 'Paiement accepté' : 'Paiement refusé',
      paiement
    });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
  }
};

exports.statutPaiement = async (req, res) => {
  try {
    const paiement = await Paiement.findById(req.params.id);
    if (!paiement) return res.status(404).json({ message: 'Paiement introuvable' });
    res.json(paiement);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};