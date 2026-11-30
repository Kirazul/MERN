# 🚀 Application SPA MERN - React Router & Axios

> **TP Séance 7** : Navigation Multi-Pages avec React Router v6 & Communication Front-Back (Axios / CORS)  
> École Polytechnique de Sousse - 2026-2027  
> Dr. Abdelweheb GUEDDES

## 📋 Description du Projet

Application **Single-Page Application (SPA)** complète avec :
- ✅ Navigation multi-pages sans rechargement (React Router v6)
- ✅ Communication temps réel avec serveur REST Express
- ✅ Gestion d'état asynchrone (loading, error, data)
- ✅ Architecture 3-Tiers (Présentation → Métier → Données)

---

## 🎯 Fonctionnalités Implémentées

### 🔹 Navigation SPA
- **Page d'accueil** (`/`) : Présentation du portail MERN
- **Liste d'articles** (`/articles`) : Catalogue chargé depuis l'API Express
- **Détail d'article** (`/articles/:id`) : Affichage d'un article spécifique
- **Création d'article** (`/nouveau`) : Formulaire de publication
- **Page 404** : Gestion des routes inexistantes

### 🔹 Communication HTTP
- **GET** `/api/articles` : Récupération de la liste complète
- **GET** `/api/articles/:id` : Récupération d'un article spécifique
- **POST** `/api/articles` : Création d'un nouvel article
- **DELETE** `/api/articles/:id` : Suppression (prêt à implémenter)

---

## 🛠️ Technologies Utilisées

### Frontend
- **React 18** : Bibliothèque UI
- **Vite** : Build tool ultra-rapide
- **React Router v6** : Navigation SPA
- **Axios** : Client HTTP

### Backend
- **Node.js** : Runtime JavaScript
- **Express** : Framework serveur REST
- **CORS** : Gestion cross-origin

---

## 📂 Structure du Projet

```
mon-portail-router/
├── server/
│   └── server.js                 # API Express + CORS (port 5000)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx            # Navigation avec NavLink
│   │   └── Footer.jsx            # Pied de page
│   ├── layouts/
│   │   └── RootLayout.jsx        # Layout persistant avec <Outlet />
│   ├── pages/
│   │   ├── Accueil.jsx           # Page d'accueil
│   │   ├── ArticleList.jsx       # Liste des articles (GET)
│   │   ├── ArticleDetail.jsx     # Détail article (GET + useParams)
│   │   ├── ArticleCreate.jsx     # Création article (POST + useNavigate)
│   │   ├── APropos.jsx           # Page À propos
│   │   └── NotFound.jsx          # Page 404
│   ├── services/
│   │   └── api.js                # Instance Axios centralisée
│   ├── App.jsx                   # Table de routage (<Routes>)
│   ├── main.jsx                  # Point d'entrée (<BrowserRouter>)
│   └── index.css                 # Styles globaux
└── package.json                  # Dépendances du projet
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

### 3️⃣ Lancer les serveurs (2 terminaux)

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

### **VOLET 1 : React Router v6 - Navigation SPA**

#### ✅ Étape 1 : Activation du routeur (`src/main.jsx`)
```jsx
import { BrowserRouter } from 'react-router-dom';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
```
**Rôle** : Active l'écoute de l'URL à la racine de l'application.

---

#### ✅ Étape 2 : Liens sans rechargement (`src/components/Navbar.jsx`)
```jsx
import { NavLink } from 'react-router-dom';

<NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
  Accueil
</NavLink>
<NavLink to="/articles" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
  Articles (API)
</NavLink>
```
**Rôle** : Navigation instantanée + style actif automatique sur l'onglet courant.

---

#### ✅ Étape 3 : Layout persistant + Table de routage

**A) `src/layouts/RootLayout.jsx` - Gabarit avec `<Outlet />`**
```jsx
import { Outlet } from 'react-router-dom';

<div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
  <Navbar />        {/* Toujours visible */}
  <main>
    <Outlet />      {/* Zone d'injection dynamique */}
  </main>
  <Footer />        {/* Toujours visible */}
</div>
```
**Rôle** : `<Outlet />` injecte la page enfant active sans dupliquer Navbar/Footer.

**B) `src/App.jsx` - Déclaration des routes**
```jsx
import { Routes, Route } from 'react-router-dom';

<Routes>
  <Route path="/" element={<RootLayout />}>
    <Route index element={<Accueil />} />
    <Route path="articles" element={<ArticleList />} />
    <Route path="articles/:id" element={<ArticleDetail />} />
    <Route path="nouveau" element={<ArticleCreate />} />
    <Route path="*" element={<NotFound />} />
  </Route>
</Routes>
```
**Rôle** : Routes imbriquées pour partager le layout commun.

---

### **VOLET 2 : Axios & CORS - Communication HTTP**

#### ✅ Étape 1 : Instance Axios centralisée (`src/services/api.js`)
```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

export default api;
```
**Rôle** : Évite de répéter l'URL de base dans chaque composant.

---

#### ✅ Étape 2 : Chargement de la liste (`src/pages/ArticleList.jsx`)
```jsx
const [articles, setArticles] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  async function fetchArticles() {
    try {
      const res = await api.get('/articles');
      setArticles(res.data);
    } catch (err) {
      setError('Impossible de contacter le serveur Express (port 5000).');
    } finally {
      setLoading(false);
    }
  }
  fetchArticles();
}, []);
```
**Rôle** : Triptyque asynchrone (loading → success/error) pour affichage conditionnel.

---

#### ✅ Étape 3 : Détail d'article (`src/pages/ArticleDetail.jsx`)
```jsx
const { id } = useParams();  // Extrait :id de l'URL

useEffect(() => {
  async function fetchOne() {
    const res = await api.get(`/articles/${id}`);
    setArticle(res.data);
  }
  fetchOne();
}, [id]);
```
**Rôle** : Charge un article spécifique via son ID dans l'URL.

---

#### ✅ Étape 4 : Création d'article (`src/pages/ArticleCreate.jsx`)
```jsx
const navigate = useNavigate();

const handleSubmit = async (e) => {
  e.preventDefault();
  await api.post('/articles', { titre, categorie, contenu });
  navigate('/articles');  // Redirection automatique
};
```
**Rôle** : Envoie POST puis redirige vers la liste mise à jour.

---

## 🧪 Vérification du Fonctionnement

### Ouvrir DevTools (F12 → Network)

1. ✅ **Zéro rechargement HTML** : Aucune requête document lors des clics sur les onglets
2. ✅ **Chargement GET Axios** : Statut 200 OK sur `/api/articles`
3. ✅ **Paramètre dynamique :id** : URL `/articles/2` charge l'article #2
4. ✅ **Création POST** : Statut 201 Created + redirection automatique
5. ✅ **Route 404** : `/route-inconnue` affiche la page NotFound

---

## 👨‍💻 Auteur

**Mohamed Aziz Mansour**  
📧 mansour.mohamedaziz1@gmail.com  
🎓 École Polytechnique de Sousse

---

## 📄 Licence

Ce projet est un travail académique réalisé dans le cadre du cours MERN Stack.
