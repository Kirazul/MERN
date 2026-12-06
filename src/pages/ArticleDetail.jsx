import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';

export default function ArticleDetail() {
  const { id } = useParams(); // 1. Lit le segment :id dans l'URL (/articles/2 -> "2")
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [synthese, setSynthese] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [erreurAI, setErreurAI] = useState('');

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

  const handleResumer = async () => {
    try {
      setErreurAI('');
      setLoadingAI(true);
      const res = await api.post('/ai/summarize', { titre: article.titre, contenu: article.contenu });
      setSynthese(res.data); // { points: [string, string, string], tempsLecture: number }
    } catch (err) {
      setErreurAI(err.response?.data?.message || 'Erreur lors de la synthese Gemini.');
    } finally {
      setLoadingAI(false);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/articles/${id}`);
      navigate('/articles');
    } catch (err) {
      setErreurAI(err.response?.data?.message || 'Erreur lors de la suppression.');
    }
  };

  if (loading) return <p>Chargement...</p>;
  if (!article) return <p>Article introuvable.</p>;

  return (
    <article style={{ background: 'white', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
      <Link to="/articles" style={{ display: 'inline-block', marginBottom: '12px' }}>&larr; Retour a la liste</Link>
      <div>
        <span className="badge">{article.categorie}</span>
      </div>
      <h1 style={{ margin: '10px 0' }}>{article.titre}</h1>
      <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '16px' }}>
        Auteur : {article.auteur}
      </p>

      <div style={{ margin: '16px 0', padding: '16px', background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong>Synthese Express par Gemini</strong>
          <button
            type="button"
            onClick={handleResumer}
            disabled={loadingAI}
            style={{ padding: '8px 14px', borderRadius: '6px', border: 'none', backgroundColor: '#059669', color: 'white', fontWeight: '600', cursor: 'pointer' }}
          >
            {loadingAI ? 'Analyse en cours...' : 'Resumer en 3 points cles'}
          </button>
        </div>
        {erreurAI && <p style={{ color: '#dc2626', marginTop: '8px' }}>{erreurAI}</p>}
        {synthese && (
          <div style={{ marginTop: '12px' }}>
            <p style={{ fontSize: '0.9rem', color: '#047857', marginBottom: '6px' }}>
              Temps de lecture estime : {synthese.tempsLecture} min
            </p>
            <ul style={{ paddingLeft: '20px', lineHeight: 1.6 }}>
              {synthese.points.map((pt, i) => <li key={i}>{pt}</li>)}
            </ul>
          </div>
        )}
      </div>

      <p style={{ lineHeight: 1.7, marginTop: '16px' }}>{article.contenu}</p>
      {user && (
        <button
          type="button"
          onClick={handleDelete}
          style={{ marginTop: '20px', padding: '10px 16px', borderRadius: '8px', border: 'none', backgroundColor: '#dc2626', color: 'white', fontWeight: '600', cursor: 'pointer' }}
        >
          Supprimer
        </button>
      )}
    </article>
  );
}
