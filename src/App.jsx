// =============================================================================
// src/App.jsx -- Table de routage de la SPA (TP7, route protegee TP8)
// Role : associer chaque URL a une page ; toutes les pages sont enfants de RootLayout.
// =============================================================================
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import Accueil from './pages/Accueil';
import ArticleList from './pages/ArticleList';
import ArticleDetail from './pages/ArticleDetail';
import ArticleCreate from './pages/ArticleCreate';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';
import APropos from './pages/APropos';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <Routes>
      {/* [NOTION: Routes imbriquees] (TP7) Route parente RootLayout : Navbar/Footer ecrits une seule fois, les enfants s'affichent dans son <Outlet/> (sinon copier <Navbar/> dans chaque page). */}
      <Route path="/" element={<RootLayout />}>
        {/* [NOTION: Route index] (TP7) "index" = enfant affiche sur l'URL exacte du parent ("/"). */}
        <Route index element={<Accueil />} />
        <Route path="articles" element={<ArticleList />} />
        {/* [NOTION: Route dynamique] (TP7) ":id" est un parametre lu dans ArticleDetail avec useParams(). */}
        <Route path="articles/:id" element={<ArticleDetail />} />
        {/* [NOTION: ProtectedRoute] (TP8) /nouveau est enveloppee : sans utilisateur connecte -> redirection /login. */}
        <Route path="nouveau" element={<ProtectedRoute><ArticleCreate /></ProtectedRoute>} />
        <Route path="a-propos" element={<APropos />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        {/* [NOTION: Route 404] (TP7) path="*" attrape toute URL non reconnue -> page NotFound (dans le layout). */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
