// =============================================================================
// src/pages/ArticleCreate.jsx -- Formulaire de publication (TP7 + TP8 + TP9)
// Role : POST d'un article (route protegee, TP8) et generation d'un brouillon
// par Gemini via le BFF avec choix du ton (TP9).
// =============================================================================
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function ArticleCreate() {
  const [titre, setTitre] = useState('');
  const [categorie, setCategorie] = useState('Architecture');
  const [contenu, setContenu] = useState('');
  const [ton, setTon] = useState('Academique');
  const [loadingAI, setLoadingAI] = useState(false);
  const [erreur, setErreur] = useState('');
  const navigate = useNavigate();

  // ----------------------------------------------------------------------------
  // Publication de l'article
  // ----------------------------------------------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault(); // Empeche le rechargement HTML du formulaire (on reste dans la SPA)
    if (!titre.trim() || !contenu.trim()) {
      return setErreur('Le titre et le contenu sont obligatoires.');
    }
    try {
      setErreur('');
      // POST vers Express ; le JWT est ajoute par l'intercepteur, le serveur le verifie avec protect
      await api.post('/articles', { titre, categorie, contenu });
      // [NOTION: useNavigate] (TP7) navigate('/articles') : redirection programmatique apres succes (la liste rechargera via GET).
      navigate('/articles');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur lors de la publication.');
    }
  };

  // ----------------------------------------------------------------------------
  // Brouillon IA (TP9)
  // ----------------------------------------------------------------------------
  const handleGenererIA = async () => {
    if (!titre.trim()) return setErreur('Saisissez d abord un titre.');
    try {
      setErreur('');
      setLoadingAI(true);
      // [NOTION: BFF] (TP9) Appel a NOTRE route /api/ai/draft (JWT + rate limit) ; jamais d'appel direct a Gemini depuis le navigateur.
      // [NOTION: Intercepteur Axios] (TP8) Aucun header ecrit ici : l'intercepteur lit store.getState().auth.token automatiquement.
      const res = await api.post('/ai/draft', { titre, ton });
      setContenu(res.data.brouillon);
    } catch (err) {
      // Affiche le message du serveur : 400 (ton invalide), 401, 429 (rate limit) ou 502 (Gemini)
      setErreur(err.response?.data?.message || 'Erreur assistant Gemini.');
    } finally {
      setLoadingAI(false);
    }
  };

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', background: 'white', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
      <h2 style={{ marginBottom: '16px' }}>Publier un Nouvel Article (Assistant Gemini + JWT)</h2>
      {erreur && <p style={{ color: '#dc2626', marginBottom: '12px' }}>{erreur}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600' }}>Titre</label>
          <input
            type="text"
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600' }}>Categorie</label>
            <select
              value={categorie}
              onChange={(e) => setCategorie(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            >
              <option value="Architecture">Architecture</option>
              <option value="Front-End">Front-End</option>
              <option value="Back-End">Back-End</option>
              <option value="Cybersecurite">Cybersecurite</option>
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600' }}>Ton (IA)</label>
            {/* [NOTION: Liste blanche du ton] (TP9) Memes valeurs que TONS cote serveur ; le serveur revalide quand meme (400) car le client est modifiable. */}
            <select
              value={ton}
              onChange={(e) => setTon(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            >
              <option value="Academique">Academique</option>
              <option value="Vulgarisation">Vulgarisation</option>
              <option value="Synthetique">Synthetique</option>
            </select>
          </div>
          <button
            type="button"
            onClick={handleGenererIA}
            disabled={loadingAI}
            style={{ padding: '10px 16px', borderRadius: '8px', border: 'none', backgroundColor: '#7c3aed', color: 'white', fontWeight: '600', cursor: 'pointer' }}
          >
            {loadingAI ? 'Generation Gemini...' : 'Generer brouillon (Gemini)'}
          </button>
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600' }}>Contenu</label>
          <textarea
            rows="6"
            value={contenu}
            onChange={(e) => setContenu(e.target.value)}
            style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
        </div>
        <button type="submit" className="btn-primary">Publier l article</button>
      </form>
    </div>
  );
}
