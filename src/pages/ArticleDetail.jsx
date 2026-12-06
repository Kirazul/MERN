// =============================================================================
// src/pages/ArticleDetail.jsx -- Detail d'un article (TP7 + TP8 + TP9)
// Role : lire :id dans l'URL et charger l'article (TP7), bouton Supprimer visible si connecte
// (TP8), synthese Gemini en 3 points via le BFF (TP9).
// =============================================================================
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';

export default function ArticleDetail() {
  // [NOTION: useParams] (TP7) Lit le segment :id de l'URL (/articles/2 -> "2") ; c'est toujours une CHAINE (le serveur fait parseInt).
  const { id } = useParams();
  const navigate = useNavigate();
  // [NOTION: useSelector] (TP8) Utilisateur connecte, sert a afficher ou non le bouton Supprimer.
  const user = useSelector((state) => state.auth.user);
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [synthese, setSynthese] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [erreurAI, setErreurAI] = useState('');

  // ----------------------------------------------------------------------------
  // Chargement de l'article
  // ----------------------------------------------------------------------------
  // [NOTION: useEffect dependance id] (TP7) id dans le tableau de dependances : si l'URL passe de /articles/1 a /articles/2 sans demonter le composant, l'effet se relance.
  useEffect(() => {
    async function fetchOne() {
      setLoading(true); // nouvel id -> on repasse en chargement
      try {
        const res = await api.get(`/articles/${id}`); // Requete GET ciblee
        setArticle(res.data);
      } catch {
        setArticle(null); // 404 ou erreur reseau -> affichage "Article introuvable"
      } finally {
        setLoading(false);
      }
    }
    fetchOne();
  }, [id]);

  // ----------------------------------------------------------------------------
  // Synthese IA (TP9)
  // ----------------------------------------------------------------------------
  // [NOTION: BFF] (TP9) Le front appelle /api/ai/summarize sur NOTRE serveur, jamais Gemini directement (la cle reste cote serveur).
  const handleResumer = async () => {
    try {
      setErreurAI('');
      setLoadingAI(true);
      const res = await api.post('/ai/summarize', { titre: article.titre, contenu: article.contenu });
      // [NOTION: Sortie structuree JSON] (TP9) Reponse au format du schema : { points: [string, string, string], tempsLecture: number }.
      setSynthese(res.data);
    } catch (err) {
      setErreurAI(err.response?.data?.message || 'Erreur lors de la synthese Gemini.');
    } finally {
      setLoadingAI(false);
    }
  };

  // ----------------------------------------------------------------------------
  // Suppression
  // ----------------------------------------------------------------------------
  // [NOTION: Suppression article] (TP7) Defi 1 : DELETE /articles/:id (jeton ajoute par l'intercepteur) puis retour a la liste.
  const handleDelete = async () => {
    try {
      await api.delete(`/articles/${id}`);
      // [NOTION: useNavigate] (TP7) Redirection programmatique apres une action (pas un clic sur un lien).
      navigate('/articles');
    } catch (err) {
      // 403 si on n'est ni l'auteur ni admin (controle de propriete cote serveur)
      setErreurAI(err.response?.data?.message || 'Erreur lors de la suppression.');
    }
  };

  // [NOTION: Etats loading/error] (TP7) Gardes d'affichage avant d'acceder a article.titre.
  if (loading) return <p>Chargement...</p>;
  if (!article) return <p>Article introuvable.</p>;

  return (
    <article style={{ background: 'white', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
      {/* [NOTION: Link vs a] (TP7) Retour a la liste sans recharger la page. */}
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
      {/* [NOTION: Bouton conditionnel] (TP8) Defi 1 : Supprimer n'apparait que pour l'auteur de l'article ou un admin (UX) ; le serveur verifie quand meme JWT + propriete. */}
      {user && (user.role === 'admin' || user.name === article.auteur) && (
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
