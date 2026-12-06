// Counter.jsx — Cœur du TP5 : compteur avec pas réglable, historique et persistance.
// Notions : useState (init paresseuse, immutabilité), useEffect (dépendances, cleanup),
// localStorage (défi 2), limites ±50 (défi 1), contrôle clavier (défi 3), select contrôlé.

import React, { useState, useEffect } from 'react';

export default function Counter() {
  // --- State ---
  // [NOTION: useState init paresseuse] (TP5) On passe une FONCTION à useState : elle n'est exécutée qu'au 1er rendu, donc localStorage n'est lu qu'une fois.
  // [NOTION: localStorage] (TP5) Restauration : la valeur sauvegardée (texte) est reconvertie en nombre, sinon 0.
  const [count, setCount] = useState(() => {
    const sauvegarde = localStorage.getItem('mon_compteur_valeur');
    return sauvegarde !== null ? parseInt(sauvegarde, 10) : 0;
  });
  
  // [NOTION: useState] (TP5) Chaque donnée qui change l'affichage a son propre état ; l'appel du setter déclenche un nouveau rendu.
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState('Aucun clic pour le moment');
  const [totalClics, setTotalClics] = useState(0);
  
  // [NOTION: Défi 2 localStorage historique] (TP5) Historique restauré au démarrage : JSON.parse retransforme le texte stocké en tableau.
  const [historique, setHistorique] = useState(() => {
    const sauvegarde = localStorage.getItem('mon_compteur_historique');
    return sauvegarde !== null ? JSON.parse(sauvegarde) : [];
  });

  // --- Effets ---
  // [NOTION: useEffect dépendances] (TP5) [count] : l'effet ne se relance que quand count change. Rappel : sans tableau = après chaque rendu ; [] = une seule fois au montage.
  // [NOTION: document.title] (TP5) Effet de bord typique : modifier le titre de l'onglet est hors du rendu React, donc dans un useEffect.
  useEffect(() => {
    document.title = 'Compteur : ' + count;
  }, [count]);

  // [NOTION: localStorage] (TP5) Sauvegarde automatique : à chaque changement de count on écrit la valeur (localStorage ne stocke que des chaînes).
  useEffect(() => {
    localStorage.setItem('mon_compteur_valeur', count.toString());
  }, [count]);

  // [NOTION: Défi 2 localStorage historique] (TP5) Le tableau est sérialisé avec JSON.stringify à chaque modification de historique.
  useEffect(() => {
    localStorage.setItem('mon_compteur_historique', JSON.stringify(historique));
  }, [historique]);

  // --- Handlers ---
  const handleIncrement = () => {
    // [NOTION: Défi 1 limite ±50] (TP5) On vérifie AVANT de modifier l'état : si on dépasse 50, alerte et on sort sans rien changer.
    if (count + step > 50) {
      alert('Seuil maximal de 50 atteint !');
      return;
    }
    
    const nouveauCompte = count + step;
    setCount(nouveauCompte);
    setMessage('Ajout de ' + step);
    setTotalClics(totalClics + 1);
    const action = '+' + step;
    // [NOTION: Immutabilité] (TP5) On crée un NOUVEAU tableau [...ancien, x] au lieu de push : React compare les références, un push ne déclencherait pas de rendu.
    setHistorique([...historique, action]);
  };

  const handleDecrement = () => {
    // [NOTION: Défi 1 limite ±50] (TP5) Même garde côté négatif : on bloque en dessous de -50.
    if (count - step < -50) {
      alert('Seuil minimal de -50 atteint !');
      return;
    }
    
    const nouveauCompte = count - step;
    setCount(nouveauCompte);
    setMessage('Retrait de ' + step);
    setTotalClics(totalClics + 1);
    const action = '-' + step;
    setHistorique([...historique, action]); // nouveau tableau (immutabilité)
  };

  const handleReset = () => {
    setCount(0);
    setMessage('Remise a zero');
    setTotalClics(totalClics + 1);
    setHistorique([]); // nouveau tableau vide -> l'effet de sauvegarde vide aussi le localStorage
  };

  // Classe CSS dynamique selon le signe du compteur (vert / rouge / neutre)
  const getStyleClass = () => {
    if (count > 0) return 'counter-display positive';
    if (count < 0) return 'counter-display negative';
    return 'counter-display zero';
  };

  // [NOTION: Défi 3 clavier] (TP5) Flèches Haut/Bas = handleIncrement/handleDecrement : mêmes limites et même historique que les boutons.
  // Pas d'effet de bord dans un updater setCount(prev => ...) : en StrictMode React l'appelle 2 fois en dev (historique/alertes doublés).
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowUp') handleIncrement();
      else if (e.key === 'ArrowDown') handleDecrement();
    };

    window.addEventListener('keydown', handleKeyDown);

    // [NOTION: useEffect cleanup] (TP5) removeEventListener retire l'ancien écouteur (qui voit d'anciennes valeurs) avant d'en poser un nouveau, et au démontage : pas d'écouteurs empilés.
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [count, step, historique, totalClics]); // valeurs lues par les handlers -> l'écouteur est recréé quand elles changent

  // --- Rendu ---
  return (
    <div className="counter-card">
      {/* [NOTION: className] (TP5) className dynamique : la valeur vient d'une fonction JS évaluée à chaque rendu. */}
      <div className={getStyleClass()}>{count}</div>
      <div className="btn-group">
        <button className="btn btn-dec" onClick={handleDecrement}>-{step}</button>
        <button className="btn btn-reset" onClick={handleReset}>Reset</button>
        <button className="btn btn-inc" onClick={handleIncrement}>+{step}</button>
      </div>
      <div className="step-control">
        <label>Pas d'incrementation : </label>
        {/* [NOTION: Composant contrôlé] (TP5) value={step} + onChange : React est la seule source de vérité du select ; parseInt car e.target.value est une chaîne. */}
        <select value={step} onChange={(e) => setStep(parseInt(e.target.value, 10))}>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="5">5</option>
          <option value="10">10</option>
        </select>
      </div>
      <div className="history-card">
        <p><strong>Derniere action : </strong>{message}</p>
        <p><strong>Total des clics : </strong>{totalClics}</p>
        {/* [NOTION: Rendu conditionnel] (TP5) L'historique ne s'affiche que s'il contient au moins une action. */}
        {/* [NOTION: key dans les listes] (TP5) Ici join() produit une seule chaîne, donc pas de key ; si on faisait historique.map(...), chaque élément devrait avoir une key unique et stable. */}
        {historique.length > 0 && (
          <p><strong>Historique : </strong>{historique.join(', ')}</p>
        )}
      </div>
    </div>
  );
}
