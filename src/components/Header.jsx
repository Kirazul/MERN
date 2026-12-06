// Header.jsx — En-tête de l'application (TP5).
// Composant de présentation pur : affiche les props reçues + la date du jour.

import React from 'react';

// [NOTION: Props] (TP5) Header reçoit titre et sousTitre de son parent (App) ; on les déstructure directement dans les paramètres.
// [NOTION: Props en lecture seule] (TP5) Un composant ne modifie JAMAIS ses props : seul le parent qui les fournit peut les changer.
export default function Header({ titre, sousTitre }) {
  // --- Logique JS ---
  // Du JavaScript normal s'exécute avant le return : ici formatage de la date en français.
  const dateDuJour = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // --- Rendu ---
  // [NOTION: JSX] (TP5) Le return décrit l'interface ; {expression} insère une valeur JavaScript dans le balisage.
  return (
    <header className="header">
      <h1>{titre}</h1>
      <p>{sousTitre}</p>
      <small style={{ color: '#94a3b8', display: 'block', marginTop: '6px' }}>
        Date de la session : {dateDuJour}
      </small>
    </header>
  );
}
