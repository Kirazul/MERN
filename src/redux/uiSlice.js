import { createSlice } from '@reduxjs/toolkit';

// Défi 3 : second slice dédié à l'interface (notifications toast)
const initialState = { message: '', visible: false };

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    showToast: (state, action) => {
      state.message = action.payload;
      state.visible = true;
    },
    hideToast: (state) => {
      state.visible = false;
    }
  }
});

export const { showToast, hideToast } = uiSlice.actions;

export default uiSlice.reducer;
