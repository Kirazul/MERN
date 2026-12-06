# Index des notions du cours (TP1 → TP4)

Chaque notion est marquée dans le code par un commentaire de la forme :

```js
// [NOTION: <Nom court>] (TP<n>) <explication>
```

Pour retrouver toutes les occurrences d'une notion :
`grep -rn "NOTION: JWT" --include=*.js .` (ou Ctrl+Shift+F dans VS Code sur `NOTION: JWT`).

Ordre de lecture conseillé d'une requête : `server.js` → `routers/` → `src/middleware/` → `controllers/` → `src/models/`.

> Remarque : `req.query` (TP2) n'est pas utilisé dans ce projet — aucune route ne lit de paramètre de requête (`?cle=valeur`).
> À l'oral : `req.params` = segment de chemin obligatoire (`/articles/:id`), `req.query` = filtres optionnels après `?`, `req.body` = données envoyées (POST/PUT).

## TP1 — Premier serveur Express et JavaScript moderne

| Notion | TP | Fichier:ligne | En une phrase |
|---|---|---|---|
| app.listen | TP1 | `server.js:52` | Ouvre le port HTTP ; le callback s'exécute une fois le serveur prêt. |
| Array.filter | TP1 | `exercices_js.js:22` | Renvoie un NOUVEAU tableau avec tous les éléments qui satisfont la condition. |
| Array.find | TP1 | `exercices_js.js:18` | Renvoie le PREMIER élément qui satisfait la condition (ou undefined). |
| Arrow function | TP1 | `exercices_js.js:26` | Fonction fléchée à retour implicite : prix avec 10 % de remise. |
| CommonJS require | TP1 | `server.js:14` | require() charge un module ; chaque fichier exporte via module.exports. |
| CommonJS require | TP1 | `utils/validators.js:15` | module.exports expose les fonctions ; les contrôleurs les importent par destructuring. |
| Destructuring | TP1 | `exercices_js.js:14` | Extrait des propriétés d'un objet dans des variables ; même syntaxe que const { title } = req.body. |
| Express app | TP1 | `server.js:26` | express() crée l'application qui reçoit les requêtes HTTP et les fait passer dans la chaîne de middlewares. |
| Route GET | TP1 | `server.js:41` | Associe une méthode HTTP + un chemin à un handler (req, res) ; res.send renvoie une réponse texte. |

## TP2 — API REST : routes, req.params / req.body, express.json, SoC

| Notion | TP | Fichier:ligne | En une phrase |
|---|---|---|---|
| Codes HTTP | TP2 | `controllers/articleController.js:33` | 400 Bad Request : données client manquantes, refusées avant tout accès à la base. |
| Codes HTTP | TP2 | `controllers/articleController.js:53` | 201 Created : une ressource a été créée. |
| Codes HTTP | TP2 | `controllers/articleController.js:74` | 404 Not Found : id au bon format mais aucun document correspondant. |
| Codes HTTP | TP2 | `controllers/authController.js:40` | 409 Conflict : la ressource (cet email) existe déjà. |
| Codes HTTP | TP2 | `controllers/authController.js:61` | 201 Created ; la réponse n'expose jamais le mot de passe (même haché). |
| Codes HTTP | TP2 | `controllers/userController.js:49` | 409 Conflict : email déjà enregistré. |
| express.json | TP2 | `server.js:31` | Parse le corps JSON des requêtes et le place dans req.body ; sans lui req.body est undefined. |
| express.Router | TP2 | `routers/articleRoutes.js:8` | Mini-application de routes regroupées par ressource, montée ensuite dans server.js. |
| express.Router | TP2 | `routers/authRoutes.js:8` | Routeur dédié à l'authentification, monté sur /api/auth dans server.js. |
| express.Router | TP2 | `routers/userRoutes.js:8` | Routeur dédié à la ressource "users". |
| Montage routeur | TP2 | `server.js:35` | app.use(prefixe, router) : toutes les routes du routeur sont préfixées (ex. '/' du routeur → /api/articles). |
| req.body | TP2 | `controllers/articleController.js:30` | Corps JSON de la requête (rempli par express.json), lu ici par destructuring. |
| req.body | TP2 | `controllers/authController.js:19` | Destructuring du corps JSON ; on ne prend volontairement PAS "role" (voir plus bas). |
| req.params | TP2 | `controllers/articleController.js:70` | req.params.id = valeur du segment ":id" de l'URL. |
| req.params | TP2 | `routers/articleRoutes.js:28` | ":id" est un segment dynamique, lu dans le contrôleur via req.params.id. |
| SoC | TP2 | `routers/articleRoutes.js:12` | Le routeur ne contient aucune logique métier : il délègue aux fonctions du contrôleur. |
| Validation manuelle | TP2 | `controllers/authController.js:22` | Vérifie les champs avec utils/validators avant de toucher la base → 400 immédiat. |
| Validation manuelle | TP2 | `controllers/userController.js:31` | Utilise utils/validators : refus 400 avant tout accès à la base. |
| Validation manuelle | TP2 | `utils/validators.js:7` | Vérifie qu'une valeur est une chaîne non vide (trim élimine les chaînes faites d'espaces). |
| Validation manuelle | TP2 | `utils/validators.js:10` | Contrôle volontairement simple (présence de '@' et '.') ; la regex stricte est dans le schéma User. |

