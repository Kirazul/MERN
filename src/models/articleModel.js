// =============================================================================
// src/models/articleModel.js — Modèle Article (couche "M" du MVC, TP3)
// Décrit la structure et les règles de validation d'un article dans MongoDB.
// Chaque article est lié à son auteur (User) par une référence ObjectId.
// =============================================================================

// --- Imports ---
const mongoose = require('mongoose');

// --- Schéma ---
// [NOTION: Mongoose Schema] (TP3) Le schéma impose une structure et des validations à une collection MongoDB qui, par nature, n'en a pas.
const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      // [NOTION: Validateurs Mongoose] (TP3) required/trim/min/max… sont vérifiés à l'enregistrement ; un échec lève une ValidationError.
      required: [true, 'Le titre est obligatoire'],
      trim: true
    },
    content: {
      type: String,
      required: [true, 'Le contenu est obligatoire']
    },
    // [NOTION: ref] (TP3) Stocke seulement l'ObjectId de l'auteur et indique le modèle 'User' cible : c'est ce qui permet populate().
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, "L'auteur (authorId) est obligatoire"]
    }
  },
  // [NOTION: timestamps] (TP3) Ajoute et maintient automatiquement createdAt et updatedAt.
  { timestamps: true }
);

// --- Modèle ---
// [NOTION: mongoose.model] (TP3) Compile le schéma en modèle 'Article' (collection "articles") exposant find, create, findById…
module.exports = mongoose.model('Article', articleSchema);
