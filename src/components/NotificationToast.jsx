import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { hideToast } from '../redux/uiSlice';

// Défi 3 : notification verte, masquée automatiquement après 3 secondes
export default function NotificationToast() {
  const { message, visible } = useSelector((state) => state.ui);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => dispatch(hideToast()), 3000);
    // Nettoyage : un nouveau clic relance un délai complet de 3 s
    return () => clearTimeout(timer);
  }, [visible, message, dispatch]);

  if (!visible) return null;

  return (
    <div className="toast" role="status">
      {message}
    </div>
  );
}
