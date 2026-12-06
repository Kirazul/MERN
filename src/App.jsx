// App.jsx — Mise en page de TechStore (TP6).
// Lit le thème via le Context ; les enfants vont chercher eux-mêmes leurs données
// (useTheme / useSelector) : aucune prop n'est transmise.

import { useTheme } from './context/ThemeContext';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import NotificationToast from './components/NotificationToast';

export default function App() {
  // --- Données globales ---
  // [NOTION: useContext] (TP6) Via le hook useTheme, App lit le thème partagé sans le recevoir en prop.
  const { theme } = useTheme();

  // --- Rendu ---
  // La classe "light" ou "dark" choisit les couleurs définies dans index.css
  return (
    <div className={`app ${theme}`}>
      {/* [NOTION: Prop drilling] (TP6) LE PROBLÈME évité : sans Context/Redux, App devrait passer theme et le panier en props à travers chaque niveau, même aux composants qui ne s'en servent pas. Ici : aucune prop. */}
      <Navbar />
      <main className="page">
        <ProductList />
        <Cart />
      </main>
      <NotificationToast />
    </div>
  );
}
