// =============================================================================
// routers/userRoutes.js — Routeur des utilisateurs (TP2 → TP4)
// Monté sur /api/users. Illustre le RBAC : routes publiques, routes protégées
// (protect) et routes admin (protect + adminOnly). L'ordre de déclaration compte.
// =============================================================================

// --- Imports ---
// [NOTION: express.Router] (TP2) Routeur dédié à la ressource "users".
const express = require('express');
const router = express.Router();

const {
  registerUser,
  loginUser,
  getUserProfile,
  getAllUsers,
  getUserById,
  deleteUser,
  updatePassword,
  updateUserRole
} = require('../controllers/userController');

const { protect, adminOnly } = require('../src/middleware/authMiddleware');

// --- Routes publiques (authentification) ---
router.post('/register', registerUser);
router.post('/login', loginUser);

// --- Routes protégées (JWT requis) ---
// [NOTION: protect] (TP4) Seul un utilisateur connecté (token valide) accède à son profil et peut changer son mot de passe.
router.get('/profile', protect, getUserProfile);
router.put('/update-password', protect, updatePassword);

// --- Routes administrateur ---
// [NOTION: RBAC] (TP4) protect PUIS adminOnly : on authentifie d'abord (req.user), ensuite on vérifie le rôle.
router.get('/', protect, adminOnly, getAllUsers);
router.put('/:id/role', protect, adminOnly, updateUserRole);
router.delete('/:id', protect, adminOnly, deleteUser);

// --- Route paramétrée (en dernier) ---
// [NOTION: Ordre des routes] (TP4) /:id est déclarée après /profile, sinon "profile" serait capturé comme un :id.
router.get('/:id', protect, getUserById);

module.exports = router;
