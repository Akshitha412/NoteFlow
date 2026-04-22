import React, { useEffect } from 'react';
import './Toast.css';

export default function Toast({ message, type = 'error', onDismiss }) {
  useEffect(() => {
    const t = setTimeout(onDismiss, 4000);
    return () => clearTimeout(t);
  }, [onDismiss]);

  return (
    <div className={`toast toast--${type}`} role="alert">
      <span className="toast__icon">{type === 'error' ? '⚠' : '✓'}</span>
      <span className="toast__msg">{message}</span>
      <button className="toast__close" onClick={onDismiss} aria-label="Dismiss">✕</button>
    </div>
  );
}
