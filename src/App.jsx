// App.jsx — Composant racine du TP5 (compteur).
// Assemble Header (props), Counter (useState/useEffect) et AutoTimer,
// et gère l'affichage/masquage du chronomètre (rendu conditionnel).

import React, { useState } from 'react';
import Header from './components/Header';
import Counter from './components/Counter';
import AutoTimer from './components/AutoTimer';
import './index.css';

// [NOTION: Composant fonctionnel] (TP5) Un composant = une fonction JS qui retourne du JSX ; nom en Majuscule pour que React le distingue d'une balise HTML.
export default function App() {
  // --- State ---
  // [NOTION: useState] (TP5) État local booléen : true = chronomètre affiché ; le changer provoque un nouveau rendu de App.
  const [showTimer, setShowTimer] = useState(true);

  // --- Rendu ---
  return (
    // [NOTION: className] (TP5) En JSX on écrit className (et non class, mot réservé JavaScript) pour appliquer une classe CSS.
    <div className="app-container">
      {/* [NOTION: Props] (TP5) On passe des données au composant enfant comme des attributs HTML : titre et sousTitre arrivent dans l'objet props de Header. */}
      <Header
        titre="Mon Super Compteur React"
        sousTitre="Maitrise des Hooks fondamentaux useState et useEffect"
      />
      <Counter />
      {/* [NOTION: Gestion d'événement] (TP5) onClick reçoit une fonction (pas un appel) ; ici elle inverse showTimer. */}
      <button 
        className="btn btn-reset" 
        onClick={() => setShowTimer(!showTimer)}
        style={{ margin: '1rem auto', display: 'block' }} // style inline = objet JS en camelCase (double accolades)
      >
        {showTimer ? 'Masquer le Chronometre' : 'Afficher le Chronometre'}
      </button>
      {/* [NOTION: Rendu conditionnel] (TP5) {condition && <X/>} : si showTimer devient false, AutoTimer est DÉMONTÉ, ce qui déclenche son cleanup (clearInterval). */}
      {showTimer && <AutoTimer />}
    </div>
  );
}
