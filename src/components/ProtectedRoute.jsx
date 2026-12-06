// =============================================================================
// src/components/ProtectedRoute.jsx -- Garde de route cote client (TP8)
// Role : n'affiche ses enfants que si un utilisateur est connecte, sinon redirige vers /login.
// =============================================================================
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// [NOTION: ProtectedRoute] (TP8) Confort UX seulement : on peut contourner le JS du navigateur ; la vraie securite est le middleware protect cote serveur (401).
export default function ProtectedRoute({ children }) {
  const user = useSelector((state) => state.auth.user);
  // [NOTION: Navigate] (TP8) Redirection declarative ; "replace" remplace l'entree d'historique -> le bouton Retour ne ramene pas sur la page protegee.
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
