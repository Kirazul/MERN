// =============================================================================
// controllers/articleController.js — Contrôleur des articles (TP2 → TP4)
// Couche "C" du MVC : reçoit req, interroge le modèle Article (Mongoose, TP3),
// applique les règles d'accès (propriétaire ou admin, TP4) et renvoie res.
// =============================================================================

// --- Imports ---
const Article = require('../src/models/articleModel');

// --- Lecture publique ---

// GET /api/articles
// [NOTION: async/await try/catch] (TP3) Les appels Mongoose sont asynchrones : await attend le résultat, catch transforme l'échec en réponse 500.
const getAllArticles = async (req, res) => {
  try {
    // [NOTION: populate] (TP3) Remplace l'ObjectId author par le document User, limité aux champs 'name email' (jamais le mot de passe).
    const articles = await Article.find().populate('author', 'name email');

    res.status(200).json(articles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --- Écriture (routes protégées) ---

// POST /api/articles
const createArticle = async (req, res) => {
  try {
    // [NOTION: req.body] (TP2) Corps JSON de la requête (rempli par express.json), lu ici par destructuring.
    const { title, content } = req.body;

    // [NOTION: Codes HTTP] (TP2) 400 Bad Request : données client manquantes, refusées avant tout accès à la base.
    if (!title || !content) {
      return res.status(400).json({
        message: 'title et content sont obligatoires'
      });
    }

    const newArticle = await Article.create({
      title,
      content,
      // [NOTION: Ownership] (TP4) L'auteur vient du token (req.user posé par protect), jamais du body : impossible de publier au nom d'un autre.
      author: req.user._id
    });

    // [NOTION: populate] (TP3) Sur un document déjà créé, populate() renvoie l'article avec les infos de l'auteur.
    const populatedArticle = await newArticle.populate(
      'author',
      'name email'
    );

    // [NOTION: Codes HTTP] (TP2) 201 Created : une ressource a été créée.
    return res.status(201).json(populatedArticle);
  } catch (err) {
    // [NOTION: ValidationError] (TP3) Levée par Mongoose quand un validateur du schéma échoue → erreur du client, donc 400 et non 500.
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }

    return res.status(500).json({ message: err.message });
  }
};

// --- Lecture publique (suite) ---

// GET /api/articles/:id
const getArticleById = async (req, res) => {
  try {
    // [NOTION: req.params] (TP2) req.params.id = valeur du segment ":id" de l'URL.
    const article = await Article.findById(req.params.id)
      .populate('author', 'name email');

    // [NOTION: Codes HTTP] (TP2) 404 Not Found : id au bon format mais aucun document correspondant.
    if (!article) {
      return res.status(404).json({
        message: 'Article non trouvé'
      });
    }

    res.status(200).json(article);
  } catch (err) {
    // [NOTION: CastError] (TP3) Levée quand l'id n'est pas un ObjectId valide (24 hex) → 400, à distinguer du 404.
    if (err.name === 'CastError') {
      return res.status(400).json({
        message: 'Identifiant de ressource invalide (format ObjectId attendu)'
      });
    }

    res.status(500).json({ message: err.message });
  }
};

// --- Écriture (suite) ---

// PUT /api/articles/:id
const updateArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        message: 'Article non trouvé'
      });
    }

    // [NOTION: Ownership] (TP4) Seul l'auteur OU un admin peut modifier ; toString() car on compare deux ObjectId (objets) et non des chaînes.
    if (
      article.author.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      // [NOTION: 401 vs 403] (TP4) Connecté mais pas propriétaire → 403 Forbidden.
      return res.status(403).json({
        message: 'Accès interdit : vous ne pouvez pas modifier cet article'
      });
    }

    // ?? : on garde l'ancienne valeur si le champ n'est pas envoyé (mise à jour partielle)
    article.title = req.body.title ?? article.title;
    article.content = req.body.content ?? article.content;

    await article.save(); // save() relance les validateurs du schéma
    await article.populate('author', 'name email');

    return res.status(200).json(article);
  } catch (err) {
    // [NOTION: CastError] (TP3) id mal formé → 400.
    if (err.name === 'CastError') {
      return res.status(400).json({
        message: 'Identifiant de ressource invalide (format ObjectId attendu)'
      });
    }

    // [NOTION: ValidationError] (TP3) Ex. titre vidé → validateur required → 400.
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }

    return res.status(500).json({ message: err.message });
  }
};

// DELETE /api/articles/:id
const deleteArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        message: 'Article non trouvé'
      });
    }

    // [NOTION: Ownership] (TP4) Même règle que la modification : auteur ou admin, sinon 403.
    if (
      article.author.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        message: 'Accès interdit : vous ne pouvez pas supprimer cet article'
      });
    }

    await Article.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      message: 'Article supprimé avec succès',
      id: req.params.id
    });
  } catch (err) {
    // [NOTION: CastError] (TP3) id mal formé → 400.
    if (err.name === 'CastError') {
      return res.status(400).json({
        message: 'Identifiant de ressource invalide (format ObjectId attendu)'
      });
    }

    return res.status(500).json({ message: err.message });
  }
};

// --- Articles de l'utilisateur connecté ---

// GET /api/articles/my-articles
// [NOTION: Ordre des routes] (TP4) Route déclarée avant /:id dans le routeur ; filtre les articles par l'id issu du token.
const getMyArticles = async (req, res) => {
  try {
    const articles = await Article.find({
      author: req.user._id // filtre MongoDB : uniquement mes articles
    }).populate('author', 'name email');

    return res.status(200).json(articles);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// --- Exports ---
module.exports = {
  getAllArticles,
  createArticle,
  getArticleById,
  updateArticle,
  deleteArticle,
  getMyArticles
};
