// =============================================================================
// src/pages/Login.jsx -- Connexion (TP8)
// Role : POST /auth/login, puis stocker { token, user } dans Redux via loginSuccess.
// Pre-remplit l'email si on arrive depuis Register (location.state).
// =============================================================================
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

export default function Login() {
  // useLocation : recupere le state transmis par navigate('/login', { state }) depuis Register
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || 'etudiant@polytecsousse.tn');
  const [password, setPassword] = useState(location.state?.email ? '' : 'mern2026');
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      const res = await api.post('/auth/login', { email, password });
      // [NOTION: Login dispatch] (TP8) Envoie { token, user } au reducer loginSuccess (visible dans Redux DevTools) : store + localStorage mis a jour.
      dispatch(loginSuccess({ token: res.data.token, user: res.data.user }));
      navigate('/articles');
    } catch (err) {
      // 401 sur /auth/ : l'intercepteur ne deconnecte pas, on affiche juste le message
      setErreur(err.response?.data?.message || 'Identifiants invalides.');
    }
  };

  return (
    <div style={{ maxWidth: '420px', margin: '40px auto', background: 'white', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
      <h2 style={{ marginBottom: '16px' }}>Connexion au Portail</h2>
      {location.state?.message && !erreur && <p style={{ color: '#059669', marginBottom: '12px' }}>{location.state.message}</p>}
      {erreur && <p style={{ color: '#dc2626', marginBottom: '12px' }}>{erreur}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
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
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
        <button type="submit" className="btn-primary">Se connecter</button>
      </form>
      <p style={{ marginTop: '14px', fontSize: '0.9rem' }}>
        Pas encore de compte ? <Link to="/register">Creer un compte</Link>
      </p>
    </div>
  );
}
