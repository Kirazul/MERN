# Index des notions — TP5 — Compteur React (useState / useEffect)

Chaque notion est marquée dans le code par une ligne `[NOTION: ...]` placée **juste au-dessus** du code concerné.
Recherche rapide : `grep -rn "NOTION:" src` (ou Ctrl+Shift+F « NOTION: » dans VS Code). Le numéro de ligne indique la ligne du commentaire ; le code est juste en dessous.

| Notion | Fichier:ligne | En une phrase |
|---|---|---|
| Composant contrôlé | `src/components/Counter.jsx:118` | value={step} + onChange : React est la seule source de vérité du select ; parseInt car e.target.value est une chaîne. |
| Composant fonctionnel | `src/App.jsx:11` | Un composant = une fonction JS qui retourne du JSX ; nom en Majuscule pour que React le distingue d'une balise HTML. |
| Défi 1 limite ±50 | `src/components/Counter.jsx:46` | On vérifie AVANT de modifier l'état : si on dépasse 50, alerte et on sort sans rien changer. |
| Défi 1 limite ±50 | `src/components/Counter.jsx:62` | Même garde côté négatif : on bloque en dessous de -50. |
| Défi 2 localStorage historique | `src/components/Counter.jsx:21` | Historique restauré au démarrage : JSON.parse retransforme le texte stocké en tableau. |
| Défi 2 localStorage historique | `src/components/Counter.jsx:39` | Le tableau est sérialisé avec JSON.stringify à chaque modification de historique. |
| Défi 3 clavier | `src/components/Counter.jsx:90` | Flèches Haut/Bas = handleIncrement/handleDecrement : mêmes limites et même historique que les boutons. |
| Gestion d'événement | `src/App.jsx:27` | onClick reçoit une fonction (pas un appel) ; ici elle inverse showTimer. |
| Immutabilité | `src/components/Counter.jsx:57` | On crée un NOUVEAU tableau [...ancien, x] au lieu de push : React compare les références, un push ne déclencherait pas de rendu. |
| JSX | `src/components/Header.jsx:19` | Le return décrit l'interface ; {expression} insère une valeur JavaScript dans le balisage. |
| Mise à jour fonctionnelle | `src/components/AutoTimer.jsx:20` | prev => prev + 1 lit toujours la valeur la plus récente ; avec seconds + 1, la closure resterait figée à 0. |
| Props | `src/App.jsx:21` | On passe des données au composant enfant comme des attributs HTML : titre et sousTitre arrivent dans l'objet props de Header. |
| Props | `src/components/Header.jsx:6` | Header reçoit titre et sousTitre de son parent (App) ; on les déstructure directement dans les paramètres. |
| Props en lecture seule | `src/components/Header.jsx:7` | Un composant ne modifie JAMAIS ses props : seul le parent qui les fournit peut les changer. |
| Rendu conditionnel | `src/App.jsx:35` | {condition && <X/>} : si showTimer devient false, AutoTimer est DÉMONTÉ, ce qui déclenche son cleanup (clearInterval). |
| Rendu conditionnel | `src/components/Counter.jsx:129` | L'historique ne s'affiche que s'il contient au moins une action. |
| StrictMode | `src/main.jsx:11` | Mode développement uniquement : React invoque 2 fois rendus et effets (montage → nettoyage → remontage) pour révéler les effets mal nettoyés ; aucun effet en production. |
| className | `src/App.jsx:19` | En JSX on écrit className (et non class, mot réservé JavaScript) pour appliquer une classe CSS. |
| className | `src/components/Counter.jsx:109` | className dynamique : la valeur vient d'une fonction JS évaluée à chaque rendu. |
| createRoot | `src/main.jsx:9` | API React 18+/19 : crée la racine React sur #root puis .render() y affiche l'arbre de composants. |
| document.title | `src/components/Counter.jsx:29` | Effet de bord typique : modifier le titre de l'onglet est hors du rendu React, donc dans un useEffect. |
| key dans les listes | `src/components/Counter.jsx:130` | Ici join() produit une seule chaîne, donc pas de key ; si on faisait historique.map(...), chaque élément devrait avoir une key unique et stable. |
| localStorage | `src/components/Counter.jsx:10` | Restauration : la valeur sauvegardée (texte) est reconvertie en nombre, sinon 0. |
| localStorage | `src/components/Counter.jsx:34` | Sauvegarde automatique : à chaque changement de count on écrit la valeur (localStorage ne stocke que des chaînes). |
| useEffect cleanup | `src/components/AutoTimer.jsx:25` | La fonction retournée est appelée avant la ré-exécution de l'effet (isRunning change) et au démontage (masquage dans App) : clearInterval évite une fuite / un timer fantôme. |
| useEffect cleanup | `src/components/Counter.jsx:100` | removeEventListener retire l'ancien écouteur (qui voit d'anciennes valeurs) avant d'en poser un nouveau, et au démontage : pas d'écouteurs empilés. |
| useEffect dépendances | `src/components/AutoTimer.jsx:13` | [isRunning] : l'effet s'exécute au montage puis UNIQUEMENT quand isRunning change (pause/reprise). |
| useEffect dépendances | `src/components/Counter.jsx:28` | [count] : l'effet ne se relance que quand count change. Rappel : sans tableau = après chaque rendu ; [] = une seule fois au montage. |
| useState | `src/App.jsx:14` | État local booléen : true = chronomètre affiché ; le changer provoque un nouveau rendu de App. |
| useState | `src/components/Counter.jsx:16` | Chaque donnée qui change l'affichage a son propre état ; l'appel du setter déclenche un nouveau rendu. |
| useState init paresseuse | `src/components/Counter.jsx:9` | On passe une FONCTION à useState : elle n'est exécutée qu'au 1er rendu, donc localStorage n'est lu qu'une fois. |
