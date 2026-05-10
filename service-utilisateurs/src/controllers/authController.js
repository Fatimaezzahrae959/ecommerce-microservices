const Utilisateur = require('../models/Utilisateur');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// INSCRIPTION
exports.inscription = async (req, res) => {
  try {
    const { nom, email, motDePasse } = req.body;

    // Vérifier si l'email existe déjà
    const existeDeja = await Utilisateur.findOne({ email });
    if (existeDeja) {
      return res.status(400).json({ message: 'Email déjà utilisé' });
    }

    // Hasher le mot de passe
    const hash = await bcrypt.hash(motDePasse, 10);

    // Créer l'utilisateur
    const utilisateur = await Utilisateur.create({ nom, email, motDePasse: hash });

    res.status(201).json({
      message: 'Inscription réussie',
      utilisateur: { id: utilisateur._id, nom, email }
    });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
  }
};

// CONNEXION
exports.connexion = async (req, res) => {
  try {
    const { email, motDePasse } = req.body;

    // Chercher l'utilisateur
    const utilisateur = await Utilisateur.findOne({ email });
    if (!utilisateur) {
      return res.status(404).json({ message: 'Utilisateur introuvable' });
    }

    // Vérifier le mot de passe
    const valide = await bcrypt.compare(motDePasse, utilisateur.motDePasse);
    if (!valide) {
      return res.status(401).json({ message: 'Mot de passe incorrect' });
    }

    // Générer le token JWT
    const token = jwt.sign(
      { id: utilisateur._id, email: utilisateur.email, role: utilisateur.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Connexion réussie',
      token,
      utilisateur: { id: utilisateur._id, nom: utilisateur.nom, email }
    });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
  }
};

// PROFIL
exports.profil = async (req, res) => {
  try {
    const utilisateur = await Utilisateur.findById(req.utilisateur.id).select('-motDePasse');
    res.json(utilisateur);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};