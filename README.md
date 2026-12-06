# TechStore — État global en React

Boutique de démonstration comparant deux solutions de gestion d'état global : **Context API** (`useContext`) pour le thème et **Redux Toolkit** pour le panier.

| | |
|---|---|
| **Module** | MERN Stack — TP 6 |
| **Auteur** | Mohamed Aziz Mansour |
| **Établissement** | École Polytechnique de Sousse, 2026-2027 |

---

## Problème traité : le *prop drilling*

Sans état global, une donnée utilisée par un composant profond (le nombre d'articles dans la `Navbar`) doit être transmise par props à travers des composants qui ne s'en servent pas. Context et Redux permettent à chaque composant de lire directement la donnée dont il a besoin.

## Fonctionnalités

- Catalogue de 4 produits, ajout au panier.
- Panier : quantité +/-, suppression automatique à 0, bouton « Vider ».
- Totaux recalculés automatiquement (nombre d'articles, montant en DT).
- Badge du panier dans la barre de navigation.
- Thème clair / sombre, conservé après rechargement (`localStorage`).

### Défis réalisés

| Défi | Réalisation |
|---|---|
| 1 — Panier persistant (★) | `items` lu depuis `localStorage('techstore_cart')` au démarrage, sauvegardé dans `recalculateTotals` : le panier et le badge survivent à F5 |
| 2 — Code promo (★★) | Reducer `applyPromoCode` : `POLY2027` donne 20 % de remise (`discountPercent`), montant remisé affiché en vert |
| 3 — Notifications toast (★★★) | Second slice `uiSlice` (`showToast` / `hideToast`), composant `NotificationToast` masqué après 3 s |

## Stack technique

React 19 · Vite 8 · Redux Toolkit 2 · React-Redux 9

## Structure

```
src/
├── main.jsx                  <Provider store> puis <ThemeProvider> autour de <App />
├── App.jsx                   Applique la classe light / dark
├── context/
│   └── ThemeContext.jsx      createContext, ThemeProvider, hook useTheme()
├── redux/
│   ├── store.js              configureStore({ reducer: { cart, ui } })
│   ├── cartSlice.js          addItem, removeItem, clearCart, applyPromoCode + localStorage
│   └── uiSlice.js            showToast, hideToast
├── components/
│   ├── Navbar.jsx            Lit le thème (Context) et totalCount (Redux)
│   ├── ProductList.jsx       dispatch(addItem(product))
│   ├── Cart.jsx              Panier, code promo, dispatch des actions
│   └── NotificationToast.jsx Notification verte (3 s)
└── data/products.js
```

## Lancement

```bash
npm install
npm run dev        # http://localhost:5173
```

## Flux de données

**Thème (Context)**

```
ThemeProvider (useState + localStorage)
   └─ value = { theme, toggleTheme }
        ├─ App     : useContext → classe CSS
        └─ Navbar  : useContext → bouton de bascule
```

**Panier (Redux, flux unidirectionnel)**

```
Clic « + Ajouter »  →  dispatch(addItem(produit))  →  reducer cartSlice
      ↑                                                     ↓
 re-rendu ciblé   ←   useSelector(state => state.cart…)  ←  nouveau state dans le store
```

## Points clés

**Context API** — `createContext` crée le canal, le *Provider* diffuse une `value`, `useContext` la lit. Adapté aux données qui changent rarement (thème, langue, utilisateur connecté). Tout consommateur se re-rend quand la `value` change.

**Redux Toolkit**

| Notion | Rôle dans le projet |
|---|---|
| Store | Source unique de vérité : `{ cart: { items, totalCount, totalPrice } }` |
| Slice | État initial + reducers + actions générées (`cartSlice`) |
| Action | Objet `{ type: 'cart/addItem', payload: produit }` |
| Reducer | Fonction pure : (état, action) → nouvel état |
| `useSelector` | Abonnement à une partie précise du store |
| `useDispatch` | Envoi d'une action |

**Immer** — dans un reducer RTK, on peut écrire `existing.quantity += 1` : Immer travaille sur un brouillon et produit un nouvel objet immuable. Hors d'un reducer, muter l'état reste interdit.

**Sélecteurs ciblés** — la `Navbar` lit uniquement `state.cart.totalCount` ; elle ne se re-rend que si ce nombre change.

| Critère | Context | Redux Toolkit |
|---|---|---|
| Dépendance | Aucune (natif React) | `@reduxjs/toolkit`, `react-redux` |
| Re-rendus | Tous les consommateurs | Seulement les sélecteurs concernés |
| Outils | — | Redux DevTools (historique, *time travel*) |
| Usage typique | Thème, langue, session | Panier, données métier, logique complexe |

## Scénario de test

1. Ajouter 1 écran (850 DT) et 2 claviers (2 × 180 DT).
2. Attendu : badge **3**, total **1210 DT**, deux lignes dans le panier.
3. Saisir `POLY2027` puis « Appliquer » : remise de 20 %, **968 DT** en vert.
4. Recharger (F5) : le panier, le badge et le thème sont conservés.
5. Chaque clic sur « + Ajouter » affiche une notification verte pendant 3 secondes.
