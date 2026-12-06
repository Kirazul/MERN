# Portail MERN — React Router, JWT et IA Gemini

Application monopage (SPA) complète : navigation **React Router v6**, communication **Axios** avec une API **Express**, authentification **JWT** gérée par **Redux Toolkit**, et assistant de rédaction **Google Gemini** appelé côté serveur.

| | |
|---|---|
| **Module** | MERN Stack — TP 7, 8 et 9 |
| **Auteur** | Mohamed Aziz Mansour |
| **Établissement** | École Polytechnique de Sousse, 2026-2027 |

## Application en ligne

| Partie | URL |
|---|---|
| **Site (Vercel)** | https://mon-portail-router-aziz.vercel.app |
| **API (Render)** | https://mon-portail-router-aziz.onrender.com/api/health |

Compte de test : `etudiant@polytecsousse.tn` / `mern2026`. L'offre gratuite de Render met l'API en veille après 15 minutes d'inactivité : le premier appel peut prendre environ 50 secondes.

---

## Sommaire

1. [Contenu par séance](#contenu-par-séance)
2. [Architecture](#architecture)
3. [Installation](#installation)
4. [Routes](#routes)
5. [Authentification](#authentification)
6. [Intégration de Gemini](#intégration-de-gemini)
7. [Déploiement](#déploiement)

---

## Contenu par séance

| Séance | Thème | Réalisations |
|---|---|---|
| **TP 7** | React Router & Axios | Layout commun avec `<Outlet />`, `NavLink` actif, route dynamique `/articles/:id`, page 404, instance Axios, CORS côté Express, filtre par catégorie |
| **TP 8** | Authentification JWT | Login / Register (bcrypt), `authSlice` Redux persisté, intercepteur Axios qui ajoute le jeton, `ProtectedRoute`, déconnexion automatique sur 401 |
| **TP 9** | IA générative | Brouillon d'article et résumé en 3 points via Gemini, prompt structuré, sortie JSON validée par schéma, liste blanche des tons, limitation de débit, configuration Render / Vercel |

## Architecture

```
┌──────────────── Navigateur ────────────────┐        ┌──────────── Serveur Express (port 5000) ────────────┐
│ React + React Router (SPA, port 5173)      │        │ cors → express.json → routes                        │
│ Redux store { auth: { user, token } }      │ Axios  │ /api/auth      login, register (bcrypt + JWT)       │
│ services/api.js                            │ ─────► │ /api/articles  GET public, POST/DELETE protégés     │
│   intercepteur requête : Bearer <token>    │ ◄───── │ /api/ai        draft (JWT + rate limit), summarize  │
│   intercepteur réponse : 401 → logout      │  JSON  │       └── geminiService.js ──► API Google Gemini    │
└────────────────────────────────────────────┘        └─────────────────────────────────────────────────────┘
```

La clé Gemini ne quitte jamais le serveur : Express joue le rôle de **BFF** (*Backend For Frontend*).

```
mon-portail-router-tp7-9/
├── server/
│   ├── server.js                 API Express : CORS, articles, health check, MongoDB optionnel
│   ├── middleware/authMiddleware.js   protect : vérification du JWT
│   ├── routes/authRoutes.js      /login, /register
│   ├── routes/aiRoutes.js        /draft, /summarize + express-rate-limit
│   └── services/geminiService.js Prompts et appels Gemini (mode démo sans clé)
└── src/
    ├── main.jsx                  <Provider store> + <BrowserRouter>
    ├── App.jsx                   Déclaration des routes
    ├── layouts/RootLayout.jsx    Navbar + <Outlet /> + Footer
    ├── components/               Navbar, Footer, ProtectedRoute
    ├── pages/                    Accueil, ArticleList, ArticleDetail, ArticleCreate, Login, Register, NotFound
    ├── redux/                    store.js, authSlice.js
    └── services/api.js           Instance Axios et intercepteurs
```

## Installation

**Prérequis :** Node.js 18 ou plus. MongoDB et la clé Gemini sont facultatifs : sans eux, l'API fonctionne en mode démonstration.

```bash
npm install
cp .env.example .env       # facultatif

# Terminal 1 — API
npm run server             # http://localhost:5000

# Terminal 2 — Front-end
npm run dev                # http://localhost:5173
```

| Variable (`.env`) | Obligatoire | Description |
|---|---|---|
| `JWT_SECRET` | Recommandé | Clé de signature des jetons (valeur de secours en développement) |
| `GEMINI_API_KEY` | Non | Clé Google AI Studio ; sans elle, réponses de démonstration |
| `GEMINI_MODEL` | Non | Modèle utilisé (`gemini-3.5-flash-lite` par défaut) |
| `MONGO_URI` | Non | Connexion MongoDB Atlas (sinon `database: memory-demo`) |
| `CORS_ORIGINS` | Non | Origines autorisées, séparées par des virgules |
| `VITE_API_URL` | Non | URL de l'API pour le front-end (`http://localhost:5000/api` par défaut) |

**Compte de test :** `etudiant@polytecsousse.tn` / `mern2026` (rôle `admin` : peut supprimer tous les articles ; un compte créé via `/register` a le rôle `author` et ne supprime que ses propres articles)

> Les articles et les comptes créés sont stockés en mémoire : ils sont réinitialisés au redémarrage du serveur.

## Routes

### Front-end (React Router)

| Chemin | Page | Accès |
|---|---|---|
| `/` | Accueil | Public |
| `/articles` | Liste + filtre par catégorie | Public |
| `/articles/:id` | Détail, résumé IA, suppression | Public (suppression si connecté) |
| `/nouveau` | Création + brouillon IA | Protégé (`ProtectedRoute`) |
| `/a-propos` | Présentation du module | Public |
| `/login`, `/register` | Authentification | Public |
| `*` | Page 404 | — |

### API Express

| Méthode | Route | Accès | Description |
|---|---|---|---|
| GET | `/api/health` | Public | État du service (utilisé par Render) |
| GET | `/api/articles` | Public | Liste des articles |
| GET | `/api/articles/:id` | Public | Un article (404 sinon) |
| POST | `/api/articles` | JWT | Crée un article ; auteur = nom dans le jeton |
| DELETE | `/api/articles/:id` | JWT | Supprime un article : **auteur ou admin**, sinon 403 ; 404 si absent |
| POST | `/api/auth/register` | Public | Crée un compte (mot de passe ≥ 6 caractères) |
| POST | `/api/auth/login` | Public | Retourne `{ token, user }` (jeton valable 2 h) |
| POST | `/api/ai/draft` | JWT, 10 req/min | Brouillon : `{ titre, ton }` → `{ brouillon }` |
| POST | `/api/ai/summarize` | Public | Résumé : `{ titre, contenu }` → `{ points[3], tempsLecture }` |

## Authentification

1. `Login.jsx` envoie `POST /api/auth/login`.
2. Le serveur compare le mot de passe avec `bcrypt.compare` et signe un JWT `{ id, name, role }`.
3. `dispatch(loginSuccess({ token, user }))` enregistre la session dans Redux et dans `localStorage` (survit à F5).
4. L'intercepteur de requête Axios ajoute `Authorization: Bearer <token>` à chaque appel.
5. Côté serveur, le middleware `protect` vérifie la signature et l'expiration, puis remplit `req.user`.
6. Si une réponse vaut **401** (jeton expiré), l'intercepteur de réponse déclenche `logout()` et redirige vers `/login`.
7. `ProtectedRoute` redirige vers `/login` tout visiteur non connecté qui ouvre `/nouveau`.

## Intégration de Gemini

- **Prompt structuré** : instruction système en blocs `ROLE`, `PUBLIC`, `FORMAT`, `SECURITE` ; la donnée de l'utilisateur est isolée entre balises `<sujet>…</sujet>`.
- **Anti-injection** : le modèle reçoit la consigne de traiter le contenu des balises comme une donnée ; le ton est validé contre une liste blanche (`Academique`, `Vulgarisation`, `Synthetique`).
- **Sortie structurée** : le résumé est demandé en JSON conforme à un schéma (`points`, `tempsLecture`), puis analysé par `JSON.parse`.
- **Protection du quota** : `express-rate-limit` limite `/api/ai/draft` à 10 requêtes par minute et par IP.
- **Mode démo** : sans `GEMINI_API_KEY`, le service renvoie une réponse simulée ; l'application reste démontrable hors ligne.

## Déploiement

Déploiement réalisé selon les 4 phases de la séance 9 (défi 3).

| Phase | Plateforme | Réalisation |
|---|---|---|
| A | GitHub | Branche `tp7-9-mon-portail-router` du dépôt `Kirazul/MERN` ; `.env` et `node_modules/` exclus par `.gitignore` |
| B | MongoDB Atlas (M0) | Cluster `Cluster0`, base `mern_blog`, utilisateur `polytech_user`, accès réseau `0.0.0.0/0` (IP de Render variables) |
| C | Render (Free, Frankfurt) | Web Service Node : `npm install` / `node server/server.js`, sonde `/api/health`, variables `MONGO_URI`, `JWT_SECRET`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `CORS_ORIGINS` |
| D | Vercel | Preset Vite, `npm run build` → `dist`, variable `VITE_API_URL=https://mon-portail-router-aziz.onrender.com/api` |
| Boucle CORS | Render | `CORS_ORIGINS=http://localhost:5173,https://mon-portail-router-aziz.vercel.app` |

| Fichier | Rôle |
|---|---|
| `vercel.json` | Réécriture de toute URL vers `index.html` : pas de 404 au F5 sur `/articles/1` ou `/nouveau` |
| `.env.production` | `VITE_API_URL` utilisé par `vite build` (adresse publique, pas un secret) |
| `render.yaml` | Blueprint Render équivalent (build, démarrage, sonde, variables) |

Les secrets (`MONGO_URI`, `JWT_SECRET`, `GEMINI_API_KEY`) sont saisis uniquement dans Render, jamais dans Git.

`app.set('trust proxy', 1)` est nécessaire derrière le proxy de Render pour que la limitation de débit lise la véritable adresse IP du client.
