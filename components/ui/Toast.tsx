'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore } from '@/store/useUIStore';
import { CheckCircle, XCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Toast() {
  const { toasts, removeToast } = useUIStore();
  const [expanded, setExpanded] = useState(false);

  const icons = {
    success: <CheckCircle className="h-5 w-5 text-teal-400" />,
    error: <XCircle className="h-5 w-5 text-red-400" />,
    info: <Info className="h-5 w-5 text-purple-400" />,
    warning: <AlertTriangle className="h-5 w-5 text-amber-400" />,
  };

  const borderColors = {
    success: 'border-l-teal-400',
    error: 'border-l-red-400',
    info: 'border-l-purple-400',
    warning: 'border-l-amber-400',
  };

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];
    toasts.forEach((toast) => {
      const timer = setTimeout(() => removeToast(toast.id), 5000);
      timers.push(timer);
    });
    return () => timers.forEach(clearTimeout);
  }, [toasts, removeToast]);

  const visibleToasts = expanded ? toasts : toasts.slice(0, 3);
  const hiddenCount = toasts.length - 3;

  return (
    <div className="fixed right-4 top-4 z-50 flex flex-col gap-2">
      <AnimatePresence>
        {visibleToasts.map((toast, index) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.9 }}
            className={`relative flex items-start gap-3 rounded-xl border border-white/10 bg-black/60 px-4 py-3 backdrop-blur-xl ${borderColors[toast.type]}`}
            style={{ 
              zIndex: 50 - index,
              transform: index > 0 ? `translateY(${index * -8}px)` : undefined 
            }}
          >
            {icons[toast.type]}
            <div className="flex-1">
              {toast.title && (
                <p className="text-sm font-medium text-white">{toast.title}</p>
              )}
              {(toast.message || toast.title) && (
                <p className="text-sm text-white/70">
                  {toast.message || toast.title}
                </p>
              )}
              {toast.action && (
                <button
                  onClick={toast.action.onClick}
                  className="mt-2 text-sm text-purple-400 hover:text-purple-300 underline"
                >
                  {toast.action.label}
                </button>
              )}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-white/50 hover:text-white"
            >
              <X size={14} />
            </button>
            <motion.div
              initial={{ width: '100%' }}
              animate={{ width: '0%' }}
              transition={{ duration: 5, ease: 'linear' }}
              className="absolute bottom-0 left-0 h-0.5 bg-white/20"
            />
          </motion.div>
        ))}
      </AnimatePresence>
      
      {hiddenCount > 0 && !expanded && (
        <button
          onClick={() => setExpanded(true)}
          className="glass-card px-4 py-2 text-sm text-white/70 hover:text-white text-center"
        >
          + {hiddenCount} more
        </button>
      )}
      
      {expanded && hiddenCount > 0 && (
        <button
          onClick={() => setExpanded(false)}
          className="text-sm text-white/50 hover:text-white text-center"
        >
          Show less
        </button>
      )}
    </div>
  );
}