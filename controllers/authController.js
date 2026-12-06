// =============================================================================
// controllers/authController.js — Contrôleur d'authentification (TP4)
// Logique de /api/auth/register et /api/auth/login : validation des entrées,
// hachage bcrypt, vérification du mot de passe et émission du JWT.
// (Doublon fonctionnel de registerUser/loginUser dans userController.js.)
// =============================================================================

// --- Imports ---
const User = require('../src/models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { estNonVide, estEmailValide } = require('../utils/validators');

// --- Inscription ---

// POST /api/auth/register
const register = async (req, res) => {
  try {
    // [NOTION: req.body] (TP2) Destructuring du corps JSON ; on ne prend volontairement PAS "role" (voir plus bas).
    const { name, email, password, age, bio, phone } = req.body;

    // [NOTION: Validation manuelle] (TP2) Vérifie les champs avec utils/validators avant de toucher la base → 400 immédiat.
    if (!estNonVide(name) || !estNonVide(email) || !estNonVide(password)) {
      return res.status(400).json({
        message: 'Le nom, l’email et le mot de passe sont obligatoires.'
      });
    }
    if (!estEmailValide(email)) {
      return res.status(400).json({ message: 'Format d’email invalide.' });
    }

    // Longueur vérifiée ICI : le minlength du schéma s'appliquerait au hash (60 caractères), jamais au vrai mot de passe.
    if (password.length < 6) {
      return res.status(400).json({ message: 'Le mot de passe doit comporter au moins 6 caracteres' });
    }

    // Même normalisation que le schéma (lowercase + trim) : "A@B.tn" et "a@b.tn" = même compte -> 409, pas 500
    const existingUser = await User.findOne({ email: email.trim().toLowerCase() });

    // [NOTION: Codes HTTP] (TP2) 409 Conflict : la ressource (cet email) existe déjà.
    if (existingUser) {
      return res.status(409).json({
        message: 'Cet email est déjà utilisé.'
      });
    }

    // [NOTION: bcrypt.hash] (TP4) Hache le mot de passe avec un sel aléatoire généré automatiquement, coût 10 = 2^10 tours ; irréversible.
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      age,
      bio,
      phone,
      // [NOTION: Role force user] (TP4) Le rôle est imposé côté serveur : un client ne peut pas s'auto-déclarer admin à l'inscription.
      role: 'user'
    });

    // [NOTION: Codes HTTP] (TP2) 201 Created ; la réponse n'expose jamais le mot de passe (même haché).
    return res.status(201).json({
      message: 'Inscription réussie.',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    // [NOTION: ValidationError] (TP3) Ex. téléphone ≠ 8 chiffres ou bio > 200 caractères → 400.
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({
      message: 'Erreur lors de l’inscription.',
      error: error.message
    });
  }
};

// --- Connexion ---

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'L’email et le mot de passe sont obligatoires.'
      });
    }

    // Même normalisation que le schéma (lowercase + trim) pour retrouver le compte
    const user = await User.findOne({
      email: email.toLowerCase().trim()
    });

    // [NOTION: 401 vs 403] (TP4) 401 avec un message volontairement vague : on ne révèle pas si c'est l'email ou le mot de passe qui est faux.
    if (!user) {
      return res.status(401).json({
        message: 'Email ou mot de passe incorrect.'
      });
    }

    // [NOTION: bcrypt.compare] (TP4) Re-hache le mot de passe saisi avec le sel contenu dans le hash stocké et compare ; on ne "déchiffre" jamais.
    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: 'Email ou mot de passe incorrect.'
      });
    }

    // [NOTION: JWT sign] (TP4) Crée un token signé avec JWT_SECRET ; le payload { id, role } est lisible (base64) mais infalsifiable sans le secret.
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      // [NOTION: JWT expiresIn] (TP4) Durée de vie du token (1 h ici) : limite l'impact d'un token volé.
      { expiresIn: '1h' }
    );

    return res.status(200).json({
      message: 'Connexion réussie.',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Erreur lors de la connexion.',
      error: error.message
    });
  }
};

// --- Exports ---
module.exports = { register, login };
