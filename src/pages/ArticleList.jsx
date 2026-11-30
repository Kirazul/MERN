import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleList() {
  // 1. Declarer le triptyque d'etat (toujours initialiser articles avec [])
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. Declencher la requete HTTP GET au montage du composant ([] = 1 seule fois)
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

  // 3. Gardes d'affichage avant de parcourir articles.map()
  if (loading) return <p>Chargement des articles depuis Express...</p>;
  if (error) return <div style={{ color: 'red' }}>Erreur : {error}</div>;

  // 4. Affichage nominal une fois les donnees recues
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h2>Catalogue des Articles ({articles.length})</h2>
        <Link to="/nouveau" className="btn-primary">+ Nouvel Article</Link>
      </div>
      <div className="card-grid">
        {articles.map((article) => (
          <div key={article.id} className="card">
            <span className="badge">{article.categorie}</span>
            <h3>{article.titre}</h3>
            <p>{article.contenu}</p>
            {/* Lien dynamique vers la route /articles/:id */}
            <Link to={`/articles/${article.id}`}>Lire le detail &rarr;</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
