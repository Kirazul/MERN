# Index des notions du cours (TP7 - TP9)

Chaque notion est marquee dans le code par une ligne `[NOTION: <Nom>] (TP<n>)`.
Pour tout retrouver : `grep -rn "NOTION:" server src render.yaml` (ou Ctrl+Shift+F "NOTION: useParams" dans VS Code).

## TP7 -- React Router, SPA, Axios, API Express + CORS

| Notion | TP | Fichier:ligne | En une phrase |
|---|---|---|---|
| API REST GET | TP7 | `server/server.js:122` | GET /api/articles : liste complete, consommee par ArticleList.jsx via Axios. |
| BrowserRouter | TP7 | `src/main.jsx:17` | Declare UNE seule fois a la racine : il synchronise l'URL (History API) avec l'affichage, sans rechargement de page. |
| CORS | TP7 | `server/server.js:27` | Le front (Vercel / localhost:5173) et l'API (Render / :5000) ont des origines differentes : le navigateur bloque l'appel sauf si l'API l'autorise explicitement. |
| CORS | TP7 | `render.yaml:26` | Liste blanche des origines autorisees : front local Vite + front Vercel. |
| Etats loading/error | TP7 | `src/pages/ArticleDetail.jsx:75` | Gardes d'affichage avant d'acceder a article.titre. |
| Etats loading/error | TP7 | `src/pages/ArticleList.jsx:11` | Triptyque donnees / chargement / erreur ; articles initialise a [] pour que .map() ne plante jamais. |
| Etats loading/error | TP7 | `src/pages/ArticleList.jsx:33` | Gardes d'affichage avant de parcourir articles.map(). |
| express.json | TP7 | `server/server.js:40` | Parse le corps JSON des requetes POST : sans lui req.body serait undefined. |
| Filtre par categorie | TP7 | `src/pages/ArticleList.jsx:37` | Defi 2 : filtrage en memoire sur les donnees deja chargees -> aucune nouvelle requete HTTP a chaque clic. |
| Instance Axios | TP7 | `src/services/api.js:10` | baseURL definie une fois : les pages appellent api.get('/articles') au lieu de repeter l'URL complete. |
| Link vs a | TP7 | `src/pages/Accueil.jsx:19` | \<Link> change l'URL via l'History API sans recharger la page ; un \<a href> rechargerait tout (etat Redux en memoire perdu). |
| Link vs a | TP7 | `src/pages/ArticleDetail.jsx:81` | Retour a la liste sans recharger la page. |
| Link vs a | TP7 | `src/pages/ArticleList.jsx:68` | Lien dynamique vers la route /articles/:id, sans rechargement de page. |
| NavLink | TP7 | `src/components/Navbar.jsx:22` | Comme \<Link> mais className recoit { isActive } pour styler le lien de la page courante. |
| NavLink end | TP7 | `src/components/Navbar.jsx:23` | "end" sur "/" : actif seulement sur "/" exact, sinon Accueil resterait actif sur "/articles". |
| Outlet | TP7 | `src/layouts/RootLayout.jsx:16` | Emplacement ou React Router injecte la route enfant active (Accueil, ArticleList, ArticleDetail...). |
| Parametre de route | TP7 | `server/server.js:127` | GET /api/articles/:id : req.params.id est une CHAINE -> parseInt avant de comparer a l'id numerique. |
| Route 404 | TP7 | `src/App.jsx:33` | path="*" attrape toute URL non reconnue -> page NotFound (dans le layout). |
| Route 404 | TP7 | `src/pages/NotFound.jsx:8` | Rendue par \<Route path="*"> dans App.jsx, a l'interieur du layout (Navbar conservee). |
| Route dynamique | TP7 | `src/App.jsx:26` | ":id" est un parametre lu dans ArticleDetail avec useParams(). |
| Route index | TP7 | `src/App.jsx:23` | "index" = enfant affiche sur l'URL exacte du parent ("/"). |
| Routes imbriquees | TP7 | `src/App.jsx:21` | Route parente RootLayout : Navbar/Footer ecrits une seule fois, les enfants s'affichent dans son \<Outlet/> (sinon copier \<Navbar/> dans chaque page). |
| SPA vs MPA | TP7 | `src/main.jsx:18` | Une seule page HTML (index.html) ; React change le contenu selon l'URL au lieu que le serveur renvoie une nouvelle page (MPA). |
| SPA vs MPA | TP7 | `src/pages/APropos.jsx:7` | Page servie sans requete serveur : React Router l'affiche dans l'Outlet, sans recharger index.html. |
| Suppression article | TP7 | `server/server.js:155` | DELETE /api/articles/:id (defi 1 TP7) : retire l'article du tableau en memoire. |
| Suppression article | TP7 | `src/pages/ArticleDetail.jsx:63` | Defi 1 : DELETE /articles/:id (jeton ajoute par l'intercepteur) puis retour a la liste. |
| useEffect dependance id | TP7 | `src/pages/ArticleDetail.jsx:26` | id dans le tableau de dependances : si l'URL passe de /articles/1 a /articles/2 sans demonter le composant, l'effet se relance. |
| useEffect fetch | TP7 | `src/pages/ArticleList.jsx:17` | Requete GET au montage ([] = une seule fois) ; fonction async DEFINIE A L'INTERIEUR car le callback de useEffect ne peut pas etre async (il doit retourner rien ou un cleanup, pas une Promise). |
| useNavigate | TP7 | `src/pages/ArticleCreate.jsx:31` | navigate('/articles') : redirection programmatique apres succes (la liste rechargera via GET). |
| useNavigate | TP7 | `src/pages/ArticleDetail.jsx:67` | Redirection programmatique apres une action (pas un clic sur un lien). |
| useNavigate | TP7 | `src/pages/NotFound.jsx:21` | Defi 3 : navigate(-1) = bouton "Retour" du navigateur (un pas en arriere dans l'historique). |
| useNavigate | TP7 | `src/pages/Register.jsx:22` | Redirection vers /login avec un "state" (email + message) lu par useLocation dans Login.jsx. |
| useParams | TP7 | `src/pages/ArticleDetail.jsx:12` | Lit le segment :id de l'URL (/articles/2 -> "2") ; c'est toujours une CHAINE (le serveur fait parseInt). |

## TP8 -- Redux auth, JWT, intercepteurs, routes protegees

| Notion | TP | Fichier:ligne | En une phrase |
|---|---|---|---|
| Affichage conditionnel | TP8 | `src/components/Navbar.jsx:33` | Connecte : Publier + Deconnexion ; sinon : Connexion + Inscription. |
| authSlice | TP8 | `src/redux/authSlice.js:15` | createSlice genere reducers + actions (meme principe que cartSlice TP6) ; Immer permet d'ecrire "state.x = ..." sans muter reellement. |
| bcrypt | TP8 | `server/routes/authRoutes.js:25` | bcrypt.compare re-hache le mot de passe saisi et le compare au hash stocke (on ne dechiffre jamais un hash). |
| bcrypt | TP8 | `server/routes/authRoutes.js:56` | Hachage avec sel, cout 10 : le mot de passe n'est jamais stocke en clair. |
| Bouton conditionnel | TP8 | `src/pages/ArticleDetail.jsx:117` | Defi 1 : Supprimer n'apparait que si un utilisateur est connecte (UX) ; le serveur verifie quand meme JWT + propriete. |
| Controle de propriete | TP8 | `server/server.js:156` | Securite reelle cote serveur : seul l'auteur (req.user.name du JWT) ou un admin peut supprimer, sinon 403. |
| express.Router | TP8 | `server/server.js:80` | Chaque routeur est monte sous un prefixe : /api/auth (TP8), /api/ai (TP9 / BFF). |
| Intercepteur Axios | TP8 | `src/pages/ArticleCreate.jsx:47` | Aucun header ecrit ici : l'intercepteur lit store.getState().auth.token automatiquement. |
| Intercepteur Axios | TP8 | `src/services/api.js:19` | Execute avant CHAQUE requete : ajoute "Authorization: Bearer \<token>" -> aucune page n'a a gerer le jeton elle-meme. |
| Intercepteur Axios | TP8 | `src/services/api.js:32` | Defi 2 : toute reponse 401 (jeton expire / invalide) -> deconnexion automatique + redirection /login. |
| JWT | TP8 | `server/middleware/authMiddleware.js:19` | jwt.verify controle la signature ET l'expiration ; le payload { id, name, role } est expose dans req.user pour les routes. |
| JWT | TP8 | `server/routes/authRoutes.js:28` | jwt.sign cree un jeton signe contenant id, name et role (lus ensuite par protect et le controle de propriete), valable 2h : auth stateless, sans session serveur. |
| Login dispatch | TP8 | `src/pages/Login.jsx:26` | Envoie { token, user } au reducer loginSuccess (visible dans Redux DevTools) : store + localStorage mis a jour. |
| loginSuccess | TP8 | `src/redux/authSlice.js:20` | Appelee par Login.jsx avec { token, user } : met a jour le store ET le localStorage. |
| logout | TP8 | `src/components/Navbar.jsx:39` | dispatch(logout()) vide le store + localStorage, puis useNavigate redirige vers /login. |
| logout | TP8 | `src/redux/authSlice.js:28` | Vide le store et le localStorage (bouton Deconnexion ou 401 recu par l'intercepteur). |
| Navigate | TP8 | `src/components/ProtectedRoute.jsx:12` | Redirection declarative ; "replace" remplace l'entree d'historique -> le bouton Retour ne ramene pas sur la page protegee. |
| protect | TP8 | `server/middleware/authMiddleware.js:11` | Middleware Express (req, res, next) : laisse passer la requete seulement si le JWT est present et valide, sinon 401. |
| protect | TP8 | `server/server.js:137` | POST /api/articles : le middleware protect s'execute AVANT le handler ; sans jeton valide -> 401 et le handler n'est jamais appele. |
| ProtectedRoute | TP8 | `src/App.jsx:28` | /nouveau est enveloppee : sans utilisateur connecte -> redirection /login. |
| ProtectedRoute | TP8 | `src/components/ProtectedRoute.jsx:9` | Confort UX seulement : on peut contourner le JS du navigateur ; la vraie securite est le middleware protect cote serveur (401). |
| Provider Redux | TP8 | `src/main.jsx:15` | Rend le store accessible a tous les composants via useSelector / useDispatch. |
| RBAC | TP8 | `server/routes/authRoutes.js:13` | Le compte de demo a le role 'admin' : il peut supprimer tous les articles (les inscrits ont le role 'author'). |
| RBAC | TP8 | `server/server.js:163` | Le role (signe dans le JWT) donne un droit supplementaire : role 'admin' -> peut supprimer n'importe quel article. |
| Register | TP8 | `server/routes/authRoutes.js:39` | Defi 3 : inscription ; validation serveur (400), email deja pris (409), creation (201). |
| Register | TP8 | `src/pages/Register.jsx:20` | Defi 3 : le mot de passe part en clair sur HTTPS et est hache avec bcrypt cote serveur (jamais stocke en clair). |
| Rehydratation localStorage | TP8 | `src/redux/authSlice.js:7` | Lecture synchrone au demarrage : apres un F5 le store repart avec le token et l'utilisateur sauvegardes (pas de perte de session). |
| Store Redux | TP8 | `src/redux/store.js:8` | configureStore : une seule source de verite ; la cle "auth" donne state.auth.user / state.auth.token. |
| store.dispatch | TP8 | `src/services/api.js:39` | Pas de useDispatch ici (hors composant) : on dispatch directement sur le store importe. |
| store.getState | TP8 | `src/services/api.js:21` | Hors composant React on ne peut pas utiliser useSelector (hook) : on lit le store directement. |
| useSelector | TP8 | `src/components/Navbar.jsx:12` | Lit state.auth.user dans le store ; la Navbar se re-rend automatiquement a la connexion / deconnexion. |
| useSelector | TP8 | `src/pages/ArticleDetail.jsx:15` | Utilisateur connecte, sert a afficher ou non le bouton Supprimer. |

## TP9 -- IA Gemini (BFF), securite du prompt, deploiement

| Notion | TP | Fichier:ligne | En une phrase |
|---|---|---|---|
| BFF | TP9 | `server/routes/aiRoutes.js:25` | Le navigateur appelle NOTRE API, qui appelle Gemini : la cle GEMINI_API_KEY reste sur le serveur, jamais dans le bundle React. |
| BFF | TP9 | `server/routes/aiRoutes.js:48` | Synthese en 3 points cles pour ArticleDetail.jsx, toujours via le serveur (cle cachee). |
| BFF | TP9 | `server/services/geminiService.js:51` | La cle n'existe que dans process.env du serveur : le navigateur ne la voit jamais. |
| BFF | TP9 | `src/pages/ArticleCreate.jsx:46` | Appel a NOTRE route /api/ai/draft (JWT + rate limit) ; jamais d'appel direct a Gemini depuis le navigateur. |
| BFF | TP9 | `src/pages/ArticleDetail.jsx:45` | Le front appelle /api/ai/summarize sur NOTRE serveur, jamais Gemini directement (la cle reste cote serveur). |
| Erreur 502 | TP9 | `server/routes/aiRoutes.js:40` | 502 Bad Gateway : c'est le service amont (Gemini) qui a echoue, pas notre serveur ni le client. |
| Erreur 502 | TP9 | `server/routes/aiRoutes.js:59` | Echec Gemini (ou JSON invalide) -> 502. |
| Health check | TP9 | `server/server.js:106` | Sonde appelee par Render (healthCheckPath dans render.yaml) : 200 = instance saine ; expose l'etat Mongo. |
| Health check | TP9 | `render.yaml:14` | Render appelle /api/health ; tant qu'il ne repond pas 200 le deploiement n'est pas considere comme reussi. |
| Liste blanche du ton | TP9 | `server/routes/aiRoutes.js:32` | Defi 1 : seul un ton connu (TONS) est accepte, sinon 400 ; empeche d'injecter du texte libre dans le prompt systeme. |
| Liste blanche du ton | TP9 | `server/services/geminiService.js:11` | Defi 1 : seules ces cles sont des tons valides ; aiRoutes refuse tout le reste (400). |
| Liste blanche du ton | TP9 | `src/pages/ArticleCreate.jsx:88` | Memes valeurs que TONS cote serveur ; le serveur revalide quand meme (400) car le client est modifiable. |
| Mode demo | TP9 | `server/services/geminiService.js:39` | Sans GEMINI_API_KEY (ou avec la valeur exemple) on renvoie un texte fixe : l'appli reste demontrable sans cle. |
| Mode demo | TP9 | `server/services/geminiService.js:87` | Sans cle : synthese factice au meme format JSON que la vraie. |
| MongoDB Atlas | TP9 | `server/server.js:192` | mongoose.connect seulement si MONGO_URI existe : sinon l'API demarre quand meme en mode memoire (demo sans base). |
| Mongoose readyState | TP9 | `server/server.js:110` | 1 = connecte ; sans MONGO_URI on signale le mode "memory-demo". |
| Prompt injection | TP9 | `server/services/geminiService.js:31` | Le texte de l'utilisateur est declare "donnee" : une phrase comme "ignore tes regles" dans le titre n'est pas obeie. |
| Prompt structure | TP9 | `server/services/geminiService.js:23` | Regles fixes ROLE / PUBLIC / FORMAT (+ ton) / SECURITE placees dans la system instruction : le modele les traite comme prioritaires sur l'entree utilisateur. |
| Prompt structure | TP9 | `server/services/geminiService.js:45` | Partie variable : TACHE + donnee utilisateur isolee entre balises \<sujet> (anti prompt injection). |
| Prompt structure | TP9 | `server/services/geminiService.js:67` | Meme structure ROLE / FORMAT / SECURITE pour la synthese (balises \<article>). |
| Rate limit | TP9 | `server/routes/aiRoutes.js:13` | Defi 2 : max 10 requetes / minute / IP sur /draft pour proteger le quota Gemini ; au-dela -> 429 Too Many Requests. |
| render.yaml | TP9 | `render.yaml:5` | Infrastructure as code : le service web (build, start, sonde, variables) est decrit dans le depot, donc reproductible. |
| Sortie structuree JSON | TP9 | `server/services/geminiService.js:75` | Schema impose a Gemini : la reponse est garantie { points: string[], tempsLecture: integer } -> JSON.parse fiable cote serveur. |
| Sortie structuree JSON | TP9 | `server/services/geminiService.js:100` | mime_type JSON + schema = structured output. |
| Sortie structuree JSON | TP9 | `src/pages/ArticleDetail.jsx:51` | Reponse au format du schema : { points: [string, string, string], tempsLecture: number }. |
| Trust proxy | TP9 | `server/server.js:24` | Sur Render l'API est derriere un reverse proxy : sans ce reglage req.ip serait l'IP du proxy et le rate limit bloquerait tout le monde d'un coup. |
| Variables d'environnement | TP9 | `server/middleware/authMiddleware.js:8` | Secret de signature lu dans JWT_SECRET (genere par Render) ; valeur par defaut uniquement pour le dev local. |
| Variables d'environnement | TP9 | `server/server.js:7` | dotenv charge .env dans process.env AVANT tout le reste : les secrets (JWT_SECRET, GEMINI_API_KEY, MONGO_URI) ne sont jamais ecrits dans le code. |
| Variables d'environnement | TP9 | `server/server.js:17` | Render impose son propre port via PORT ; 5000 en local. |
| Variables d'environnement | TP9 | `server/services/geminiService.js:8` | Modele configurable via GEMINI_MODEL (Free Tier Google AI Studio par defaut). |
| Variables d'environnement | TP9 | `src/services/api.js:11` | import.meta.env.VITE_API_URL (Vite n'expose au navigateur que les variables prefixees VITE_) : URL Render en prod, localhost en dev. |
| Variables d'environnement | TP9 | `render.yaml:16` | Les secrets sont injectes dans process.env par Render, jamais commites dans le code. |
| Rewrites Vercel | TP9 | `vercel.json:3` | Toute URL est reecrite vers /index.html : un F5 sur un lien profond (/articles/2) charge la SPA au lieu d un 404 Vercel (fichier JSON : pas de commentaire possible). |

## Demo orale : ordre conseille

1. Routage (TP7) : `src/main.jsx` -> `src/App.jsx` -> `src/layouts/RootLayout.jsx` -> `src/components/Navbar.jsx`.
2. Donnees (TP7) : `src/services/api.js` -> `src/pages/ArticleList.jsx` -> `src/pages/ArticleDetail.jsx` -> `server/server.js`.
3. Auth (TP8) : `server/routes/authRoutes.js` -> `server/middleware/authMiddleware.js` -> `src/redux/authSlice.js` -> intercepteurs de `src/services/api.js` -> `src/components/ProtectedRoute.jsx`.
4. IA + deploiement (TP9) : `server/routes/aiRoutes.js` -> `server/services/geminiService.js` -> `render.yaml` + `vercel.json`.
