import 'dotenv/config'; // Ligne 1 : charge GEMINI_API_KEY et JWT_SECRET depuis .env
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import { protect } from './middleware/authMiddleware.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Render place l'API derriere un proxy : necessaire pour que express-rate-limit lise la vraie IP
app.set('trust proxy', 1);

// 1. CORS dynamique : autorise localhost en dev + l'URL Vercel en production
const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',').map((o) => o.trim());

app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error('Origine bloquee par CORS_ORIGINS'));
  }
}));

// 2. Parser automatiquement le corps JSON des requetes POST
app.use(express.json());

// Base d'articles initiale (simulant la collection MongoDB)
let articles = [
  {
    id: 1,
    titre: "L'essor du MERN Stack en 2026",
    auteur: 'Aziz',
    categorie: 'Architecture',
    contenu: 'Le couplage de Node.js, Express, MongoDB et React permet de construire des applications Single-Page reactives et modulaires.'
  },
  {
    id: 2,
    titre: 'Securite Stateless avec JWT',
    auteur: 'Ing. Slim',
    categorie: 'Cybersecurite',
    contenu: 'Les jetons signes cryptographiquement remplacent les sessions serveur en memoire et facilitent la montee en charge.'
  },
  {
    id: 3,
    titre: 'Flux Unidirectionnel Redux Toolkit',
    auteur: 'Aziz',
    categorie: 'Front-End',
    contenu: 'Utilisation conjointe de createSlice et Immer pour garantir des mises a jour d etat predictibles et tracables.'
  },
  {
    id: 4,
    titre: 'Communication Asynchrone avec Axios',
    auteur: 'Aziz',
    categorie: 'Back-End',
    contenu: 'Une instance Axios centralisee simplifie les appels HTTP GET, POST et DELETE entre React Router et Express.'
  }
];

// Routes Auth & IA
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);

// Liste des routes exposees (affichee a la racine et sur les routes inconnues)
const ROUTES = [
  'GET    /api/health',
  'GET    /api/articles',
  'GET    /api/articles/:id',
  'POST   /api/articles          (JWT)',
  'DELETE /api/articles/:id      (JWT)',
  'POST   /api/auth/login',
  'POST   /api/auth/register',
  'POST   /api/ai/draft          (JWT)',
  'POST   /api/ai/summarize'
];

// GET / : page d'accueil de l'API (evite le message "Cannot GET /")
app.get('/', (req, res) => {
  res.status(200).json({
    message: "Bienvenue sur l'API de Aziz Portal -- Mern",
    application: 'https://mon-portail-router-aziz.vercel.app',
    routes: ROUTES
  });
});

// Sonde de disponibilite verifiee par Render a chaque deploiement
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    database: process.env.MONGO_URI
      ? (mongoose.connection.readyState === 1 ? 'connected' : 'connecting')
      : 'memory-demo',
    uptimeSeconds: Math.floor(process.uptime())
  });
});

// GET /api/articles : Retourne la liste complete
app.get('/api/articles', (req, res) => {
  res.status(200).json(articles);
});

// GET /api/articles/:id : Retourne un article par son identifiant
app.get('/api/articles/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const article = articles.find((a) => a.id === id);
  if (!article) {
    return res.status(404).json({ message: 'Article introuvable sur le serveur.' });
  }
  res.status(200).json(article);
});

// POST /api/articles : Ajoute un nouvel article (protegee par JWT)
app.post('/api/articles', protect, (req, res) => {
  const { titre, categorie, contenu, auteur } = req.body;
  if (!titre || !contenu) {
    return res.status(400).json({ message: 'Le titre et le contenu sont obligatoires.' });
  }
  const nouvelArticle = {
    id: Date.now(),
    titre,
    categorie: categorie || 'Architecture',
    auteur: req.user?.name || auteur || 'Etudiant Polytechnique',
    contenu
  };
  articles = [nouvelArticle, ...articles];
  res.status(201).json(nouvelArticle);
});

// DELETE /api/articles/:id : Supprime un article (protegee par JWT)
app.delete('/api/articles/:id', protect, (req, res) => {
  const id = parseInt(req.params.id, 10);
  articles = articles.filter((a) => a.id !== id);
  res.status(200).json({ message: 'Article supprime avec succes.', id });
});

// Route inconnue ou mauvaise methode (ex : GET /api/auth/login depuis la barre d'adresse)
app.use((req, res) => {
  res.status(404).json({
    message: `Route introuvable : ${req.method} ${req.path}. ` +
      'Les routes POST/DELETE ne s ouvrent pas dans la barre d adresse : utilisez l application.',
    routes: ROUTES
  });
});

// Connexion a MongoDB Atlas (uniquement si MONGO_URI est defini, sinon mode memory-demo)
if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('[MongoDB] Connexion a MongoDB Atlas reussie.'))
    .catch((err) => console.error('[MongoDB] Erreur de connexion :', err.message));
}

app.listen(PORT, () => {
  console.log(`[API Express + CORS] Serveur actif sur http://localhost:${PORT}/api/articles`);
});
