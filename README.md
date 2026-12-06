# My Blog API

API REST d'un blog, construite avec **Node.js**, **Express 5** et **MongoDB (Mongoose)**, sécurisée par **JWT** et **bcrypt**.

| | |
|---|---|
| **Module** | MERN Stack — TP 1 à 4 |
| **Auteur** | Mohamed Aziz Mansour |
| **Établissement** | École Polytechnique de Sousse, 2026-2027 |

---

## Sommaire

1. [Fonctionnalités](#fonctionnalités)
2. [Stack technique](#stack-technique)
3. [Architecture](#architecture)
4. [Installation](#installation)
5. [Référence de l'API](#référence-de-lapi)
6. [Sécurité](#sécurité)
7. [Tests rapides](#tests-rapides)

---

## Fonctionnalités

- CRUD complet sur les articles, avec l'auteur lié par référence (`populate`).
- Inscription et connexion ; mots de passe hachés avec bcrypt (facteur de coût 10).
- Authentification sans état par jeton JWT (`Authorization: Bearer <token>`).
- Contrôle d'accès par rôle (RBAC) : `user` et `admin`.
- Règle de propriété : seul l'auteur d'un article (ou un admin) peut le modifier ou le supprimer.
- Validation des données au niveau du schéma Mongoose et gestion d'erreurs explicite (400, 401, 403, 404, 409, 500).

## Stack technique

| Couche | Outil | Rôle |
|---|---|---|
| Runtime | Node.js | Exécution JavaScript côté serveur |
| Framework HTTP | Express 5 | Routage, middlewares, JSON |
| Base de données | MongoDB + Mongoose 9 | Stockage, schémas, validation |
| Sécurité | bcryptjs, jsonwebtoken | Hachage des mots de passe, jetons |
| Configuration | dotenv | Variables d'environnement (`.env`) |

## Architecture

Le projet suit le modèle **MVC** (Model – View – Controller ; ici la « vue » est la réponse JSON).

```
my-blog-api-tp1-4/
├── server.js                    Point d'entrée : middlewares, montage des routeurs, connexion DB
├── src/
│   ├── config/db.js             Connexion Mongoose
│   ├── models/
│   │   ├── userModel.js         Schéma User (name, email, password, role, age)
│   │   └── articleModel.js      Schéma Article (title, content, author → User)
│   └── middleware/
│       └── authMiddleware.js    protect (vérifie le JWT) et adminOnly (RBAC)
├── routers/                     Associe chaque URL à une fonction de contrôleur
│   ├── authRoutes.js
│   ├── userRoutes.js
│   └── articleRoutes.js
├── controllers/                 Logique métier
│   ├── authController.js
│   ├── userController.js
│   └── articleController.js
├── utils/validators.js          Fonctions de validation réutilisables
└── exercices_js.js              TP 1 : rappels JavaScript moderne (destructuring, find, filter)
```

**Cycle d'une requête :** `Client → server.js → Router → [Middleware protect / adminOnly] → Controller → Model (MongoDB) → réponse JSON`

## Installation

**Prérequis :** Node.js 18 ou plus, et une base MongoDB (locale ou MongoDB Atlas).

```bash
npm install
cp .env.example .env      # puis renseigner les valeurs
npm run dev               # node --watch : redémarre à chaque modification
```

Variables d'environnement (`.env`) :

| Variable | Exemple | Description |
|---|---|---|
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/my-blog` | Chaîne de connexion (locale ou `mongodb+srv://…` Atlas) |
| `JWT_SECRET` | une longue chaîne aléatoire | Clé de signature des jetons |
| `PORT` | `3000` | Port d'écoute (3000 par défaut) |

Le serveur affiche `Connexion à MongoDB Atlas réussie avec succès !` puis `Serveur MERN en écoute sur http://localhost:3000`.

## Référence de l'API

URL de base : `http://localhost:3000`

### Authentification — `/api/auth`

| Méthode | Route | Accès | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Crée un compte (`name`, `email`, `password`, `age?`) |
| POST | `/api/auth/login` | Public | Retourne `{ token, user }` — jeton valable 1 h |

### Utilisateurs — `/api/users`

| Méthode | Route | Accès | Description |
|---|---|---|---|
| POST | `/api/users/register` | Public | Inscription, retourne directement un jeton (1 jour) |
| POST | `/api/users/login` | Public | Connexion, retourne un jeton |
| GET | `/api/users/profile` | Connecté | Profil de l'utilisateur courant |
| PUT | `/api/users/update-password` | Connecté | `oldPassword`, `newPassword` |
| GET | `/api/users` | Admin | Liste de tous les utilisateurs (sans mot de passe) |
| PUT | `/api/users/:id/role` | Admin | Change le rôle (`user` / `admin`) |
| GET | `/api/users/:id` | Connecté | Un utilisateur sans mot de passe (400 si l'ObjectId est mal formé, 404 sinon) |
| DELETE | `/api/users/:id` | Admin | Supprime un utilisateur ; **400 s'il a encore des articles** (intégrité référentielle, S3 ex. 1) |

Le schéma `User` valide aussi `bio` (200 caractères max) et `phone` (exactement 8 chiffres) : une valeur invalide renvoie 400 (S3 ex. 1).
L'email et les champs obligatoires sont d'abord vérifiés par `utils/validators.js` (S2).

### Articles — `/api/articles`

| Méthode | Route | Accès | Description |
|---|---|---|---|
| GET | `/api/articles` | Public | Liste avec nom et email de l'auteur |
| GET | `/api/articles/my-articles` | Connecté | Articles de l'utilisateur courant |
| GET | `/api/articles/:id` | Public | Un article (400 si l'ObjectId est mal formé) |
| POST | `/api/articles` | Connecté | Crée un article ; l'auteur est déduit du jeton |
| PUT | `/api/articles/:id` | Auteur ou admin | Modifie `title` / `content` |
| DELETE | `/api/articles/:id` | Auteur ou admin | Supprime l'article |

### Codes de réponse

| Code | Signification |
|---|---|
| 200 / 201 | Succès / ressource créée |
| 400 | Données invalides (`ValidationError`) ou identifiant mal formé (`CastError`) |
| 401 | Jeton absent, invalide ou expiré ; identifiants incorrects |
| 403 | Authentifié mais non autorisé (pas l'auteur, pas admin) |
| 404 | Ressource introuvable |
| 409 | Email déjà utilisé |

## Sécurité

- **Mots de passe** : jamais stockés en clair. `bcrypt.hash(password, 10)` à l'inscription, `bcrypt.compare` à la connexion.
- **JWT** : signé avec `JWT_SECRET`, contient `{ id, role }`, expire. Le middleware `protect` le vérifie et charge `req.user` (sans le mot de passe).
- **Messages génériques** : « Email ou mot de passe incorrect » ne révèle pas lequel des deux est faux.
- **Secrets** : `.env` est exclu de Git (`.gitignore`).

## Tests rapides

```bash
# Inscription
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Aziz","email":"aziz@test.tn","password":"secret123"}'

# Connexion (copier le token renvoyé)
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"aziz@test.tn","password":"secret123"}'

# Création d'un article
curl -X POST http://localhost:3000/api/articles \
  -H "Authorization: Bearer <TOKEN>" -H "Content-Type: application/json" \
  -d '{"title":"Premier article","content":"Bonjour MERN"}'
```

Le dossier `tests/` contient un script de test automatisé de bout en bout : `node tests/smoke.js` (serveur démarré) : **34 vérifications**, dont les exercices S3 et S4.
