// ThemeContext.jsx — État global du thème clair/sombre via la Context API (TP6).
// Contient : le contexte, son Provider (état + persistance) et le hook personnalisé useTheme.
// Choix : le thème est simple et change rarement -> Context suffit (Redux est réservé au panier).

import React, { createContext, useState, useContext, useEffect } from 'react';

// [NOTION: createContext] (TP6) Crée le "canal" de données, une seule fois, HORS de tout composant ; null = valeur par défaut si aucun Provider au-dessus.
export const ThemeContext = createContext(null);

// [NOTION: Context vs Redux] (TP6) Thème = donnée simple, peu de mises à jour -> Context API ; panier = logique riche, nombreuses actions, traçable -> Redux Toolkit.
export function ThemeProvider({ children }) {
  // --- State ---
  // État interne du thème, restauré depuis localStorage (init paresseuse)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('app_theme') || 'light';
  });

  // --- Effets ---
  // Persistance du thème à chaque changement (bonus, même principe que le défi 1)
  useEffect(() => {
    localStorage.setItem('app_theme', theme);
  }, [theme]);

  // --- Handlers ---
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light')); // mise à jour fonctionnelle
  };

  // --- Rendu ---
  // [NOTION: Context Provider] (TP6) Tout ce qui est mis dans value devient lisible par les descendants ; quand value change, les consommateurs se re-rendent.
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// [NOTION: Hook personnalisé useTheme] (TP6) Enveloppe useContext(ThemeContext) : un seul import pour les composants + garde qui lève une erreur claire si on oublie <ThemeProvider>.
export function useTheme() {
  // [NOTION: useContext] (TP6) Lit la value du Provider le plus proche au-dessus dans l'arbre.
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme doit etre utilise a l\'interieur d\'un <ThemeProvider>');
  }
  return context; // { theme, toggleTheme }
}
