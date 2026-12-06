// =============================================================================
// src/components/Footer.jsx -- Pied de page (TP7)
// Role : composant de presentation affiche par RootLayout sous chaque page.
// =============================================================================
import React from 'react';

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid #e2e8f0', backgroundColor: '#ffffff', padding: '18px 0', marginTop: 'auto', textAlign: 'center', color: '#64748b', fontSize: '0.85rem' }}>
      <div className="container">
        © 2026--2027 École Polytechnique de Sousse -- Cursus Ingénieur MERN Stack
      </div>
    </footer>
  );
}
