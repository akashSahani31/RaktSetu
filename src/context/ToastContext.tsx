import React, { createContext, useCallback, useContext, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastItem {
  id: string;
  title: string;
  message?: string;
  type: ToastType;
}

interface ToastContextValue {
  addToast: (title: string, message?: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextValue>({ addToast: () => {} });

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (title: string, message?: string, type: ToastType = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, message, type }]);
      setTimeout(() => removeToast(id), 4600);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div
        className="fixed bottom-20 right-4 z-[90] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2.5 md:bottom-6"
        aria-live="polite"
      >
        <AnimatePresence>
          {toasts.map((toast) => {
            const styles = {
              success: 'border-emerald-500/40 bg-[#101815]/95 text-emerald-100',
              error: 'border-[#FF355E]/50 bg-[#200B11]/95 text-rose-100',
              warning: 'border-amber-500/40 bg-[#1D160C]/95 text-amber-100',
              info: 'border-[#E63950]/35 bg-[#14141C]/95 text-[#F8F8FA]',
            }[toast.type];

            const Icon = {
              success: CheckCircle2,
              error: AlertCircle,
              warning: AlertCircle,
              info: Info,
            }[toast.type];

            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.95 }}
                className={`flex items-start gap-3 rounded-2xl border p-3.5 shadow-2xl backdrop-blur-xl ${styles}`}
              >
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-current opacity-90" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold leading-snug">{toast.title}</p>
                  {toast.message && (
                    <p className="mt-0.5 text-xs text-white/75 leading-relaxed">{toast.message}</p>
                  )}
                </div>
                <button
                  onClick={() => removeToast(toast.id)}
                  className="rounded-lg p-1 text-white/60 transition hover:bg-white/10 hover:text-white"
                  aria-label="Dismiss notification"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
