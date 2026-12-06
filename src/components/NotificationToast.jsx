// NotificationToast.jsx — Notification verte (TP6, défi 3).
// Affiche state.ui.message puis se masque automatiquement après 3 secondes.

import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { hideToast } from '../redux/uiSlice';

export default function NotificationToast() {
  // --- Redux ---
  // [NOTION: useSelector] (TP6) Lit uniquement le slice ui (message + visible) : le toast ne dépend pas du panier.
  const { message, visible, id } = useSelector((state) => state.ui);
  const dispatch = useDispatch();

  // --- Effets ---
  // [NOTION: Défi 3 uiSlice toast] (TP6) À chaque nouvelle notification (id change), on programme hideToast dans 3 s.
  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => dispatch(hideToast()), 3000);
    // [NOTION: useEffect cleanup] (TP6) clearTimeout annule l'ancien minuteur si l'effet se relance (nouveau message) ou si le composant est démonté.
    return () => clearTimeout(timer);
  }, [visible, message, id, dispatch]);

  // --- Rendu ---
  // [NOTION: Rendu conditionnel] (TP6) return null = le composant n'affiche rien.
  if (!visible) return null;

  return (
    <div className="toast" role="status">
      {message}
    </div>
  );
}
