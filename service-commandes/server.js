const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const commandeRoutes = require('./src/routes/commandeRoutes');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connecté - Service Commandes'))
  .catch(err => console.error('❌ Erreur MongoDB:', err));

app.use('/api/commandes', commandeRoutes);

app.get('/health', (req, res) => {
  res.json({ service: 'commandes', status: 'OK' });
});

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => console.log(`🚀 Service Commandes lancé sur le port ${PORT}`));