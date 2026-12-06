import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../middleware/authMiddleware.js';

const router = express.Router();
const users = [{ id: 'u1', name: 'Etudiant Polytech', email: 'etudiant@polytecsousse.tn',
  passwordHash: bcrypt.hashSync('mern2026', 10), role: 'author' }];

router.post('/login', async (req, res) => {
  const user = users.find((u) => u.email === req.body.email?.trim().toLowerCase());
  if (!user || !(await bcrypt.compare(req.body.password, user.passwordHash)))
    return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
  const token = jwt.sign({ id: user.id, name: user.name, role: user.role }, JWT_SECRET, {
    expiresIn: '2h' });
  res.status(200).json({ token, user: { id: user.id, name: user.name, email: user.email,
    role: user.role } });
});

// POST /api/auth/register : inscription d'un nouvel utilisateur (Defi 3 - Seance 8)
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
    passwordHash: await bcrypt.hash(password, 10), // Hachage bcrypt (jamais de mot de passe en clair)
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
