// store.js — Le store Redux unique de TechStore (TP6).
// Combine les slices : cart (panier) et ui (notifications, défi 3).

import { configureStore } from '@reduxjs/toolkit';
import cartReducer, { STORAGE_KEY } from './cartSlice';
import uiReducer from './uiSlice';

// [NOTION: configureStore] (TP6) Crée LE store (source de vérité unique) en combinant les reducers ; active aussi Redux DevTools et les vérifications de mutation en dev.
export const store = configureStore({
  reducer: {
    cart: cartReducer, // -> state.cart
    ui: uiReducer      // -> state.ui (Défi 3)
  }
});

// [NOTION: Défi 1 localStorage techstore_cart] (TP6) store.subscribe est appelé après chaque action :
// on sauvegarde le panier ici, HORS des reducers, pour que ceux-ci restent purs (aucun effet de bord).
store.subscribe(() => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState().cart.items));
});
