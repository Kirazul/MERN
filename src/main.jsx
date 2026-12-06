// =============================================================================
// src/main.jsx -- Point d'entree React (TP7 + TP8)
// Role : monter <App/> dans #root, entoure du Provider Redux (TP8) et du BrowserRouter (TP7).
// =============================================================================
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import { Provider } from 'react-redux';
import { store } from './redux/store';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* [NOTION: Provider Redux] (TP8) Rend le store accessible a tous les composants via useSelector / useDispatch. */}
    <Provider store={store}>
      {/* [NOTION: BrowserRouter] (TP7) Declare UNE seule fois a la racine : il synchronise l'URL (History API) avec l'affichage, sans rechargement de page. */}
      {/* [NOTION: SPA vs MPA] (TP7) Une seule page HTML (index.html) ; React change le contenu selon l'URL au lieu que le serveur renvoie une nouvelle page (MPA). */}
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
