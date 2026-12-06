// AutoTimer.jsx — Chronomètre automatique (TP5).
// Démontre useEffect avec dépendance, setInterval, la mise à jour fonctionnelle
// et le cleanup (clearInterval) au changement d'état ou au démontage.

import React, { useState, useEffect } from 'react';

export default function AutoTimer() {
  // --- State ---
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  // --- Effets ---
  // [NOTION: useEffect dépendances] (TP5) [isRunning] : l'effet s'exécute au montage puis UNIQUEMENT quand isRunning change (pause/reprise).
  useEffect(() => {
    let intervalId = null;

    if (isRunning) {
      // Démarrage du timer : une incrémentation chaque seconde
      intervalId = setInterval(() => {
        // [NOTION: Mise à jour fonctionnelle] (TP5) prev => prev + 1 lit toujours la valeur la plus récente ; avec seconds + 1, la closure resterait figée à 0.
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    // [NOTION: useEffect cleanup] (TP5) La fonction retournée est appelée avant la ré-exécution de l'effet (isRunning change) et au démontage (masquage dans App) : clearInterval évite une fuite / un timer fantôme.
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isRunning]);

  // --- Rendu ---
  return (
    <div className="timer-box">
      <span>Chronometre automatique : <strong>{seconds}s</strong></span>
      <button
        className="btn"
        style={{ padding: '4px 10px', fontSize: '0.8rem' }}
        onClick={() => setIsRunning(!isRunning)}
      >
        {isRunning ? 'Pause' : 'Reprendre'}
      </button>
    </div>
  );
}
