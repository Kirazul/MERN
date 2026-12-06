// =============================================================================
// src/config/db.js — Configuration de la connexion MongoDB (TP3)
// Isole la connexion à la base dans un module dédié (SoC) ; appelée par
// server.js avant app.listen().
// =============================================================================

// --- Imports ---
const mongoose = require('mongoose');

// --- Connexion ---
// [NOTION: connectDB] (TP3) Fonction async qui ouvre la connexion Mongoose ; elle lève une erreur que server.js attrape (try/catch) pour stopper le démarrage.
async function connectDB(uri) {
  // Garde-fou : URI absente = .env manquant ou mal nommé
  if (!uri) {
    throw new Error(
      "L'URI MongoDB est manquant dans les variables d'environnement (.env)"
    );
  }

  // [NOTION: async/await] (TP3) await suspend la fonction jusqu'à la résolution de la promesse de connexion.
  await mongoose.connect(uri, {
    autoIndex: true // crée les index déclarés dans les schémas (ex. unique sur email)
  });

  console.log('Connexion à MongoDB Atlas réussie avec succès !');
}

module.exports = connectDB;
