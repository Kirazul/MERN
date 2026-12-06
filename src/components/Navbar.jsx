// =============================================================================
// src/components/Navbar.jsx -- Barre de navigation (TP7 + TP8)
// Role : liens NavLink avec style actif (TP7) ; liens adaptes a l'etat de connexion
// lu dans Redux + bouton Deconnexion (TP8).
// =============================================================================
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

export default function Navbar() {
  // [NOTION: useSelector] (TP8) Lit state.auth.user dans le store ; la Navbar se re-rend automatiquement a la connexion / deconnexion.
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <header style={{ backgroundColor: '#1e3a8a', color: 'white', padding: '14px 20px' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '1.2rem' }}>Aziz Portal -- Mern</h1>
        <nav style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {/* [NOTION: NavLink] (TP7) Comme <Link> mais className recoit { isActive } pour styler le lien de la page courante. */}
          {/* [NOTION: NavLink end] (TP7) "end" sur "/" : actif seulement sur "/" exact, sinon Accueil resterait actif sur "/articles". */}
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Accueil
          </NavLink>
          <NavLink to="/articles" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Articles (API)
          </NavLink>
          <NavLink to="/a-propos" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            À propos
          </NavLink>
          {/* [NOTION: Affichage conditionnel] (TP8) Connecte : Publier + Deconnexion ; sinon : Connexion + Inscription. */}
          {user ? (
            <>
              <NavLink to="/nouveau" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                + Publier
              </NavLink>
              {/* [NOTION: logout] (TP8) dispatch(logout()) vide le store + localStorage, puis useNavigate redirige vers /login. */}
              <button
                onClick={() => { dispatch(logout()); navigate('/login'); }}
                style={{ cursor: 'pointer', padding: '6px 12px', borderRadius: '6px', border: 'none' }}
              >
                Deconnexion ({user.name})
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                Connexion
              </NavLink>
              <NavLink to="/register" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                Inscription
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
