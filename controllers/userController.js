// =============================================================================
// controllers/userController.js — Contrôleur des utilisateurs (TP2 → TP4 + S3)
// Couche "C" du MVC pour /api/users : inscription/connexion (bcrypt + JWT),
// profil, administration (RBAC), changement de mot de passe et suppression
// avec intégrité référentielle (exercice S3).
// =============================================================================

// --- Imports ---
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../src/models/userModel');
const Article = require('../src/models/articleModel');
const { estNonVide, estEmailValide } = require('../utils/validators');

// --- Utilitaire JWT ---
// [NOTION: JWT sign] (TP4) Fabrique un token signé contenant { id, role } ; factorisé ici car utilisé à l'inscription ET à la connexion.
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    // [NOTION: JWT expiresIn] (TP4) Le token expire après 1 jour ; passé ce délai jwt.verify lève TokenExpiredError.
    expiresIn: '1d'
  });
};

// --- Authentification (routes publiques) ---

// POST /api/users/register
const registerUser = async (req, res) => {
  try {
    const { name, email, password, age, bio, phone } = req.body;

    // [NOTION: Validation manuelle] (TP2) Utilise utils/validators : refus 400 avant tout accès à la base.
    if (!estNonVide(name) || !estNonVide(email) || !estNonVide(password)) {
      return res.status(400).json({
        message: 'Nom, email et mot de passe requis'
      });
    }
    if (!estEmailValide(email)) {
      return res.status(400).json({ message: 'Format d’email invalide' });
    }

    // Longueur vérifiée ICI : le minlength du schéma s'appliquerait au hash (60 caractères), jamais au vrai mot de passe.
    if (password.length < 6) {
      return res.status(400).json({ message: 'Le mot de passe doit comporter au moins 6 caracteres' });
    }

    // Même normalisation que le schéma (lowercase + trim) -> 409 propre au lieu d'une erreur E11000 (500)
    const userExists = await User.findOne({ email: email.trim().toLowerCase() });

    // [NOTION: Codes HTTP] (TP2) 409 Conflict : email déjà enregistré.
    if (userExists) {
      return res.status(409).json({
        message: 'Cet email est déjà utilisé'
      });
    }

    // [NOTION: bcrypt.genSalt] (TP4) Génère un sel aléatoire (coût 10 = 2^10 tours) : deux mots de passe identiques donnent deux hash différents.
    const salt = await bcrypt.genSalt(10);
    // [NOTION: bcrypt.hash] (TP4) Hache le mot de passe avec ce sel ; seul le hash est stocké, irréversible.
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      age,
      bio,
      phone,
      // [NOTION: Role force user] (TP4) Exercice S4 : jamais 'admin' via l'inscription publique, même si le body contient role.
      role: 'user'
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, user.role) // connecté dès l'inscription
    });
  } catch (err) {
    // [NOTION: ValidationError] (TP3) Un validateur du schéma (match, maxlength, min…) a échoué → 400.
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }

    res.status(500).json({ message: err.message });
  }
};

// POST /api/users/login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email et mot de passe requis'
      });
    }

    const user = await User.findOne({ email: String(email).trim().toLowerCase() });

    // [NOTION: 401 vs 403] (TP4) 401 + message identique dans les deux cas : on ne dit pas si l'email existe.
    if (!user) {
      return res.status(401).json({
        message: 'Identifiants invalides'
      });
    }

    // [NOTION: bcrypt.compare] (TP4) Re-hache le mot de passe saisi avec le sel stocké dans le hash puis compare (comparaison en temps constant).
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: 'Identifiants invalides'
      });
    }

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, user.role)
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --- Profil (routes protégées) ---

