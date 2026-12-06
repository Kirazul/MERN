// ProductList.jsx — Catalogue des produits (TP6).
// N'affiche que des données statiques ; n'écrit dans le store que via dispatch.

import React from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../redux/cartSlice';
import { showToast } from '../redux/uiSlice';
import { products } from '../data/products';

export default function ProductList() {
  // --- Redux ---
  // [NOTION: useDispatch] (TP6) Récupère la fonction dispatch : seul moyen pour un composant de demander une modification du store.
  const dispatch = useDispatch();

  // --- Rendu ---
  return (
    <div className="product-grid">
      {/* [NOTION: key dans les listes] (TP6) map() génère une carte par produit ; key={product.id} unique et stable permet à React d'identifier chaque élément. */}
      {products.map((product) => (
        <div key={product.id} className="product-card">
          <h4>{product.name}</h4>

          <span>{product.price} DT</span>

          <button
            onClick={() => {
              // [NOTION: Flux unidirectionnel] (TP6) Clic -> dispatch(action) -> reducer -> nouvel état dans le store -> useSelector re-rend Navbar/Cart.
              dispatch(addItem(product));
              dispatch(showToast(`${product.name} ajouté au panier`)); // Défi 3 : déclenche le toast
            }}
          >
            + Ajouter
          </button>
        </div>
      ))}
    </div>
  );
}
