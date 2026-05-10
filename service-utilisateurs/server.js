const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./src/routes/authRoutes');

const app = express();
app.use(express.json());
app.use(cors());

// Connexion MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log(' MongoDB connecté - Service Utilisateurs'))
  .catch(err => console.error(' Erreur MongoDB:', err));

// Routes
app.use('/api/auth', authRoutes);

// Route de test
app.get('/health', (req, res) => {
  res.json({ service: 'utilisateurs', status: 'OK' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(` Service Utilisateurs lancé sur le port ${PORT}`));