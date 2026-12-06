# Travaux pratiques MERN Stack

Ensemble des travaux pratiques du module **MERN Stack** (MongoDB, Express, React, Node.js).

| | |
|---|---|
| **Auteur** | Mohamed Aziz Mansour |
| **Établissement** | École Polytechnique de Sousse, 2026-2027 |

## Projets

Chaque projet se trouve sur sa propre branche.

| TP | Branche | Sujet |
|---|---|---|
| 1 – 4 | [`tp1-4-my-blog-api`](../../tree/tp1-4-my-blog-api) | API REST Express + MongoDB : MVC, Mongoose, bcrypt, JWT, rôles |
| 5 | [`tp5-mon-compteur-react`](../../tree/tp5-mon-compteur-react) | Hooks React : `useState`, `useEffect`, persistance, nettoyage |
| 6 | [`tp6-mon-app-state`](../../tree/tp6-mon-app-state) | État global : Context API et Redux Toolkit |
| 7 – 9 | [`tp7-9-mon-portail-router`](../../tree/tp7-9-mon-portail-router) | SPA React Router + Axios, authentification JWT, IA Gemini, déploiement |

## Application en ligne (TP 7-9)

| Partie | URL |
|---|---|
| Site (Vercel) | https://mon-portail-router-aziz.vercel.app |
| API (Render) | https://mon-portail-router-aziz.onrender.com/api/health |

Compte de test : `etudiant@polytecsousse.tn` / `mern2026`.

## Guide de révision

[`Guide_Revision_MERN.pdf`](Guide_Revision_MERN.pdf) explique chaque TP en détail : architecture, code commenté, commandes de lancement et questions de cours avec réponses. Source : [`_guide/guide.html`](_guide/guide.html).

## Lancement rapide

| Projet | Commandes | Adresse |
|---|---|---|
| my-blog-api-tp1-4 | `npm install` · `cp .env.example .env` · `npm run dev` | http://localhost:3000 |
| mon-compteur-react-tp5 | `npm install` · `npm run dev` | http://localhost:5173 |
| mon-app-state-tp6 | `npm install` · `npm run dev` | http://localhost:5173 |
| mon-portail-router-tp7-9 | `npm install` · `npm run server` puis `npm run dev` | API :5000 · site :5173 |

Prérequis : Node.js 18 ou plus ; MongoDB (local ou Atlas) pour `my-blog-api-tp1-4`.
