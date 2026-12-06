import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'techstore_cart';
const PROMO_CODE = 'POLY2027';
const PROMO_PERCENT = 20;

// Défi 1 : lecture du panier sauvegardé (JSON.parse(...) || [])
function chargerPanier() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

const recalculateTotals = (state) => {
  state.totalCount = state.items.reduce((sum, item) => sum + item.quantity, 0);
  state.totalPrice = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Défi 2 : montant après remise
  state.discountedPrice = Math.round(state.totalPrice * (100 - state.discountPercent)) / 100;

  // Défi 1 : sauvegarde automatique à chaque modification du panier
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
};

const initialState = {
  items: chargerPanier(),
  totalCount: 0,
  totalPrice: 0,
  discountPercent: 0, // Défi 2
  discountedPrice: 0,
  promoError: ''
};
recalculateTotals(initialState); // totaux recalculés au démarrage (F5)

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const existing = state.items.find((item) => item.id === action.payload.id);

      if (existing) {
        // Grâce à Immer, la mutation directe produit un snapshot immuable
        existing.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }

      recalculateTotals(state);
    },

    removeItem: (state, action) => {
      const existing = state.items.find((item) => item.id === action.payload);

      if (existing) {
        if (existing.quantity > 1) {
          existing.quantity -= 1;
        } else {
          state.items = state.items.filter((item) => item.id !== action.payload);
        }
      }

      recalculateTotals(state);
    },

    clearCart: (state) => {
      state.items = [];
      state.discountPercent = 0;
      state.promoError = '';
      recalculateTotals(state); // remet les totaux à 0 et vide techstore_cart
    },

    // Défi 2 : code promo POLY2027 -> 20 % de remise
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

export const { addItem, removeItem, clearCart, applyPromoCode } = cartSlice.actions;

export default cartSlice.reducer;
