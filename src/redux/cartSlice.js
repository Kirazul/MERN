// cartSlice.js — Slice Redux du panier (TP6).
// État + reducers du panier : ajout, retrait, vidage, code promo (défi 2),
// persistance localStorage 'techstore_cart' (défi 1).

import { createSlice } from '@reduxjs/toolkit';

// --- Constantes ---
export const STORAGE_KEY = 'techstore_cart';
const PROMO_CODE = 'POLY2027';
const PROMO_PERCENT = 20;

// --- Persistance (défi 1) ---
// [NOTION: Défi 1 localStorage techstore_cart] (TP6) Au chargement, on relit le panier sauvegardé ; try/catch + || [] : si la clé manque ou est corrompue, panier vide.
function chargerPanier() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

// Fonction utilitaire appelée à la fin de chaque reducer : recalcule les valeurs dérivées.
const recalculateTotals = (state) => {
  state.totalCount = state.items.reduce((sum, item) => sum + item.quantity, 0);
  state.totalPrice = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // [NOTION: Défi 2 code promo] (TP6) Montant après remise, arrondi au centime : total × (100 − %) / 100.
  state.discountedPrice = Math.round(state.totalPrice * (100 - state.discountPercent)) / 100;

  // Panier vide -> la remise n'a plus de sens : on la remet à zéro.
  if (state.items.length === 0) {
    state.discountPercent = 0;
    state.discountedPrice = 0;
  }
  // [NOTION: Reducer pur] (TP6) Pas de localStorage ici : la sauvegarde (effet de bord) est faite par store.subscribe dans store.js.
};

// --- État initial ---
const initialState = {
  items: chargerPanier(),
  totalCount: 0,
  totalPrice: 0,
  discountPercent: 0, // Défi 2
  discountedPrice: 0,
  promoError: ''
};
recalculateTotals(initialState); // totaux recalculés au démarrage (F5)

// --- Slice ---
// [NOTION: createSlice] (TP6) Un seul appel définit name + initialState + reducers ; Redux Toolkit génère les actions (type 'cart/addItem', ...) et le reducer.
export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // [NOTION: Reducer pur] (TP6) (state, action) => nouvel état : même entrée = même sortie, sans appel réseau ni aléatoire.
    // [NOTION: Action] (TP6) dispatch(addItem(product)) envoie { type: 'cart/addItem', payload: product } ; on lit action.payload.
    addItem: (state, action) => {
      const existing = state.items.find((item) => item.id === action.payload.id);

      if (existing) {
        // [NOTION: Immer] (TP6) On "mute" un brouillon (draft) : Immer en déduit un NOUVEL état immuable. Syntaxe permise UNIQUEMENT dans createSlice/createReducer.
        existing.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 }); // push autorisé ici grâce à Immer (interdit dans un composant)
      }

      recalculateTotals(state);
    },

    // Ici le payload est directement l'id du produit (dispatch(removeItem(item.id)))
    removeItem: (state, action) => {
      const existing = state.items.find((item) => item.id === action.payload);

      if (existing) {
        if (existing.quantity > 1) {
          existing.quantity -= 1;
        } else {
          // [NOTION: Immer] (TP6) On peut aussi réassigner une propriété avec un nouveau tableau (filter) : les deux styles fonctionnent.
          state.items = state.items.filter((item) => item.id !== action.payload);
        }
      }

      recalculateTotals(state);
    },

    clearCart: (state) => {
      state.items = [];
      state.discountPercent = 0;
      state.promoError = '';
      recalculateTotals(state); // remet les totaux à 0 (store.subscribe videra techstore_cart)
    },

    // [NOTION: Défi 2 code promo] (TP6) applyPromoCode(code) : POLY2027 (insensible à la casse/espaces) -> 20 % de remise, sinon message d'erreur.
    applyPromoCode: (state, action) => {
      const code = String(action.payload || '').trim().toUpperCase();
      if (code === PROMO_CODE) {
        state.discountPercent = PROMO_PERCENT;
        state.promoError = '';
      } else {
        state.discountPercent = 0;
        state.promoError = 'Code promo invalide';
      }
      recalculateTotals(state);
    }
  }
});

// [NOTION: Actions auto-générées] (TP6) cartSlice.actions contient un action creator par reducer : pas besoin d'écrire les types à la main.
export const { addItem, removeItem, clearCart, applyPromoCode } = cartSlice.actions;

// Le reducer est branché dans store.js sous la clé "cart"
export default cartSlice.reducer;
