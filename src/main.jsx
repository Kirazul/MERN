// main.jsx — Point d'entrée de TechStore (TP6).
// Enveloppe <App /> dans les deux "fournisseurs" d'état global :
// le store Redux (panier, toast) et le ThemeProvider (Context API, thème).

import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import { ThemeProvider } from './context/ThemeContext';
import App from './App';
import './index.css';

// [NOTION: createRoot] (TP6) Crée la racine React sur #root et y rend l'arbre ; StrictMode double les rendus/effets en dev pour détecter les bugs.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* [NOTION: Redux Provider] (TP6) <Provider store={store}> rend le store accessible à TOUS les composants via useSelector / useDispatch, sans passer de props. */}
    <Provider store={store}>
      {/* [NOTION: Context Provider] (TP6) ThemeProvider diffuse { theme, toggleTheme } à tous ses descendants (voir ThemeContext.jsx). */}
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </Provider>
  </React.StrictMode>
);
