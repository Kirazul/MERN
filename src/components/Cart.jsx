// Cart.jsx — Panier (TP6).
// Lit le slice cart avec useSelector, le modifie avec dispatch ;
// contient le formulaire du code promo (défi 2).

import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem, clearCart, applyPromoCode } from '../redux/cartSlice';

export default function Cart() {
  // --- Redux ---
  // [NOTION: useSelector] (TP6) Lit l'état du panier dans le store ; le composant se re-rend quand la valeur sélectionnée (ici tout state.cart) change.
  const { items, totalCount, totalPrice, discountPercent, discountedPrice, promoError } =
    useSelector((state) => state.cart);
  // [NOTION: useDispatch] (TP6) dispatch envoie les actions générées par createSlice au store.
  const dispatch = useDispatch();

  // --- State local ---
  // [NOTION: État local vs global] (TP6) Le texte tapé ne concerne que ce formulaire -> useState local ; seul le code validé part dans Redux.
  const [code, setCode] = useState('');

  // --- Handlers ---
  // [NOTION: Défi 2 code promo] (TP6) À la soumission, on dispatch applyPromoCode(code) : le reducer valide POLY2027 et calcule -20 %.
  const handleApply = (e) => {
    e.preventDefault(); // empêche le rechargement de la page par le <form>
    dispatch(applyPromoCode(code));
  };

  // --- Rendu ---
  return (
    <div className="cart-card">
      <div className="cart-header">
        <h3>Mon Panier Redux</h3>
        {items.length > 0 && <button onClick={() => dispatch(clearCart())}>Vider</button>}
      </div>

      {/* [NOTION: Rendu conditionnel] (TP6) Ternaire : message "vide" OU liste des articles + totaux. */}
      {items.length === 0 ? (
        <p>Le panier est actuellement vide.</p>
      ) : (
        <>
          {/* [NOTION: key dans les listes] (TP6) key={item.id} : identifiant stable de chaque ligne du panier. */}
          {items.map((item) => (
            <div key={item.id} className="cart-row">
              <span>
                {item.name} ({item.price} DT x {item.quantity})
              </span>
              <div>
                {/* [NOTION: dispatch] (TP6) Chaque bouton envoie une action : removeItem(id) / addItem(item). */}
                <button onClick={() => dispatch(removeItem(item.id))}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch(addItem(item))}>+</button>
              </div>
            </div>
          ))}

          <p>
            Nombre total d’articles : <strong>{totalCount}</strong>
          </p>
          <p>
            Montant Total : <strong>{totalPrice} DT</strong>
          </p>

          {/* [NOTION: Composant contrôlé] (TP6) L'input a value={code} + onChange : sa valeur vit dans l'état React. */}
          <form onSubmit={handleApply} style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Code promo"
              style={{ flex: 1, padding: '6px 10px', borderRadius: '8px', border: '1px solid var(--bord)', background: 'var(--fond)', color: 'var(--texte)' }}
            />
            <button type="submit" className="principal">Appliquer</button>
          </form>
          {promoError && <p style={{ color: '#dc2626' }}>{promoError}</p>}
          {discountPercent > 0 && (
            <p className="remise">
              Remise de {discountPercent} % : {discountedPrice} DT
            </p>
          )}
        </>
      )}
    </div>
  );
}
