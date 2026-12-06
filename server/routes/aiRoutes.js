// =============================================================================
// server/routes/aiRoutes.js -- Routes IA /api/ai (TP9)
// Role : proxy BFF entre React et Gemini : /draft (brouillon, JWT + rate limit)
// et /summarize (synthese JSON). Valide les entrees et traduit les erreurs en codes HTTP.
// =============================================================================
import express from 'express';
import rateLimit from 'express-rate-limit';
import { protect } from '../middleware/authMiddleware.js';
import { genererBrouillon, resumerArticle, TONS } from '../services/geminiService.js';

const router = express.Router();

// [NOTION: Rate limit] (TP9) Defi 2 : max 10 requetes / minute / IP sur /draft pour proteger le quota Gemini ; au-dela -> 429 Too Many Requests.
const draftLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8', // en-tetes RateLimit-* standards
  legacyHeaders: false,
  message: { message: 'Trop de demandes de brouillon. Reessayez dans une minute.' }
});

// ----------------------------------------------------------------------------
// POST /api/ai/draft
// ----------------------------------------------------------------------------
// [NOTION: BFF] (TP9) Le navigateur appelle NOTRE API, qui appelle Gemini : la cle GEMINI_API_KEY reste sur le serveur, jamais dans le bundle React.
// Chaine de middlewares : rate limit -> protect (JWT, TP8) -> handler.
router.post('/draft', draftLimiter, protect, async (req, res) => {
  const { titre, ton } = req.body;
  if (!titre || titre.trim().length < 3) {
    return res.status(400).json({ message: 'Titre requis (3 caracteres min).' });
  }
  // [NOTION: Liste blanche du ton] (TP9) Defi 1 : seul un ton connu (TONS) est accepte, sinon 400 ; empeche d'injecter du texte libre dans le prompt systeme.
  if (ton && !TONS.includes(ton)) {
    return res.status(400).json({ message: `Ton invalide. Valeurs possibles : ${TONS.join(', ')}.` });
  }
  try {
    const brouillon = await genererBrouillon(titre.trim(), ton || 'Academique');
    res.status(200).json({ brouillon });
  } catch (err) {
    // [NOTION: Erreur 502] (TP9) 502 Bad Gateway : c'est le service amont (Gemini) qui a echoue, pas notre serveur ni le client.
    res.status(502).json({ message: 'Erreur lors de la generation Gemini.' });
  }
});

// ----------------------------------------------------------------------------
// POST /api/ai/summarize
// ----------------------------------------------------------------------------
// [NOTION: BFF] (TP9) Synthese en 3 points cles pour ArticleDetail.jsx, toujours via le serveur (cle cachee).
// Route publique (resume consultable sans compte) mais limitee aussi : sinon n'importe qui epuiserait le quota Gemini.
router.post('/summarize', draftLimiter, async (req, res) => {
  const { titre, contenu } = req.body;
  if (!contenu || contenu.trim().length < 30) {
    return res.status(400).json({ message: 'Contenu trop court pour un resume.' });
  }
  try {
    const synthese = await resumerArticle(titre || 'Article MERN', contenu.trim());
    res.status(200).json(synthese);
  } catch (err) {
    // [NOTION: Erreur 502] (TP9) Echec Gemini (ou JSON invalide) -> 502.
    res.status(502).json({ message: 'Erreur lors de la synthese Gemini.' });
  }
});

export default router;
