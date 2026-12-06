# Index des notions — TP6 — TechStore (Context API + Redux Toolkit)

Chaque notion est marquée dans le code par une ligne `[NOTION: ...]` placée **juste au-dessus** du code concerné.
Recherche rapide : `grep -rn "NOTION:" src` (ou Ctrl+Shift+F « NOTION: » dans VS Code). Le numéro de ligne indique la ligne du commentaire ; le code est juste en dessous.

| Notion | Fichier:ligne | En une phrase |
|---|---|---|
| Action | `src/redux/cartSlice.js:56` | dispatch(addItem(product)) envoie { type: 'cart/addItem', payload: product } ; on lit action.payload. |
| Action | `src/redux/uiSlice.js:14` | showToast('texte') produit { type: 'ui/showToast', payload: 'texte' } ; le payload est lu ici. |
| Actions auto-générées | `src/redux/cartSlice.js:108` | cartSlice.actions contient un action creator par reducer : pas besoin d'écrire les types à la main. |
| Composant contrôlé | `src/components/Cart.jsx:63` | L'input a value={code} + onChange : sa valeur vit dans l'état React. |
| Context Provider | `src/context/ThemeContext.jsx:30` | Tout ce qui est mis dans value devient lisible par les descendants ; quand value change, les consommateurs se re-rendent. |
| Context Provider | `src/main.jsx:18` | ThemeProvider diffuse { theme, toggleTheme } à tous ses descendants (voir ThemeContext.jsx). |
| Context vs Redux | `src/context/ThemeContext.jsx:10` | Thème = donnée simple, peu de mises à jour -> Context API ; panier = logique riche, nombreuses actions, traçable -> Redux Toolkit. |
| Défi 1 localStorage techstore_cart | `src/redux/cartSlice.js:13` | Au chargement, on relit le panier sauvegardé ; try/catch + \|\| [] : si la clé manque ou est corrompue, panier vide. |
| Défi 1 localStorage techstore_cart | `src/redux/store.js:16` | Sauvegarde du panier dans store.subscribe, après chaque action : hors des reducers, qui restent purs. |
| Défi 2 code promo | `src/components/Cart.jsx:22` | À la soumission, on dispatch applyPromoCode(code) : le reducer valide POLY2027 et calcule -20 %. |
| Défi 2 code promo | `src/redux/cartSlice.js:27` | Montant après remise, arrondi au centime : total × (100 − %) / 100. |
| Défi 2 code promo | `src/redux/cartSlice.js:93` | applyPromoCode(code) : POLY2027 (insensible à la casse/espaces) -> 20 % de remise, sinon message d'erreur. |
| Défi 3 uiSlice toast | `src/components/NotificationToast.jsx:15` | À chaque nouvelle notification (id change), on programme hideToast dans 3 s, même pour le même produit. |
| Défi 3 uiSlice toast | `src/redux/uiSlice.js:6` | Second slice dédié à l'UI : on sépare l'état du panier de l'état d'affichage. |
| Flux unidirectionnel | `src/components/ProductList.jsx:27` | Clic -> dispatch(action) -> reducer -> nouvel état dans le store -> useSelector re-rend Navbar/Cart. |
| Hook personnalisé useTheme | `src/context/ThemeContext.jsx:38` | Enveloppe useContext(ThemeContext) : un seul import pour les composants + garde qui lève une erreur claire si on oublie <ThemeProvider>. |
| Immer | `src/redux/cartSlice.js:61` | On "mute" un brouillon (draft) : Immer en déduit un NOUVEL état immuable. Syntaxe permise UNIQUEMENT dans createSlice/createReducer. |
| Immer | `src/redux/cartSlice.js:78` | On peut aussi réassigner une propriété avec un nouveau tableau (filter) : les deux styles fonctionnent. |
| Prop drilling | `src/App.jsx:20` | LE PROBLÈME évité : sans Context/Redux, App devrait passer theme et le panier en props à travers chaque niveau, même aux composants qui ne s'en servent pas. Ici : aucune prop. |
| Reducer pur | `src/redux/cartSlice.js:35` | Pas de localStorage dans recalculateTotals : l'effet de bord est déplacé dans store.subscribe (store.js). |
| Reducer pur | `src/redux/cartSlice.js:55` | (state, action) => nouvel état : même entrée = même sortie, sans appel réseau ni aléatoire. |
| Redux Provider | `src/main.jsx:16` | <Provider store={store}> rend le store accessible à TOUS les composants via useSelector / useDispatch, sans passer de props. |
| Rendu conditionnel | `src/components/Cart.jsx:36` | Ternaire : message "vide" OU liste des articles + totaux. |
| Rendu conditionnel | `src/components/NotificationToast.jsx:24` | return null = le composant n'affiche rien. |
| configureStore | `src/redux/store.js:8` | Crée LE store (source de vérité unique) en combinant les reducers ; active aussi Redux DevTools et les vérifications de mutation en dev. |
| createContext | `src/context/ThemeContext.jsx:7` | Crée le "canal" de données, une seule fois, HORS de tout composant ; null = valeur par défaut si aucun Provider au-dessus. |
| createRoot | `src/main.jsx:13` | Crée la racine React sur #root et y rend l'arbre ; StrictMode double les rendus/effets en dev pour détecter les bugs. |
| createSlice | `src/redux/cartSlice.js:50` | Un seul appel définit name + initialState + reducers ; Redux Toolkit génère les actions (type 'cart/addItem', ...) et le reducer. |
| createSlice | `src/redux/uiSlice.js:9` | Regroupe nom + état initial + reducers ; génère automatiquement les action creators (showToast, hideToast). |
| dispatch | `src/components/Cart.jsx:48` | Chaque bouton envoie une action : removeItem(id) / addItem(item). |
| key dans les listes | `src/components/Cart.jsx:41` | key={item.id} : identifiant stable de chaque ligne du panier. |
| key dans les listes | `src/components/ProductList.jsx:18` | map() génère une carte par produit ; key={product.id} unique et stable permet à React d'identifier chaque élément. |
| useContext | `src/App.jsx:13` | Via le hook useTheme, App lit le thème partagé sans le recevoir en prop. |
| useContext | `src/components/Navbar.jsx:10` | Via useTheme : lecture du thème ET de la fonction toggleTheme fournies par ThemeProvider. |
| useContext | `src/context/ThemeContext.jsx:40` | Lit la value du Provider le plus proche au-dessus dans l'arbre. |
| useDispatch | `src/components/Cart.jsx:14` | dispatch envoie les actions générées par createSlice au store. |
| useDispatch | `src/components/ProductList.jsx:12` | Récupère la fonction dispatch : seul moyen pour un composant de demander une modification du store. |
| useEffect cleanup | `src/components/NotificationToast.jsx:19` | clearTimeout annule l'ancien minuteur si l'effet se relance (nouveau message) ou si le composant est démonté. |
| useSelector | `src/components/Cart.jsx:11` | Lit l'état du panier dans le store ; le composant se re-rend quand la valeur sélectionnée (ici tout state.cart) change. |
| useSelector | `src/components/Navbar.jsx:13` | On sélectionne la plus petite donnée utile (totalCount) : Navbar ne se re-rend que si CE nombre change. |
| useSelector | `src/components/NotificationToast.jsx:10` | Lit uniquement le slice ui (message + visible) : le toast ne dépend pas du panier. |
| État local vs global | `src/components/Cart.jsx:18` | Le texte tapé ne concerne que ce formulaire -> useState local ; seul le code validé part dans Redux. |