## TP3 — MongoDB / Mongoose : schémas, ref/populate, erreurs, dotenv

| Notion | TP | Fichier:ligne | En une phrase |
|---|---|---|---|
| async/await | TP3 | `src/config/db.js:20` | await suspend la fonction jusqu'à la résolution de la promesse de connexion. |
| async/await try/catch | TP3 | `controllers/articleController.js:13` | Les appels Mongoose sont asynchrones : await attend le résultat, catch transforme l'échec en réponse 500. |
| CastError | TP3 | `controllers/articleController.js:83` | Levée quand l'id n'est pas un ObjectId valide (24 hex) → 400, à distinguer du 404. |
| CastError | TP3 | `controllers/articleController.js:127` | id mal formé → 400. |
| CastError | TP3 | `controllers/articleController.js:171` | id mal formé → 400. |
| CastError | TP3 | `controllers/userController.js:168` | Exercice S3 : id qui n'est pas un ObjectId valide → 400 au lieu d'un 500. |
| CastError | TP3 | `controllers/userController.js:199` | id mal formé → 400. |
| connectDB | TP3 | `src/config/db.js:11` | Fonction async qui ouvre la connexion Mongoose ; elle lève une erreur que server.js attrape (try/catch) pour stopper le démarrage. |
| connectDB avant listen | TP3 | `server.js:47` | On attend la connexion MongoDB avant d'écouter : sinon l'API accepterait des requêtes sans base disponible. |
| dns.setServers | TP3 | `server.js:9` | Force les DNS publics de Google : certains DNS (box, réseau école) ne résolvent pas les enregistrements SRV de l'URI mongodb+srv:// d'Atlas. |
| dotenv | TP3 | `server.js:23` | Charge le fichier .env dans process.env : les secrets (MONGODB_URI, JWT_SECRET) ne sont jamais écrits en dur dans le code. |
| Integrite referentielle | TP3 | `controllers/userController.js:180` | MongoDB ne gère pas les clés étrangères : on refuse nous-mêmes de supprimer un auteur qui a encore des articles (sinon ref orpheline). |
| Mongoose Schema | TP3 | `src/models/articleModel.js:11` | Le schéma impose une structure et des validations à une collection MongoDB qui, par nature, n'en a pas. |
| Mongoose Schema | TP3 | `src/models/userModel.js:11` | Structure + règles de validation des documents de la collection "users". |
| mongoose.model | TP3 | `src/models/articleModel.js:36` | Compile le schéma en modèle 'Article' (collection "articles") exposant find, create, findById… |
| mongoose.model | TP3 | `src/models/userModel.js:65` | Modèle 'User' : c'est ce nom qu'utilise ref: 'User' dans articleModel. |
| populate | TP3 | `controllers/articleController.js:16` | Remplace l'ObjectId author par le document User, limité aux champs 'name email' (jamais le mot de passe). |
| populate | TP3 | `controllers/articleController.js:47` | Sur un document déjà créé, populate() renvoie l'article avec les infos de l'auteur. |
| ref | TP3 | `src/models/articleModel.js:24` | Stocke seulement l'ObjectId de l'auteur et indique le modèle 'User' cible : c'est ce qui permet populate(). |
| timestamps | TP3 | `src/models/articleModel.js:31` | Ajoute et maintient automatiquement createdAt et updatedAt. |
| timestamps | TP3 | `src/models/userModel.js:60` | createdAt / updatedAt gérés automatiquement par Mongoose. |
| unique | TP3 | `src/models/userModel.js:22` | Crée un index unique en base (pas un validateur) : un doublon lève une erreur E11000. |
| Validateurs Mongoose | TP3 | `src/models/articleModel.js:16` | required/trim/min/max… sont vérifiés à l'enregistrement ; un échec lève une ValidationError. |
| Validateurs Mongoose | TP3 | `src/models/userModel.js:26` | match = regex de format ; le message personnalisé est renvoyé dans la ValidationError. |
| Validateurs Mongoose | TP3 | `src/models/userModel.js:48` | Exercice S3 : bio limitée à 200 caractères (maxlength), téléphone = exactement 8 chiffres (match). |
| ValidationError | TP3 | `controllers/articleController.js:56` | Levée par Mongoose quand un validateur du schéma échoue → erreur du client, donc 400 et non 500. |
| ValidationError | TP3 | `controllers/articleController.js:134` | Ex. titre vidé → validateur required → 400. |
| ValidationError | TP3 | `controllers/authController.js:72` | Ex. téléphone ≠ 8 chiffres ou bio > 200 caractères → 400. |
| ValidationError | TP3 | `controllers/userController.js:80` | Un validateur du schéma (match, maxlength, min…) a échoué → 400. |
| ValidationError | TP3 | `controllers/userController.js:242` | Rôle hors enum (ex. 'superadmin') → 400. |

