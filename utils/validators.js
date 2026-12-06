// =============================================================================
// utils/validators.js — Fonctions utilitaires de validation (TP2)
// Logique réutilisable sortie des contrôleurs (SoC) : validation "manuelle" des
// entrées AVANT tout accès à la base. Utilisé par authController et userController.
// =============================================================================

// [NOTION: Validation manuelle] (TP2) Vérifie qu'une valeur est une chaîne non vide (trim élimine les chaînes faites d'espaces).
const estNonVide = (chaine) => typeof chaine === 'string' && chaine.trim().length > 0;

// [NOTION: Validation manuelle] (TP2) Contrôle volontairement simple (présence de '@' et '.') ; la regex stricte est dans le schéma User.
const estEmailValide = (email) => {
    return typeof email === 'string' && email.includes('@') && email.includes('.');
};

// [NOTION: CommonJS require] (TP1) module.exports expose les fonctions ; les contrôleurs les importent par destructuring.
module.exports = { estNonVide, estEmailValide };
