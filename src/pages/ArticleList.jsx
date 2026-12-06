// =============================================================================
// src/pages/ArticleList.jsx -- Catalogue des articles (TP7)
// Role : charger les articles depuis l'API Express (Axios + useEffect),
// gerer chargement / erreur, filtrer par categorie en memoire (defi 2).
// =============================================================================
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleList() {
  // [NOTION: Etats loading/error] (TP7) Triptyque donnees / chargement / erreur ; articles initialise a [] pour que .map() ne plante jamais.
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categorieActive, setCategorieActive] = useState('Tous');

  // [NOTION: useEffect fetch] (TP7) Requete GET au montage ([] = une seule fois) ; fonction async DEFINIE A L'INTERIEUR car le callback de useEffect ne peut pas etre async (il doit retourner rien ou un cleanup, pas une Promise).
  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true);
        const res = await api.get('/articles');
        setArticles(res.data); // Axios place le JSON recu dans res.data
      } catch (err) {
        setError('Impossible de contacter le serveur Express (port 5000).');
      } finally {
        setLoading(false); // Arrete le chargement dans tous les cas
      }
    }
    fetchArticles();
  }, []);

  // [NOTION: Etats loading/error] (TP7) Gardes d'affichage avant de parcourir articles.map().
  if (loading) return <p>Chargement des articles depuis Express...</p>;
  if (error) return <div style={{ color: 'red' }}>Erreur : {error}</div>;

  // [NOTION: Filtre par categorie] (TP7) Defi 2 : filtrage en memoire sur les donnees deja chargees -> aucune nouvelle requete HTTP a chaque clic.
  const categories = ['Tous', 'Architecture', 'Cybersecurite', 'Front-End', 'Back-End'];
  const articlesFiltres = categorieActive === 'Tous'
    ? articles
    : articles.filter((article) => article.categorie === categorieActive);

  // Affichage nominal une fois les donnees recues
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h2>Catalogue des Articles ({articlesFiltres.length})</h2>
        <Link to="/nouveau" className="btn-primary">+ Nouvel Article</Link>
      </div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategorieActive(cat)}
            className={categorieActive === cat ? 'filter-btn active' : 'filter-btn'}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="card-grid">
        {articlesFiltres.map((article) => (
          <div key={article.id} className="card">
            <span className="badge">{article.categorie}</span>
            <h3>{article.titre}</h3>
            <p>{article.contenu}</p>
            {/* [NOTION: Link vs a] (TP7) Lien dynamique vers la route /articles/:id, sans rechargement de page. */}
            <Link to={`/articles/${article.id}`}>Lire le detail &rarr;</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
