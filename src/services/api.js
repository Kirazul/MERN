import axios from 'axios';
import { store } from '../redux/store';
import { logout } from '../redux/authSlice';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

// ETAPE 2 : Intercepteur execute automatiquement avant chaque requete HTTP
api.interceptors.request.use((config) => {
  const token = store.getState().auth.token || localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config; // Indispensable : retourne la configuration modifiee a Axios
});

// Defi 2 (Seance 8) : deconnexion automatique si le serveur repond 401 (jeton expire ou invalide)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const estRouteAuth = error.config?.url?.startsWith('/auth/'); // un mauvais mot de passe renvoie aussi 401
    if (error.response?.status === 401 && !estRouteAuth) {
      store.dispatch(logout());
      if (window.location.pathname !== '/login') {
        window.location.assign('/login');
      }
    }
    return Promise.reject(error); // Laisse le composant afficher son propre message d'erreur
  }
);

export default api;
