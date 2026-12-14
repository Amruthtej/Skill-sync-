import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

const VARIANT_STYLES = {
  success: {
    container: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200',
    icon: CheckCircle2,
    iconColor: 'text-emerald-400',
  },
  error: {
    container: 'border-rose-500/40 bg-rose-500/10 text-rose-200',
    icon: AlertCircle,
    iconColor: 'text-rose-400',
  },
  info: {
    container: 'border-blue-500/40 bg-blue-500/10 text-blue-200',
    icon: Info,
    iconColor: 'text-blue-400',
  },
};

export default function AlertBanner({ variant = 'info', title, message, onDismiss }) {
  if (!message && !title) return null;

  const config = VARIANT_STYLES[variant] || VARIANT_STYLES.info;
  const Icon = config.icon;

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={`animate-fade-in-up flex items-start gap-3 rounded-xl border px-3.5 py-3 text-xs sm:text-sm ${config.container}`}
    >
      <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${config.iconColor}`} />
      <div className="flex-1 space-y-0.5">
        {title && <p className="font-semibold leading-snug">{title}</p>}
        {message && <p className="text-xs opacity-90 leading-relaxed">{message}</p>}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="rounded-lg p-1 opacity-70 hover:opacity-100 transition-opacity"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
