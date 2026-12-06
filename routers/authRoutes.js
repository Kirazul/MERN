// =============================================================================
// routers/authRoutes.js — Routeur d'authentification (TP4)
// Routes publiques d'inscription/connexion, montées sur /api/auth et reliées
// à controllers/authController.js (SoC).
// =============================================================================

// --- Imports ---
// [NOTION: express.Router] (TP2) Routeur dédié à l'authentification, monté sur /api/auth dans server.js.
const express = require('express');
const router = express.Router();

const { register, login } = require('../controllers/authController');

// --- Routes publiques ---
// Publiques par nature : on n'a pas encore de token avant de s'inscrire / se connecter
router.post('/register', register);
router.post('/login', login);

module.exports = router;
