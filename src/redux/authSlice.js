// =============================================================================
// src/redux/authSlice.js -- Etat d'authentification global (TP8)
// Role : stocker { user, token }, actions loginSuccess / logout, persistance localStorage.
// =============================================================================
import { createSlice } from '@reduxjs/toolkit';

// [NOTION: Rehydratation localStorage] (TP8) Lecture synchrone au demarrage : apres un F5 le store repart avec le token et l'utilisateur sauvegardes (pas de perte de session).
const savedUser = localStorage.getItem('user');

const initialState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  token: localStorage.getItem('token') || null
};

// [NOTION: authSlice] (TP8) createSlice genere reducers + actions (meme principe que cartSlice TP6) ; Immer permet d'ecrire "state.x = ..." sans muter reellement.
export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // [NOTION: loginSuccess] (TP8) Appelee par Login.jsx avec { token, user } : met a jour le store ET le localStorage.
    loginSuccess: (state, action) => {
      const { token, user } = action.payload;
      state.token = token;
      state.user = user;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    },
    // [NOTION: logout] (TP8) Vide le store et le localStorage (bouton Deconnexion ou 401 recu par l'intercepteur).
    logout: (state) => {
      state.token = null;
      state.user = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
