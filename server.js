// =============================================================================
// server.js — Point d'entrée de l'API (TP1 → TP4)
// Crée l'application Express, branche les middlewares globaux et monte les
// routeurs (architecture SoC : server → routers → controllers → models).
// Démarre l'écoute HTTP uniquement APRÈS la connexion MongoDB (TP3).
// =============================================================================

// --- Réseau / DNS ---
// [NOTION: dns.setServers] (TP3) Force les DNS publics de Google : certains DNS (box, réseau école) ne résolvent pas les enregistrements SRV de l'URI mongodb+srv:// d'Atlas.
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

// --- Imports ---
// [NOTION: CommonJS require] (TP1) require() charge un module ; chaque fichier exporte via module.exports.
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./src/config/db');
const articleRoutes = require('./routers/articleRoutes');
const userRoutes = require('./routers/userRoutes');
const authRoutes = require('./routers/authRoutes');

// --- Configuration ---
// [NOTION: dotenv] (TP3) Charge le fichier .env dans process.env : les secrets (MONGODB_URI, JWT_SECRET) ne sont jamais écrits en dur dans le code.
dotenv.config();

// [NOTION: Express app] (TP1) express() crée l'application qui reçoit les requêtes HTTP et les fait passer dans la chaîne de middlewares.
const app = express();
const PORT = process.env.PORT || 3000; // port du .env, sinon 3000 par défaut

// --- Middlewares globaux ---
// [NOTION: express.json] (TP2) Parse le corps JSON des requêtes et le place dans req.body ; sans lui req.body est undefined.
app.use(express.json());

// --- Montage des routeurs ---
// [NOTION: Montage routeur] (TP2) app.use(prefixe, router) : toutes les routes du routeur sont préfixées (ex. '/' du routeur → /api/articles).
app.use('/api/auth', authRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/users', userRoutes);

// --- Route d'accueil ---
// [NOTION: Route GET] (TP1) Associe une méthode HTTP + un chemin à un handler (req, res) ; res.send renvoie une réponse texte.
app.get('/', (req, res) => {
  res.send('Bienvenue sur l’API de mon blog !');
});

// --- Démarrage ---
// [NOTION: connectDB avant listen] (TP3) On attend la connexion MongoDB avant d'écouter : sinon l'API accepterait des requêtes sans base disponible.
(async () => {
  try {
    await connectDB(process.env.MONGODB_URI);

    // [NOTION: app.listen] (TP1) Ouvre le port HTTP ; le callback s'exécute une fois le serveur prêt.
    app.listen(PORT, () => {
      console.log(`Serveur MERN en écoute sur http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Erreur critique de démarrage du serveur :', err.message);
    process.exit(1); // arrêt volontaire : inutile de tourner sans base
  }
})();
