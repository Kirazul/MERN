// =============================================================================
// routers/articleRoutes.js — Routeur des articles (TP2, sécurisé en TP4)
// Couche "routes" de la SoC : associe chaque URL + méthode HTTP à un contrôleur,
// et intercale le middleware protect sur les routes privées. Monté sur /api/articles.
// =============================================================================

// --- Imports ---
// [NOTION: express.Router] (TP2) Mini-application de routes regroupées par ressource, montée ensuite dans server.js.
const express = require('express');
const router = express.Router();

// [NOTION: SoC] (TP2) Le routeur ne contient aucune logique métier : il délègue aux fonctions du contrôleur.
const {
  getAllArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle,
  getMyArticles
} = require('../controllers/articleController');

const { protect } = require('../src/middleware/authMiddleware');

// --- Routes publiques (lecture) ---
router.get('/', getAllArticles);
// [NOTION: Ordre des routes] (TP4) /my-articles est déclarée AVANT /:id, sinon Express prendrait "my-articles" pour un :id (→ CastError).
router.get('/my-articles', protect, getMyArticles);
// [NOTION: req.params] (TP2) ":id" est un segment dynamique, lu dans le contrôleur via req.params.id.
router.get('/:id', getArticleById);

// --- Routes protégées (écriture, JWT requis) ---
// [NOTION: protect] (TP4) Chaîne de middlewares : protect s'exécute d'abord ; il n'appelle next() vers le contrôleur que si le token est valide.
router.post('/', protect, createArticle);
router.put('/:id', protect, updateArticle);
router.delete('/:id', protect, deleteArticle);

module.exports = router;
