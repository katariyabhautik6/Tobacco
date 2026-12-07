import React from 'react';
import { CheckCircle2, X } from 'lucide-react';
import './ToastNotice.css';

export function ToastNotice({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div className="fl-toast" role="status" aria-live="polite">
      <CheckCircle2 size={16} className="fl-toast-icon" aria-hidden="true" />
      <span className="fl-toast-text">{message}</span>
      <button
        type="button"
        className="fl-toast-close"
        aria-label="Dismiss notification"
        onClick={onDismiss}
      >
        <X size={14} />
      </button>
    </div>
  );
}
