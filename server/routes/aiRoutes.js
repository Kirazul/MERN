import express from 'express';
import rateLimit from 'express-rate-limit';
import { protect } from '../middleware/authMiddleware.js';
import { genererBrouillon, resumerArticle, TONS } from '../services/geminiService.js';

const router = express.Router();

// Defi 2 (Seance 9) : protection anti-abus du quota Gemini -> 10 requetes / minute / IP
const draftLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Trop de demandes de brouillon. Reessayez dans une minute.' }
});

// 1. POST /api/ai/draft (protegee par le middleware JWT protect de la Seance 8)
router.post('/draft', draftLimiter, protect, async (req, res) => {
  const { titre, ton } = req.body;
  if (!titre || titre.trim().length < 3) {
    return res.status(400).json({ message: 'Titre requis (3 caracteres min).' });
  }
  // Defi 1 (Seance 9) : seul un ton de la liste blanche est accepte (anti-injection)
  if (ton && !TONS.includes(ton)) {
    return res.status(400).json({ message: `Ton invalide. Valeurs possibles : ${TONS.join(', ')}.` });
  }
  try {
    const brouillon = await genererBrouillon(titre.trim(), ton || 'Academique');
    res.status(200).json({ brouillon });
  } catch (err) {
    res.status(502).json({ message: 'Erreur lors de la generation Gemini.' });
  }
});

// 2. POST /api/ai/summarize (synthese JSON en 3 points cles pour ArticleDetail.jsx)
router.post('/summarize', async (req, res) => {
  const { titre, contenu } = req.body;
  if (!contenu || contenu.trim().length < 30) {
    return res.status(400).json({ message: 'Contenu trop court pour un resume.' });
  }
  try {
    const synthese = await resumerArticle(titre || 'Article MERN', contenu.trim());
    res.status(200).json(synthese);
  } catch (err) {
    res.status(502).json({ message: 'Erreur lors de la synthese Gemini.' });
  }
});

export default router;
