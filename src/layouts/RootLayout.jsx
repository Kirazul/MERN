// =============================================================================
// src/layouts/RootLayout.jsx -- Layout partage (TP7)
// Role : structure commune (Navbar + contenu + Footer) de toutes les routes enfants.
// =============================================================================
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function RootLayout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Ecrit une seule fois ici pour toutes les routes enfants (reste monte pendant la navigation) */}
      <Navbar />
      <main className="container" style={{ flex: 1, padding: '28px 16px' }}>
        {/* [NOTION: Outlet] (TP7) Emplacement ou React Router injecte la route enfant active (Accueil, ArticleList, ArticleDetail...). */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