## TP4 — Authentification et autorisation : bcrypt, JWT, RBAC

| Notion | TP | Fichier:ligne | En une phrase |
|---|---|---|---|
| 401 vs 403 | TP4 | `controllers/articleController.js:112` | Connecté mais pas propriétaire → 403 Forbidden. |
| 401 vs 403 | TP4 | `controllers/authController.js:101` | 401 avec un message volontairement vague : on ne révèle pas si c'est l'email ou le mot de passe qui est faux. |
| 401 vs 403 | TP4 | `controllers/userController.js:102` | 401 + message identique dans les deux cas : on ne dit pas si l'email existe. |
| 401 vs 403 | TP4 | `src/middleware/authMiddleware.js:55` | 401 = non authentifié (pas de token / token invalide) ; 403 = authentifié mais pas le droit. |
| 401 vs 403 | TP4 | `src/middleware/authMiddleware.js:68` | Ici l'utilisateur est connu mais n'a pas le rôle requis → 403 Forbidden. |
| adminOnly | TP4 | `src/middleware/authMiddleware.js:62` | Middleware RBAC placé APRÈS protect (il a besoin de req.user) : laisse passer seulement role === 'admin'. |
| bcrypt.compare | TP4 | `controllers/authController.js:108` | Re-hache le mot de passe saisi avec le sel contenu dans le hash stocké et compare ; on ne "déchiffre" jamais. |
| bcrypt.compare | TP4 | `controllers/userController.js:109` | Re-hache le mot de passe saisi avec le sel stocké dans le hash puis compare (comparaison en temps constant). |
| bcrypt.compare | TP4 | `controllers/userController.js:274` | Vérifie l'ancien mot de passe contre le hash stocké. |
| bcrypt.genSalt | TP4 | `controllers/userController.js:56` | Génère un sel aléatoire (coût 10 = 2^10 tours) : deux mots de passe identiques donnent deux hash différents. |
| bcrypt.hash | TP4 | `controllers/authController.js:47` | Hache le mot de passe avec un sel aléatoire généré automatiquement, coût 10 = 2^10 tours ; irréversible. |
| bcrypt.hash | TP4 | `controllers/userController.js:58` | Hache le mot de passe avec ce sel ; seul le hash est stocké, irréversible. |
| bcrypt.hash | TP4 | `controllers/userController.js:283` | Nouveau sel + nouveau hash ; on n'enregistre jamais le mot de passe en clair. |
| Bearer token | TP4 | `src/middleware/authMiddleware.js:16` | Le client envoie l'en-tête "Authorization: Bearer <token>" ; on vérifie ce format avant d'extraire. |
| JWT expiresIn | TP4 | `controllers/authController.js:127` | Durée de vie du token (1 h ici) : limite l'impact d'un token volé. |
| JWT expiresIn | TP4 | `controllers/userController.js:19` | Le token expire après 1 jour ; passé ce délai jwt.verify lève TokenExpiredError. |
| JWT sign | TP4 | `controllers/authController.js:120` | Crée un token signé avec JWT_SECRET ; le payload { id, role } est lisible (base64) mais infalsifiable sans le secret. |
| JWT sign | TP4 | `controllers/userController.js:16` | Fabrique un token signé contenant { id, role } ; factorisé ici car utilisé à l'inscription ET à la connexion. |
| JWT verify | TP4 | `src/middleware/authMiddleware.js:24` | Vérifie la signature avec JWT_SECRET et l'expiration ; renvoie le payload { id, role, iat, exp } ou lève une erreur. |
| Mot de passe haché | TP4 | `src/models/userModel.js:29` | Ce champ contient le hash bcrypt (60 caractères), jamais le mot de passe en clair. |
| next() | TP4 | `src/middleware/authMiddleware.js:37` | Passe la main au middleware/contrôleur suivant de la chaîne. |
| Ordre des routes | TP4 | `controllers/articleController.js:185` | Route déclarée avant /:id dans le routeur ; filtre les articles par l'id issu du token. |
| Ordre des routes | TP4 | `routers/articleRoutes.js:26` | /my-articles est déclarée AVANT /:id, sinon Express prendrait "my-articles" pour un :id (→ CastError). |
| Ordre des routes | TP4 | `routers/userRoutes.js:41` | /:id est déclarée après /profile, sinon "profile" serait capturé comme un :id. |
| Ownership | TP4 | `controllers/articleController.js:43` | L'auteur vient du token (req.user posé par protect), jamais du body : impossible de publier au nom d'un autre. |
| Ownership | TP4 | `controllers/articleController.js:107` | Seul l'auteur OU un admin peut modifier ; toString() car on compare deux ObjectId (objets) et non des chaînes. |
| Ownership | TP4 | `controllers/articleController.js:154` | Même règle que la modification : auteur ou admin, sinon 403. |
| protect | TP4 | `controllers/userController.js:133` | req.user a déjà été chargé (sans mot de passe) par le middleware protect : aucune requête en base ici. |
| protect | TP4 | `routers/articleRoutes.js:32` | Chaîne de middlewares : protect s'exécute d'abord ; il n'appelle next() vers le contrôleur que si le token est valide. |
| protect | TP4 | `routers/userRoutes.js:30` | Seul un utilisateur connecté (token valide) accède à son profil et peut changer son mot de passe. |
| protect | TP4 | `src/middleware/authMiddleware.js:12` | Middleware (req, res, next) qui vérifie le JWT puis attache l'utilisateur à req.user pour les contrôleurs suivants. |
| RBAC | TP4 | `controllers/userController.js:145` | Liste réservée aux admins (adminOnly dans le routeur). |
| RBAC | TP4 | `controllers/userController.js:211` | Seul un admin peut promouvoir/rétrograder un utilisateur ; c'est la SEULE façon de devenir admin. |
| RBAC | TP4 | `routers/userRoutes.js:35` | protect PUIS adminOnly : on authentifie d'abord (req.user), ensuite on vérifie le rôle. |
| RBAC | TP4 | `src/models/userModel.js:35` | Rôle limité par enum à 'user' ou 'admin' ; par défaut 'user'. Utilisé par adminOnly. |
| Role force user | TP4 | `controllers/authController.js:57` | Le rôle est imposé côté serveur : un client ne peut pas s'auto-déclarer admin à l'inscription. |
| Role force user | TP4 | `controllers/userController.js:68` | Exercice S4 : jamais 'admin' via l'inscription publique, même si le body contient role. |
| select('-password') | TP4 | `controllers/userController.js:148` | Projection qui exclut le hash du mot de passe de la réponse. |
| select('-password') | TP4 | `controllers/userController.js:159` | Même sur la consultation d'un profil, le hash ne sort jamais. |
| select('-password') | TP4 | `src/middleware/authMiddleware.js:27` | Recharge l'utilisateur depuis la base SANS le hash : il ne doit jamais circuler dans req.user ni dans une réponse. |
| TokenExpiredError | TP4 | `src/middleware/authMiddleware.js:41` | Erreur levée par jwt.verify quand exp est dépassé : message dédié pour inviter à se reconnecter. |
| update-password | TP4 | `controllers/userController.js:257` | L'utilisateur connecté doit prouver l'ancien mot de passe avant d'en définir un nouveau (protège une session laissée ouverte). |

