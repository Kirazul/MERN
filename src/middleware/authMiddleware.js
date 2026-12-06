// =============================================================================
// src/middleware/authMiddleware.js — Middlewares de sécurité (TP4)
// S'intercalent entre le routeur et le contrôleur : protect = authentification
// (qui es-tu ? → 401), adminOnly = autorisation par rôle (as-tu le droit ? → 403).
// =============================================================================

// --- Imports ---
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

// --- Authentification ---
// [NOTION: protect] (TP4) Middleware (req, res, next) qui vérifie le JWT puis attache l'utilisateur à req.user pour les contrôleurs suivants.
const protect = async (req, res, next) => {
  let token;

  // [NOTION: Bearer token] (TP4) Le client envoie l'en-tête "Authorization: Bearer <token>" ; on vérifie ce format avant d'extraire.
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1]; // partie après "Bearer "

      // [NOTION: JWT verify] (TP4) Vérifie la signature avec JWT_SECRET et l'expiration ; renvoie le payload { id, role, iat, exp } ou lève une erreur.
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // [NOTION: select('-password')] (TP4) Recharge l'utilisateur depuis la base SANS le hash : il ne doit jamais circuler dans req.user ni dans une réponse.
      req.user = await User.findById(decoded.id).select('-password');

      // Token valide mais compte supprimé entre-temps
      if (!req.user) {
        return res.status(401).json({
          message: 'Non autorisé, utilisateur introuvable'
        });
      }

      // [NOTION: next()] (TP4) Passe la main au middleware/contrôleur suivant de la chaîne.
      return next();
    
    } catch (err) {
      // [NOTION: TokenExpiredError] (TP4) Erreur levée par jwt.verify quand exp est dépassé : message dédié pour inviter à se reconnecter.
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({
          message: 'Votre session a expire, veuillez vous reconnecter'
        });
      }

      // Signature falsifiée, token mal formé… (JsonWebTokenError)
      return res.status(401).json({
        message: 'Non autorisé, token invalide ou expiré'
      });
    }
  }

  // [NOTION: 401 vs 403] (TP4) 401 = non authentifié (pas de token / token invalide) ; 403 = authentifié mais pas le droit.
  return res.status(401).json({
    message: 'Non autorisé, aucun token fourni'
  });
};

// --- Autorisation ---
// [NOTION: adminOnly] (TP4) Middleware RBAC placé APRÈS protect (il a besoin de req.user) : laisse passer seulement role === 'admin'.
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }

  // [NOTION: 401 vs 403] (TP4) Ici l'utilisateur est connu mais n'a pas le rôle requis → 403 Forbidden.
  return res.status(403).json({
    message: 'Accès refusé : droits administrateur requis'
  });
};

module.exports = { protect, adminOnly };
