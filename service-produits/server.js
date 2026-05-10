const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const produitRoutes = require('./src/routes/produitRoutes');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connecté - Service Produits'))
  .catch(err => console.error('❌ Erreur MongoDB:', err));

app.use('/api/produits', produitRoutes);

app.get('/health', (req, res) => {
  res.json({ service: 'produits', status: 'OK' });
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`🚀 Service Produits lancé sur le port ${PORT}`));