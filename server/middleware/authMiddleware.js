// =============================================================================
// server/middleware/authMiddleware.js -- Middleware d'authentification JWT (TP8)
// Role : verifier le jeton "Authorization: Bearer <token>" avant les routes sensibles
// (POST/DELETE articles, POST /api/ai/draft). C'est LA vraie securite de l'appli.
// =============================================================================
import jwt from 'jsonwebtoken';

// [NOTION: Variables d'environnement] (TP9) Secret de signature lu dans JWT_SECRET (genere par Render) ; valeur par defaut uniquement pour le dev local.
export const JWT_SECRET = process.env.JWT_SECRET || 'polytech_mern_2026_secret_key';

// [NOTION: protect] (TP8) Middleware Express (req, res, next) : laisse passer la requete seulement si le JWT est present et valide, sinon 401.
export function protect(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Acces refuse : jeton JWT manquant.' });
  }
  const token = authHeader.split(' ')[1]; // "Bearer abc.def.ghi" -> "abc.def.ghi"
  try {
    // [NOTION: JWT] (TP8) jwt.verify controle la signature ET l'expiration ; le payload { id, name, role } est expose dans req.user pour les routes.
    req.user = jwt.verify(token, JWT_SECRET);
    next(); // Jeton valide -> passe a la route suivante
  } catch (err) {
    return res.status(401).json({ message: 'Jeton JWT invalide ou expire.' });
  }
}
