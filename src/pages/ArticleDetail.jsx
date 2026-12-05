import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import axios from 'axios';

export default function ArticleDetail() {
  const { id } = useParams(); // 1. Lit le segment :id dans l'URL (/articles/2 -> "2")
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState('');

  useEffect(() => {
    async function fetchOne() {
      try {
        const res = await api.get(`/articles/${id}`); // 2. Requete GET ciblee
        setArticle(res.data);
      } finally {
        setLoading(false);
      }
    }
    fetchOne();
  }, [id]);

  const handleSummarize = async () => {
    try {
      const { data } = await axios.post('http://localhost:5000/api/ai/summarize', { text: article.contenu });
      setSummary(data.summary);
    } catch (err) {
      alert(err.response?.data?.message || 'Erreur résumé IA');
    }
  };

  if (loading) return <p>Chargement...</p>;
  if (!article) return <p>Article introuvable.</p>;

  return (
    <article style={{ background: 'white', padding: '24px', borderRadius: '12px' }}>
      <span className="badge">{article.categorie}</span>
      <h1>{article.titre}</h1>
      <p>{article.contenu}</p>
      <button onClick={handleSummarize}>Résumer avec IA</button>
      {summary && <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}><strong>Résumé:</strong> {summary}</div>}
      <Link to="/articles">&larr; Retour a la liste</Link>
    </article>
  );
}
