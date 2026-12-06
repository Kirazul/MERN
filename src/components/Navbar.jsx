// Navbar.jsx — Barre de navigation (TP6).
// Consomme les DEUX états globaux : le thème (Context) et le nombre d'articles (Redux).

import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useSelector } from 'react-redux';

export default function Navbar() {
  // --- Données globales ---
  // [NOTION: useContext] (TP6) Via useTheme : lecture du thème ET de la fonction toggleTheme fournies par ThemeProvider.
  const { theme, toggleTheme } = useTheme();

  // [NOTION: useSelector] (TP6) On sélectionne la plus petite donnée utile (totalCount) : Navbar ne se re-rend que si CE nombre change.
  const totalCount = useSelector(
    (state) => state.cart.totalCount
  );

  // --- Rendu ---
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h2>
          TechStore <span className="badge-mern">MERN S6</span>
        </h2>
      </div>

      <div className="nav-actions">
        <button
          className="btn-theme-toggle"
          onClick={toggleTheme}
        >
          {theme === 'light' ? 'Mode Sombre' : 'Mode Clair'}
        </button>

        <div className="cart-badge">
          <span className="badge-count">{totalCount}</span>
        </div>
      </div>
    </nav>
  );
}
