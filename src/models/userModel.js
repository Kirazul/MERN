// =============================================================================
// src/models/userModel.js — Modèle User (couche "M" du MVC, TP3 + TP4)
// Définit l'utilisateur : identité, mot de passe (stocké HACHÉ, TP4), rôle
// pour le RBAC (TP4) et champs de profil bio/phone (exercice S3).
// =============================================================================

// --- Imports ---
const mongoose = require('mongoose');

// --- Schéma ---
// [NOTION: Mongoose Schema] (TP3) Structure + règles de validation des documents de la collection "users".
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Le nom est obligatoire'],
      trim: true
    },
    email: {
      type: String,
      required: [true, "L’email est obligatoire"],
      // [NOTION: unique] (TP3) Crée un index unique en base (pas un validateur) : un doublon lève une erreur E11000.
      unique: true,
      lowercase: true, // normalise : "A@B.com" et "a@b.com" = même compte
      trim: true,
      // [NOTION: Validateurs Mongoose] (TP3) match = regex de format ; le message personnalisé est renvoyé dans la ValidationError.
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Format d’email invalide']
    },
    // [NOTION: Mot de passe haché] (TP4) Ce champ contient le hash bcrypt (60 caractères), jamais le mot de passe en clair.
    password: {
      type: String,
      required: [true, 'Le mot de passe est obligatoire'],
      minlength: [6, 'Le mot de passe doit comporter au moins 6 caracteres']
    },
    // [NOTION: RBAC] (TP4) Rôle limité par enum à 'user' ou 'admin' ; par défaut 'user'. Utilisé par adminOnly.
    role: {
      type: String,
      enum: {
        values: ['user', 'admin'],
        message: "{VALUE} n'est pas un role autorise"
      },
      default: 'user'
    },
    age: {
      type: Number,
      min: [4, "L’age minimum autorise est de 4 ans"]
    },
    // [NOTION: Validateurs Mongoose] (TP3) Exercice S3 : bio limitée à 200 caractères (maxlength), téléphone = exactement 8 chiffres (match).
    bio: {
      type: String,
      trim: true,
      maxlength: [200, 'La bio ne doit pas depasser 200 caracteres']
    },
    phone: {
      type: String,
      trim: true,
      match: [/^\d{8}$/, 'Le telephone doit contenir exactement 8 chiffres']
    }
  },
  // [NOTION: timestamps] (TP3) createdAt / updatedAt gérés automatiquement par Mongoose.
  { timestamps: true }
);

// --- Modèle ---
// [NOTION: mongoose.model] (TP3) Modèle 'User' : c'est ce nom qu'utilise ref: 'User' dans articleModel.
module.exports = mongoose.model('User', userSchema);
