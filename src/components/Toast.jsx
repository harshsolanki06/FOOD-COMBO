import { useState, useEffect, createContext, useContext, useCallback } from 'react';
import { CheckCircle, Info, AlertTriangle, X } from 'lucide-react';

const ToastContext = createContext();

export function useToast() {
  return useContext(ToastContext);
}

let toastId = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((toast) => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) =>
        prev.map((t) => (t.id === id ? { ...t, exiting: true } : t))
      );
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 300);
    }, toast.duration || 4000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, exiting: true } : t))
    );
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 300);
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`toast ${toast.type || 'success'} ${toast.exiting ? 'hiding' : ''}`}
          >
            <div className="toast-icon">
              {toast.type === 'info'    && <Info size={18} style={{ color: 'var(--info)' }} />}
              {toast.type === 'warning' && <AlertTriangle size={18} style={{ color: 'var(--warning)' }} />}
              {toast.type === 'error'   && <span style={{ fontSize: '1.1rem' }}>❌</span>}
              {(!toast.type || toast.type === 'success') && (
                <CheckCircle size={18} style={{ color: 'var(--primary)' }} />
              )}
            </div>
            <div className="toast-body">
              <div className="toast-title">{toast.title}</div>
              {toast.message && (
                <div className="toast-message">{toast.message}</div>
              )}
            </div>
            <button
              className="toast-close"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss notification"
            >
              <X size={16} />
            </button>
          </div>

        ))}
      </div>
    </ToastContext.Provider>
  );
}
