import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem, clearCart, applyPromoCode } from '../redux/cartSlice';

export default function Cart() {
  const { items, totalCount, totalPrice, discountPercent, discountedPrice, promoError } =
    useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const [code, setCode] = useState(''); // Défi 2 : saisie du code promo (état local)

  const handleApply = (e) => {
    e.preventDefault();
    dispatch(applyPromoCode(code));
  };

  return (
    <div className="cart-card">
      <div className="cart-header">
        <h3>Mon Panier Redux</h3>
        {items.length > 0 && <button onClick={() => dispatch(clearCart())}>Vider</button>}
      </div>

      {items.length === 0 ? (
        <p>Le panier est actuellement vide.</p>
      ) : (
        <>
          {items.map((item) => (
            <div key={item.id} className="cart-row">
              <span>
                {item.name} ({item.price} DT x {item.quantity})
              </span>
              <div>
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

          {/* Défi 2 : code promo POLY2027 */}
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
