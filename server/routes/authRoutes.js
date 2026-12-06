// =============================================================================
// server/routes/authRoutes.js -- Routes d'authentification /api/auth (TP8)
// Role : POST /login (bcrypt.compare + jwt.sign) et POST /register (defi 3, bcrypt.hash).
// Les utilisateurs sont stockes en memoire (tableau users).
// =============================================================================
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../middleware/authMiddleware.js';

const router = express.Router();

// [NOTION: RBAC] (TP8) Le compte de demo a le role 'admin' : il peut supprimer tous les articles (les inscrits ont le role 'author').
const users = [{ id: 'u1', name: 'Etudiant Polytech', email: 'etudiant@polytecsousse.tn',
  passwordHash: bcrypt.hashSync('mern2026', 10), role: 'admin' }];

// ----------------------------------------------------------------------------
// POST /api/auth/login
// ----------------------------------------------------------------------------
router.post('/login', async (req, res) => {
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({ message: 'Email et mot de passe sont obligatoires.' });
  }
  const user = users.find((u) => u.email === req.body.email?.trim().toLowerCase());
  // [NOTION: bcrypt] (TP8) bcrypt.compare re-hache le mot de passe saisi et le compare au hash stocke (on ne dechiffre jamais un hash).
  if (!user || !(await bcrypt.compare(req.body.password, user.passwordHash)))
    return res.status(401).json({ message: 'Email ou mot de passe incorrect.' }); // meme message : ne revele pas si l'email existe
  // [NOTION: JWT] (TP8) jwt.sign cree un jeton signe contenant id, name et role (lus ensuite par protect et le controle de propriete), valable 2h : auth stateless, sans session serveur.
  const token = jwt.sign({ id: user.id, name: user.name, role: user.role }, JWT_SECRET, {
    expiresIn: '2h' });
  // On renvoie le jeton + l'utilisateur SANS le passwordHash
  res.status(200).json({ token, user: { id: user.id, name: user.name, email: user.email,
    role: user.role } });
});

// ----------------------------------------------------------------------------
// POST /api/auth/register
// ----------------------------------------------------------------------------
// [NOTION: Register] (TP8) Defi 3 : inscription ; validation serveur (400), email deja pris (409), creation (201).
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name?.trim() || !email?.trim() || !password) {
    return res.status(400).json({ message: 'Nom, email et mot de passe sont obligatoires.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: 'Le mot de passe doit contenir au moins 6 caracteres.' });
  }
  const emailNormalise = email.trim().toLowerCase();
  if (users.some((u) => u.email === emailNormalise)) {
    return res.status(409).json({ message: 'Un compte existe deja avec cet email.' });
  }
  const nouvelUtilisateur = {
    id: `u${Date.now()}`,
    name: name.trim(),
    email: emailNormalise,
    // [NOTION: bcrypt] (TP8) Hachage avec sel, cout 10 : le mot de passe n'est jamais stocke en clair.
    passwordHash: await bcrypt.hash(password, 10),
    role: 'author'
  };
  users.push(nouvelUtilisateur);
  res.status(201).json({
    message: 'Compte cree avec succes.',
    user: { id: nouvelUtilisateur.id, name: nouvelUtilisateur.name, email: nouvelUtilisateur.email,
      role: nouvelUtilisateur.role }
  });
});

export default router;
