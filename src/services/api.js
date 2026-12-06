// =============================================================================
// src/services/api.js -- Client HTTP centralise (TP7 + TP8)
// Role : instance Axios unique (URL de l'API en variable d'environnement) + intercepteurs
// qui ajoutent le JWT et gerent l'expiration de session (401).
// =============================================================================
import axios from 'axios';
import { store } from '../redux/store';
import { logout } from '../redux/authSlice';

// [NOTION: Instance Axios] (TP7) baseURL definie une fois : les pages appellent api.get('/articles') au lieu de repeter l'URL complete.
// [NOTION: Variables d'environnement] (TP9) import.meta.env.VITE_API_URL (Vite n'expose au navigateur que les variables prefixees VITE_) : URL Render en prod, localhost en dev.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

// ----------------------------------------------------------------------------
// Intercepteur de requete : ajoute le jeton
// ----------------------------------------------------------------------------
// [NOTION: Intercepteur Axios] (TP8) Execute avant CHAQUE requete : ajoute "Authorization: Bearer <token>" -> aucune page n'a a gerer le jeton elle-meme.
api.interceptors.request.use((config) => {
  // [NOTION: store.getState] (TP8) Hors composant React on ne peut pas utiliser useSelector (hook) : on lit le store directement.
  const token = store.getState().auth.token || localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config; // Indispensable : retourne la configuration modifiee a Axios
});

// ----------------------------------------------------------------------------
// Intercepteur de reponse : session expiree
// ----------------------------------------------------------------------------
// [NOTION: Intercepteur Axios] (TP8) Defi 2 : toute reponse 401 (jeton expire / invalide) -> deconnexion automatique + redirection /login.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Exclut /auth/... : un mauvais mot de passe renvoie aussi 401 et doit seulement afficher l'erreur
    const estRouteAuth = error.config?.url?.startsWith('/auth/');
    if (error.response?.status === 401 && !estRouteAuth) {
      // [NOTION: store.dispatch] (TP8) Pas de useDispatch ici (hors composant) : on dispatch directement sur le store importe.
      store.dispatch(logout());
      if (window.location.pathname !== '/login') {
        window.location.assign('/login'); // pas de useNavigate hors composant -> redirection navigateur
      }
    }
    return Promise.reject(error); // Laisse le composant afficher son propre message d'erreur
  }
);

export default api;
