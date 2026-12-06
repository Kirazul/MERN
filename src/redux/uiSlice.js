// uiSlice.js — Slice d'interface (TP6, défi 3).
// Gère l'état de la notification toast : message + visibilité.

import { createSlice } from '@reduxjs/toolkit';

// [NOTION: Défi 3 uiSlice toast] (TP6) Second slice dédié à l'UI : on sépare l'état du panier de l'état d'affichage.
const initialState = { message: '', visible: false, id: 0 }; // id : change à chaque notification

// [NOTION: createSlice] (TP6) Regroupe nom + état initial + reducers ; génère automatiquement les action creators (showToast, hideToast).
export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // [NOTION: Action] (TP6) showToast('texte') produit { type: 'ui/showToast', payload: 'texte' } ; le payload est lu ici.
    showToast: (state, action) => {
      state.message = action.payload; // syntaxe mutante autorisée grâce à Immer
      state.visible = true;
      state.id += 1; // nouvelle notification -> l'effet du toast se relance (délai de 3 s complet)
    },
    hideToast: (state) => {
      state.visible = false;
    }
  }
});

export const { showToast, hideToast } = uiSlice.actions;

export default uiSlice.reducer;
