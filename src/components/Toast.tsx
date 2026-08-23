import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Trash2, X, Database } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'save' | 'delete' | 'info' | 'error';
  title: string;
  description?: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  return (
    <div className="fixed bottom-10 right-5 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{ toast: ToastMessage; onDismiss: (id: string) => void }> = ({
  toast,
  onDismiss,
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  const getStyle = () => {
    switch (toast.type) {
      case 'save':
        return {
          bg: 'bg-emerald-900/95 border-emerald-500 text-white',
          icon: <Database className="w-4 h-4 text-emerald-300 shrink-0" />,
        };
      case 'delete':
        return {
          bg: 'bg-rose-950/95 border-rose-600 text-white',
          icon: <Trash2 className="w-4 h-4 text-rose-400 shrink-0" />,
        };
      case 'error':
        return {
          bg: 'bg-rose-900/95 border-rose-500 text-white',
          icon: <AlertCircle className="w-4 h-4 text-rose-300 shrink-0" />,
        };
      default:
        return {
          bg: 'bg-slate-900/95 border-slate-600 text-white',
          icon: <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />,
        };
    }
  };

  const style = getStyle();

  return (
    <div
      className={`pointer-events-auto border rounded-lg shadow-xl px-4 py-3 flex items-start justify-between gap-3 text-xs backdrop-blur-xs animate-in slide-in-from-bottom-2 duration-200 ${style.bg}`}
    >
      <div className="flex items-start gap-2.5">
        <div className="mt-0.5">{style.icon}</div>
        <div>
          <p className="font-semibold">{toast.title}</p>
          {toast.description && (
            <p className="text-[11px] opacity-90 mt-0.5 font-normal">{toast.description}</p>
          )}
        </div>
      </div>
      <button
        onClick={() => onDismiss(toast.id)}
        className="opacity-70 hover:opacity-100 p-0.5 rounded cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