// GET /api/users/profile
// [NOTION: protect] (TP4) req.user a déjà été chargé (sans mot de passe) par le middleware protect : aucune requête en base ici.
const getUserProfile = async (req, res) => {
  try {
    res.status(200).json(req.user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --- Administration (protect + adminOnly) ---

// GET /api/users
// [NOTION: RBAC] (TP4) Liste réservée aux admins (adminOnly dans le routeur).
const getAllUsers = async (req, res) => {
  try {
    // [NOTION: select('-password')] (TP4) Projection qui exclut le hash du mot de passe de la réponse.
    const users = await User.find().select('-password');
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/users/:id (exercice S3)
const getUserById = async (req, res) => {
  try {
    // [NOTION: select('-password')] (TP4) Même sur la consultation d'un profil, le hash ne sort jamais.
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.status(200).json(user);
  } catch (err) {
    // [NOTION: CastError] (TP3) Exercice S3 : id qui n'est pas un ObjectId valide → 400 au lieu d'un 500.
    if (err.name === 'CastError') {
      return res.status(400).json({
        message: 'Identifiant de ressource invalide (format ObjectId attendu)'
      });
    }

    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/users/:id (exercice S3)
// [NOTION: Integrite referentielle] (TP3) MongoDB ne gère pas les clés étrangères : on refuse nous-mêmes de supprimer un auteur qui a encore des articles (sinon ref orpheline).
const deleteUser = async (req, res) => {
  try {
    const hasArticles = await Article.findOne({ author: req.params.id });

    if (hasArticles) {
      return res.status(400).json({
        message: 'Impossible de supprimer un utilisateur ayant des articles publiés'
      });
    }

    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.status(200).json({ message: 'Utilisateur supprimé avec succès', id: req.params.id });
  } catch (err) {
    // [NOTION: CastError] (TP3) id mal formé → 400.
    if (err.name === 'CastError') {
      return res.status(400).json({
        message: 'Identifiant de ressource invalide (format ObjectId attendu)'
      });
    }

    res.status(500).json({ message: err.message });
  }
};

// PUT /api/users/:id/role
// [NOTION: RBAC] (TP4) Seul un admin peut promouvoir/rétrograder un utilisateur ; c'est la SEULE façon de devenir admin.
const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    // Sans ce contrôle, un body vide enregistrerait role = undefined (l'utilisateur perdrait son rôle).
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ message: "Le rôle doit être 'user' ou 'admin'" });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: 'Utilisateur non trouvé'
      });
    }

    user.role = role;
    await user.save(); // save() valide l'enum ['user', 'admin']

    res.status(200).json({
      message: 'Rôle utilisateur mis à jour avec succès',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    // [NOTION: ValidationError] (TP3) Rôle hors enum (ex. 'superadmin') → 400.
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant de ressource invalide (format ObjectId attendu)' });
    }

    res.status(500).json({ message: err.message });
  }
};

// --- Mot de passe (route protégée) ---

// PUT /api/users/update-password
// [NOTION: update-password] (TP4) L'utilisateur connecté doit prouver l'ancien mot de passe avant d'en définir un nouveau (protège une session laissée ouverte).
const updatePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return res.status(400).json({
        message: 'Ancien et nouveau mot de passe requis'
      });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'Le nouveau mot de passe doit comporter au moins 6 caracteres' });
    }

    // On recharge l'utilisateur AVEC le hash (req.user a été chargé sans, via select('-password'))
    const user = await User.findById(req.user._id);

    // [NOTION: bcrypt.compare] (TP4) Vérifie l'ancien mot de passe contre le hash stocké.
    const isMatch = await bcrypt.compare(oldPassword, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: 'Ancien mot de passe incorrect'
      });
    }

    // [NOTION: bcrypt.hash] (TP4) Nouveau sel + nouveau hash ; on n'enregistre jamais le mot de passe en clair.
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);

    await user.save();

    return res.status(200).json({
      message: 'Mot de passe mis à jour avec succès'
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// --- Exports ---
module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
  getAllUsers,
  getUserById,
  deleteUser,
  updatePassword,
  updateUserRole
};
