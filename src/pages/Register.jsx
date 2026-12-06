// =============================================================================
// src/pages/Register.jsx -- Inscription (TP8, defi 3)
// Role : POST /auth/register puis redirection vers /login avec l'email pre-rempli.
// =============================================================================
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      // [NOTION: Register] (TP8) Defi 3 : le mot de passe part en clair sur HTTPS et est hache avec bcrypt cote serveur (jamais stocke en clair).
      await api.post('/auth/register', { name, email, password });
      // [NOTION: useNavigate] (TP7) Redirection vers /login avec un "state" (email + message) lu par useLocation dans Login.jsx.
      navigate('/login', { state: { email, message: 'Compte cree ! Connectez-vous.' } });
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur lors de l inscription.');
    }
  };

  return (
    <div style={{ maxWidth: '420px', margin: '40px auto', background: 'white', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
      <h2 style={{ marginBottom: '16px' }}>Creer un Compte</h2>
      {erreur && <p style={{ color: '#dc2626', marginBottom: '12px' }}>{erreur}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input
          type="text"
          placeholder="Nom complet"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
        <input
          type="email"
          placeholder="Adresse Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
        <input
          type="password"
          placeholder="Mot de passe (6 caracteres min.)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
          required
          style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
        <button type="submit" className="btn-primary">S inscrire</button>
      </form>
      <p style={{ marginTop: '14px', fontSize: '0.9rem' }}>
        Deja un compte ? <Link to="/login">Se connecter</Link>
      </p>
    </div>
  );
}
