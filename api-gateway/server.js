const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Middleware de vérification JWT
const verifierToken = (req, res, next) => {
  // Les routes publiques ne nécessitent pas de token
  const routesPubliques = ['/api/auth/inscription', '/api/auth/connexion', '/api/produits'];
  const estPublique = routesPubliques.some(route => req.path.startsWith(route) && req.method === 'GET')
                   || req.path === '/api/auth/inscription'
                   || req.path === '/api/auth/connexion';

  if (estPublique) return next();

  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Token requis' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.headers['x-user-id'] = decoded.id;
    req.headers['x-user-email'] = decoded.email;
    next();
  } catch {
    res.status(401).json({ message: 'Token invalide' });
  }
};

app.use(verifierToken);

// Redirection vers les services
app.use('/api/auth', createProxyMiddleware({
  target: 'http://service-utilisateurs:3001',
  changeOrigin: true
}));

app.use('/api/produits', createProxyMiddleware({
  target: 'http://service-produits:3002',
  changeOrigin: true,
  pathRewrite: { '^/api/produits': '/api/produits' }
}));

app.use('/api/commandes', createProxyMiddleware({
  target: 'http://service-commandes:3003',
  changeOrigin: true
}));

app.use('/api/paiements', createProxyMiddleware({
  target: 'http://service-paiement:3004',
  changeOrigin: true
}));

// Route de santé
app.get('/health', (req, res) => {
  res.json({ gateway: 'OK', timestamp: new Date() });
});

app.listen(3000, () => console.log('🌐 API Gateway lancée sur le port 3000'));