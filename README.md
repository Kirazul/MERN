# Compteur React

Application React illustrant les deux hooks fondamentaux : **`useState`** (état local) et **`useEffect`** (effets de bord, persistance, abonnements et nettoyage).

| | |
|---|---|
| **Module** | MERN Stack — TP 5 |
| **Auteur** | Mohamed Aziz Mansour |
| **Établissement** | École Polytechnique de Sousse, 2026-2027 |

---

## Fonctionnalités

| Fonction | Hook utilisé | Fichier |
|---|---|---|
| En-tête avec titre, sous-titre et date du jour | props | `Header.jsx` |
| Incrément / décrément / remise à zéro | `useState` | `Counter.jsx` |
| Pas variable (1, 2, 5, 10) | `useState` | `Counter.jsx` |
| Couleur selon le signe (vert / rouge / gris) | rendu conditionnel | `Counter.jsx` |
| Titre de l'onglet synchronisé (`Compteur : 7`) | `useEffect` sur `[count]` | `Counter.jsx` |
| Valeur conservée après F5 | `localStorage` + initialisation paresseuse | `Counter.jsx` |
| Chronomètre avec pause / reprise | `useEffect` + `setInterval` + nettoyage | `AutoTimer.jsx` |
| Afficher / masquer le chronomètre (démontage) | rendu conditionnel | `App.jsx` |

### Défis réalisés

| Défi | Description |
|---|---|
| 1 — Seuil limite | Le compteur reste dans l'intervalle [-50, +50] ; une alerte signale le dépassement. |
| 2 — Historique persistant | La liste des actions (`+5, -1, …`) est sauvegardée dans `localStorage` et restaurée au chargement. |
| 3 — Contrôle au clavier | Flèche haut / bas = incrément / décrément, avec écouteur `keydown` retiré au nettoyage. |

## Stack technique

React 19 · Vite 8 · Oxlint

## Structure

```
src/
├── main.jsx                 Monte <App /> dans #root (StrictMode)
├── App.jsx                  Assemble Header, Counter et AutoTimer
├── components/
│   ├── Header.jsx           Composant de présentation (props)
│   ├── Counter.jsx          Compteur, historique, limites, clavier
│   └── AutoTimer.jsx        Chronomètre (setInterval + clearInterval)
├── App.css
└── index.css
```

## Lancement

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # build de production dans dist/
```

## Points clés

**Initialisation paresseuse.** `useState(() => localStorage.getItem(...))` : la fonction n'est exécutée qu'au premier rendu, pas à chaque rendu.

**Tableau de dépendances.**

| Écriture | Exécution de l'effet |
|---|---|
| `useEffect(fn)` | après chaque rendu |
| `useEffect(fn, [])` | une seule fois, au montage |
| `useEffect(fn, [count])` | au montage puis à chaque changement de `count` |

**Fonction de nettoyage.** La fonction retournée par l'effet est appelée avant la ré-exécution de l'effet et au démontage du composant. Sans `clearInterval`, masquer le chronomètre laisserait un intervalle actif en arrière-plan (fuite mémoire).

**Mise à jour fonctionnelle.** `setSeconds(prev => prev + 1)` lit toujours la valeur la plus récente, même dans un `setInterval` créé une seule fois.

**StrictMode.** En développement, React monte, démonte puis remonte chaque composant et appelle deux fois les fonctions de mise à jour : c'est ce qui révèle un nettoyage manquant ou un effet de bord mal placé. Pour cette raison, le gestionnaire clavier réutilise `handleIncrement` / `handleDecrement` plutôt que d'écrire l'historique depuis l'intérieur de `setCount(prev => …)`.

## Validation

Le scénario de test complet (17 vérifications) est décrit dans [`TESTS-VALIDATION.md`](TESTS-VALIDATION.md) ; l'énoncé des défis dans [`DEFIS-A-REALISER.md`](DEFIS-A-REALISER.md).
