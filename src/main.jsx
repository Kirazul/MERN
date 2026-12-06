// main.jsx — Point d'entrée de l'application (TP5).
// Monte le composant racine <App /> dans la div #root de index.html.

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// [NOTION: createRoot] (TP5) API React 18+/19 : crée la racine React sur #root puis .render() y affiche l'arbre de composants.
createRoot(document.getElementById('root')).render(
  // [NOTION: StrictMode] (TP5) Mode développement uniquement : React invoque 2 fois rendus et effets (montage → nettoyage → remontage) pour révéler les effets mal nettoyés ; aucun effet en production.
  <StrictMode>
    <App />
  </StrictMode>,
)
