const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const paiementRoutes = require('./src/routes/paiementRoutes');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connecté - Service Paiement'))
  .catch(err => console.error('❌ Erreur MongoDB:', err));

app.use('/api/paiements', paiementRoutes);

app.get('/health', (req, res) => {
  res.json({ service: 'paiement', status: 'OK' });
});

const PORT = process.env.PORT || 3004;
app.listen(PORT, () => console.log(`🚀 Service Paiement lancé sur le port ${PORT}`));