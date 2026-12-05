import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import axios from 'axios';

export default function ArticleCreate() {
  const [titre, setTitre] = useState('');
  const [categorie, setCategorie] = useState('Architecture');
  const [contenu, setContenu] = useState('');
  const [topic, setTopic] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); // Empeche le rechargement HTML du formulaire
    if (!titre.trim() || !contenu.trim()) return;
    // 1. Envoie le nouvel article au serveur Express via POST
    await api.post('/articles', { titre, categorie, contenu });
    // 2. Redirige instantanement vers la liste (qui rechargera les articles via GET)
    navigate('/articles');
  };

  const handleGenerate = async () => {
    if (!topic.trim()) return alert('Veuillez saisir un sujet');
    try {
      const { data } = await axios.post('http://localhost:5000/api/ai/draft', { topic });
      setTitre(data.title);
      setContenu(data.content);
    } catch (err) {
      alert(err.response?.data?.message || 'Erreur génération IA');
    }
  };

  // ... (Rendu JSX du formulaire controle)
  return (
    <div>
      <h2>Publier un Nouvel Article</h2>
      <div>
        <label>Générer avec IA</label>
        <input type="text" placeholder="Ex: React Hooks" value={topic} onChange={(e) => setTopic(e.target.value)} />
        <button type="button" onClick={handleGenerate}>Générer Brouillon</button>
      </div>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Titre</label>
          <input type="text" value={titre} onChange={(e) => setTitre(e.target.value)} />
        </div>
        <div>
          <label>Categorie</label>
          <select value={categorie} onChange={(e) => setCategorie(e.target.value)}>
            <option value="Architecture">Architecture</option>
            <option value="Front-End">Front-End</option>
            <option value="Back-End">Back-End</option>
            <option value="Cybersecurite">Cybersecurite</option>
          </select>
        </div>
        <div>
          <label>Contenu</label>
          <textarea rows="4" value={contenu} onChange={(e) => setContenu(e.target.value)} />
        </div>
        <button type="submit" className="btn-primary">Enregistrer sur Express</button>
      </form>
    </div>
  );
}
