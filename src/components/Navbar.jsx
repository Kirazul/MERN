import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <header style={{ backgroundColor: '#1e3a8a', color: 'white', padding: '14px 20px' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '1.2rem' }}>Aziz Portal -- Mern</h1>
        <nav style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {/* L'attribut "end" sur "/" evite qu'Accueil reste actif sur "/articles" */}
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Accueil
          </NavLink>
          <NavLink to="/articles" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Articles (API)
          </NavLink>
          {user ? (
            <>
              <NavLink to="/nouveau" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                + Publier
              </NavLink>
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
