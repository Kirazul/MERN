# 🚀 Application SPA MERN - Portail Complet avec Auth JWT, Redux Toolkit et IA Gemini

> **TP Séances 7, 8 et 9** : Navigation React Router + Authentification JWT + Gestion d'état Redux Toolkit + Intelligence Artificielle Gemini  
> École Polytechnique de Sousse - 2026-2027  

## 🌐 Déploiement en ligne (Défi 3 - Séance 9)

| Partie | Hébergeur | URL |
|---|---|---|
| Front-End React | Vercel | https://mon-portail-router-aziz.vercel.app |
| API Express | Render (Free) | https://mon-portail-router.onrender.com/api/health |
| Base de données | MongoDB Atlas (M0 Free) | cluster privé (`MONGO_URI` dans Render) |
| IA | Google Gemini `gemini-3.5-flash-lite` | appelée uniquement par Express (proxy BFF) |

Compte de test : `etudiant@polytecsousse.tn` / `mern2026` (ou créer un compte via **Inscription**).

> ⏳ Render (plan gratuit) met l'API en veille après 15 min d'inactivité : le premier appel peut prendre ~50 s.

**Configuration du déploiement :**
- `render.yaml` : Blueprint Render (build, démarrage, sonde `/api/health`, variables d'environnement).
- `.env.production` : URL publique de l'API utilisée par `vite build` sur Vercel.
- `vercel.json` : réécriture SPA vers `/index.html` (pas de 404 au F5).

## 📋 Description du Projet

Application **Single-Page Application (SPA)** complète avec :
- ✅ Navigation multi-pages sans rechargement (React Router v6)
- ✅ Communication temps réel avec serveur REST Express
- ✅ Authentification sécurisée JWT (JSON Web Token)
- ✅ Gestion d'état globale avec Redux Toolkit
- ✅ Routes protégées avec middleware backend
- ✅ Génération de contenu par IA (Google Gemini)
- ✅ Résumés automatiques d'articles
- ✅ Architecture 3-Tiers (Présentation → Métier → Données)

---

## 🎯 Fonctionnalités Implémentées

### 🔹 Navigation SPA
- **Page d'accueil** (`/`) : Présentation du portail MERN
- **Liste d'articles** (`/articles`) : Catalogue chargé depuis l'API Express
- **Détail d'article** (`/articles/:id`) : Affichage d'un article + résumé IA
- **Création d'article** (`/nouveau`) : Formulaire de publication avec génération IA
- **Connexion** (`/login`) : Authentification utilisateur
- **Page 404** : Gestion des routes inexistantes

### 🔹 Authentification & Sécurité
- **Login JWT** : Génération de token signé côté serveur
- **Redux Toolkit** : Stockage du token et utilisateur dans le store global
- **Routes protégées** : Composant `<ProtectedRoute>` avec redirection
- **Middleware Express** : Vérification du token JWT sur routes sensibles
- **Persistence** : Token conservé dans `localStorage`
- **Logout** : Déconnexion avec suppression du token

### 🔹 Intelligence Artificielle (Gemini)
- **Génération de brouillon** : Prompt structuré pour créer articles complets
- **Résumé automatique** : Condensation en 3-4 phrases clés
- **API RESTful** : Endpoints `/api/ai/draft` et `/api/ai/summarize`

### 🔹 Communication HTTP
- **GET** `/api/articles` : Récupération de la liste complète
- **GET** `/api/articles/:id` : Récupération d'un article spécifique
- **POST** `/api/articles` : Création d'un nouvel article (protégée)
- **DELETE** `/api/articles/:id` : Suppression
- **POST** `/api/auth/login` : Authentification
- **POST** `/api/ai/draft` : Génération IA
- **POST** `/api/ai/summarize` : Résumé IA

---

## 🛠️ Technologies Utilisées

### Frontend
- **React 18** : Bibliothèque UI
- **Vite** : Build tool ultra-rapide
- **React Router v6** : Navigation SPA
- **Redux Toolkit** : Gestion d'état avec `createSlice`
- **React-Redux** : Hooks `useSelector` et `useDispatch`
- **Axios** : Client HTTP avec intercepteurs

### Backend
- **Node.js** : Runtime JavaScript
- **Express** : Framework serveur REST
- **CORS** : Gestion cross-origin
- **JWT** : Authentification stateless
- **bcryptjs** : Hachage des mots de passe
- **dotenv** : Variables d'environnement
- **Google Generative AI** : SDK Gemini

---

## 📂 Structure du Projet

```
mon-portail-router/
├── server/
│   ├── middleware/
│   │   └── authMiddleware.js         # Middleware JWT protect
│   ├── routes/
│   │   ├── authRoutes.js             # POST /api/auth/login
│   │   └── aiRoutes.js               # POST /api/ai/draft & /summarize
│   ├── services/
│   │   └── geminiService.js          # Génération et résumé IA
│   └── server.js                     # API Express + CORS (port 5000)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx                # Navigation avec logout conditionnel
│   │   ├── Footer.jsx                # Pied de page
│   │   └── ProtectedRoute.jsx        # HOC de protection routes
│   ├── layouts/
│   │   └── RootLayout.jsx            # Layout persistant avec <Outlet />
│   ├── pages/
│   │   ├── Accueil.jsx               # Page d'accueil
│   │   ├── ArticleList.jsx           # Liste des articles (GET)
│   │   ├── ArticleDetail.jsx         # Détail + résumé IA
│   │   ├── ArticleCreate.jsx         # Création + génération IA
│   │   ├── Login.jsx                 # Authentification JWT
│   │   ├── APropos.jsx               # Page À propos
│   │   └── NotFound.jsx              # Page 404
│   ├── redux/
│   │   ├── store.js                  # Configuration Redux store
│   │   └── authSlice.js              # Slice auth (loginSuccess, logout)
│   ├── services/
│   │   └── api.js                    # Instance Axios + intercepteur JWT
│   ├── App.jsx                       # Table de routage (<Routes>)
│   ├── main.jsx                      # Point d'entrée (<BrowserRouter> + <Provider>)
│   └── index.css                     # Styles globaux
├── .env                              # Variables d'environnement (GEMINI_API_KEY, JWT_SECRET)
├── .gitignore                        # Exclusion node_modules et .env
├── vercel.json                       # Configuration déploiement Vercel
└── package.json                      # Dépendances du projet
```

---

## 🚀 Installation et Démarrage

### 1️⃣ Cloner le repository
```bash
git clone https://github.com/Kirazul/mon-portail-router.git
cd mon-portail-router
```

### 2️⃣ Installer les dépendances
```bash
npm install
```

### 3️⃣ Configurer les variables d'environnement
Créer un fichier `.env` à la racine :
```env
GEMINI_API_KEY=votre_cle_api_gemini
JWT_SECRET=polytech_secret_key_2026
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

### 4️⃣ Lancer les serveurs (2 terminaux)

**Terminal 1 - API Express (port 5000) :**
```bash
npm run server
```
✅ Serveur actif sur : `http://localhost:5000/api/articles`

**Terminal 2 - Client React Vite (port 5173) :**
```bash
npm run dev
```
✅ Application accessible sur : `http://localhost:5173`

---

## 🎓 Travail Réalisé - Architecture Technique

### **TP7 : React Router v6 - Navigation SPA**
- Configuration `<BrowserRouter>` dans `main.jsx`
- Composant `<Navbar>` avec `<NavLink>` et style actif
- Layout persistant `<RootLayout>` avec `<Outlet />`
- Table de routage dans `App.jsx` avec routes imbriquées
- Hooks `useParams()` et `useNavigate()` pour navigation dynamique
- Instance Axios centralisée dans `services/api.js`
- Chargement asynchrone avec triptyque loading/error/data

### **TP8 : Authentification JWT + Redux Toolkit**
- **Backend** :
  - Middleware `protect` dans `authMiddleware.js` (vérification JWT)
  - Route `/api/auth/login` avec `bcrypt.compare()` et `jwt.sign()`
  - Protection de `POST /api/articles` avec middleware `protect`
- **Frontend** :
  - Configuration Redux avec `configureStore` dans `redux/store.js`
  - Slice `authSlice.js` avec actions `loginSuccess` et `logout`
  - Enveloppement de `<App />` dans `<Provider store={store}>`
  - Intercepteur Axios pour injection automatique du token
  - Page `Login.jsx` avec `dispatch(loginSuccess(data))`
  - Composant `<ProtectedRoute>` avec `useSelector` et `<Navigate>`
  - Navbar conditionnelle (Connexion vs Déconnexion)

### **TP9 : Intelligence Artificielle Gemini + Déploiement**
- **Service IA** :
  - `geminiService.js` avec `GoogleGenerativeAI`
  - Fonction `generateDraft(topic)` : prompt structuré 3 sections
  - Fonction `summarizeText(text)` : condensation en phrases clés
- **Routes IA** :
  - `POST /api/ai/draft` : génération de brouillon JSON
  - `POST /api/ai/summarize` : résumé de texte
- **Frontend IA** :
  - `ArticleCreate.jsx` : bouton "Générer Brouillon" avec state `topic`
  - `ArticleDetail.jsx` : bouton "Résumer avec IA" avec state `summary`
- **Déploiement** :
  - Fichier `vercel.json` pour serveur Express
  - Variable `CORS_ORIGINS` pour multi-environnements
  - Route `/api/health` pour health check
  - `.gitignore` pour sécuriser `.env`

---

## 🧪 Vérification du Fonctionnement

### Ouvrir DevTools (F12 → Network)

1. ✅ **Zéro rechargement HTML** : Aucune requête document lors des clics
2. ✅ **Chargement GET Axios** : Statut 200 OK sur `/api/articles`
3. ✅ **Login JWT** : Statut 200 OK sur `/api/auth/login` avec token
4. ✅ **Routes protégées** : Redirection `/login` si non authentifié
5. ✅ **Génération IA** : Statut 200 OK sur `/api/ai/draft`
6. ✅ **Résumé IA** : Statut 200 OK sur `/api/ai/summarize`
7. ✅ **Logout Redux** : Token supprimé du localStorage

---

## 👨‍💻 Auteur

**Mohamed Aziz Mansour**  
📧 mansour.mohamedaziz1@gmail.com  
🎓 École Polytechnique de Sousse

---

## 📄 Licence

Ce projet est un travail académique réalisé dans le cadre du cours MERN Stack.
