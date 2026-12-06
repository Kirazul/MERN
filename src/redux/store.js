// =============================================================================
// src/redux/store.js -- Store Redux unique (TP8)
// Role : regrouper les reducers ; exporte pour <Provider> (main.jsx) et pour api.js (hors composant).
// =============================================================================
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';

// [NOTION: Store Redux] (TP8) configureStore : une seule source de verite ; la cle "auth" donne state.auth.user / state.auth.token.
export const store = configureStore({
  reducer: { auth: authReducer }
});
