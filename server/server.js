// =============================================================================
// server/server.js -- Point d'entree de l'API Express (TP7 -> TP9)
// Role : CORS + JSON, routes articles (CRUD en memoire), montage des routes auth (TP8)
// et IA (TP9), sonde /api/health pour Render, connexion MongoDB Atlas optionnelle.
// =============================================================================

// [NOTION: Variables d'environnement] (TP9) dotenv charge .env dans process.env AVANT tout le reste : les secrets (JWT_SECRET, GEMINI_API_KEY, MONGO_URI) ne sont jamais ecrits dans le code.
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import { protect } from './middleware/authMiddleware.js';

const app = express();
// [NOTION: Variables d'environnement] (TP9) Render impose son propre port via PORT ; 5000 en local.
const PORT = process.env.PORT || 5000;

// ----------------------------------------------------------------------------
// Middlewares globaux
// ----------------------------------------------------------------------------

// [NOTION: Trust proxy] (TP9) Sur Render l'API est derriere un reverse proxy : sans ce reglage req.ip serait l'IP du proxy et le rate limit bloquerait tout le monde d'un coup.
app.set('trust proxy', 1);

// [NOTION: CORS] (TP7) Le front (Vercel / localhost:5173) et l'API (Render / :5000) ont des origines differentes : le navigateur bloque l'appel sauf si l'API l'autorise explicitement.
// Liste blanche lue dans CORS_ORIGINS (separees par des virgules) -> pas besoin de modifier le code entre dev et prod.
const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',').map((o) => o.trim());

app.use(cors({
  origin: (origin, cb) => {
    // !origin = appel sans navigateur (curl, Postman, sonde Render) -> autorise
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error('Origine bloquee par CORS_ORIGINS'));
  }
}));

// [NOTION: express.json] (TP7) Parse le corps JSON des requetes POST : sans lui req.body serait undefined.
app.use(express.json());

// ----------------------------------------------------------------------------
// Donnees : base d'articles en memoire (simule la collection MongoDB)
// ----------------------------------------------------------------------------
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

// ----------------------------------------------------------------------------
// Montage des routeurs
// ----------------------------------------------------------------------------
// [NOTION: express.Router] (TP8) Chaque routeur est monte sous un prefixe : /api/auth (TP8), /api/ai (TP9 / BFF).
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

// [NOTION: Health check] (TP9) Sonde appelee par Render (healthCheckPath dans render.yaml) : 200 = instance saine ; expose l'etat Mongo.
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    // [NOTION: Mongoose readyState] (TP9) 1 = connecte ; sans MONGO_URI on signale le mode "memory-demo".
    database: process.env.MONGO_URI
      ? (mongoose.connection.readyState === 1 ? 'connected' : 'connecting')
      : 'memory-demo',
    uptimeSeconds: Math.floor(process.uptime())
  });
});

// ----------------------------------------------------------------------------
// Routes articles (TP7 lecture, TP8 ecriture protegee)
// ----------------------------------------------------------------------------

// [NOTION: API REST GET] (TP7) GET /api/articles : liste complete, consommee par ArticleList.jsx via Axios.
app.get('/api/articles', (req, res) => {
  res.status(200).json(articles);
});

// [NOTION: Parametre de route] (TP7) GET /api/articles/:id : req.params.id est une CHAINE -> parseInt avant de comparer a l'id numerique.
app.get('/api/articles/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const article = articles.find((a) => a.id === id);
  if (!article) {
    return res.status(404).json({ message: 'Article introuvable sur le serveur.' });
  }
  res.status(200).json(article);
});

// [NOTION: protect] (TP8) POST /api/articles : le middleware protect s'execute AVANT le handler ; sans jeton valide -> 401 et le handler n'est jamais appele.
app.post('/api/articles', protect, (req, res) => {
  const { titre, categorie, contenu, auteur } = req.body;
  if (!titre || !contenu) {
    return res.status(400).json({ message: 'Le titre et le contenu sont obligatoires.' });
  }
  const nouvelArticle = {
    id: Date.now(),
    titre,
    categorie: categorie || 'Architecture',
    // req.user vient du JWT decode par protect : l'auteur est celui du jeton, pas celui envoye par le client
    auteur: req.user?.name || auteur || 'Etudiant Polytechnique',
    contenu
  };
  articles = [nouvelArticle, ...articles];
  res.status(201).json(nouvelArticle);
});

// [NOTION: Suppression article] (TP7) DELETE /api/articles/:id (defi 1 TP7) : retire l'article du tableau en memoire.
// [NOTION: Controle de propriete] (TP8) Securite reelle cote serveur : seul l'auteur (req.user.name du JWT) ou un admin peut supprimer, sinon 403.
app.delete('/api/articles/:id', protect, (req, res) => {
  const id = parseInt(req.params.id, 10);
  const article = articles.find((a) => a.id === id);
  if (!article) {
    return res.status(404).json({ message: 'Article introuvable sur le serveur.' });
  }
  // [NOTION: RBAC] (TP8) Le role (signe dans le JWT) donne un droit supplementaire : role 'admin' -> peut supprimer n'importe quel article.
  if (article.auteur !== req.user.name && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Interdit : seul l auteur ou un admin peut supprimer cet article.' });
  }
  articles = articles.filter((a) => a.id !== id);
  res.status(200).json({ message: 'Article supprime avec succes.', id });
});

// Route inconnue ou mauvaise methode (ex : GET /api/auth/login depuis la barre d'adresse) -> 404 JSON
// Gestionnaire d'erreurs (4 arguments) : une origine refusee par CORS donne un 403 JSON au lieu d'une page 500.
app.use((err, req, res, next) => {
  if (err.message === 'Origine bloquee par CORS_ORIGINS') {
    return res.status(403).json({ message: err.message });
  }
  next(err);
});

app.use((req, res) => {
  res.status(404).json({
    message: `Route introuvable : ${req.method} ${req.path}. ` +
      'Les routes POST/DELETE ne s ouvrent pas dans la barre d adresse : utilisez l application.',
    routes: ROUTES
  });
});

// ----------------------------------------------------------------------------
// Demarrage
// ----------------------------------------------------------------------------

// [NOTION: MongoDB Atlas] (TP9) mongoose.connect seulement si MONGO_URI existe : sinon l'API demarre quand meme en mode memoire (demo sans base).
if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('[MongoDB] Connexion a MongoDB Atlas reussie.'))
    .catch((err) => console.error('[MongoDB] Erreur de connexion :', err.message));
}

app.listen(PORT, () => {
  console.log(`[API Express + CORS] Serveur actif sur http://localhost:${PORT}/api/articles`);
});
