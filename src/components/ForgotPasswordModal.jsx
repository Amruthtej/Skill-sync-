import React, { useEffect, useState } from 'react';
import { KeyRound, Loader2, Mail, X } from 'lucide-react';
import FormInput from './FormInput';
import AlertBanner from './AlertBanner';
import { isValidEmail, isValidPhone } from '../utils/validation';
import { requestPasswordReset } from '../services/authService';

export default function ForgotPasswordModal({ isOpen, initialIdentifier = '', onClose }) {
  const [identifier, setIdentifier] = useState(initialIdentifier);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIdentifier(initialIdentifier);
      setError('');
      setStatusMessage('');
    }
  }, [isOpen, initialIdentifier]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = identifier.trim();
    if (!trimmed) {
      setError('Enter the email address or phone number linked to your account.');
      return;
    }
    if (!isValidEmail(trimmed) && !isValidPhone(trimmed)) {
      setError('Enter a valid email address or 10–15 digit phone number.');
      return;
    }

    setError('');
    setStatusMessage('');
    setIsSubmitting(true);

    try {
      const result = await requestPasswordReset(trimmed);
      setStatusMessage(
        `Password reset instructions have been prepared via ${result.channel} for ${result.deliveredTo}.`
      );
    } catch (err) {
      setError(err.message || 'Unable to process password reset.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="forgot-password-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-fade-in-up w-full max-w-md rounded-2xl border border-slate-700/70 glass-panel p-6 shadow-card-dark">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 border border-blue-400/30 text-blue-400">
              <KeyRound className="h-5 w-5" />
            </div>
            <div>
              <h3 id="forgot-password-title" className="font-display text-lg font-bold text-white">
                Reset Password
              </h3>
              <p className="text-xs text-slate-400">
                Recover access to your SkillSync student account
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {statusMessage && (
            <AlertBanner
              variant="success"
              title="Reset Request Confirmed"
              message={statusMessage}
            />
          )}

          {error && <AlertBanner variant="error" message={error} />}

          <FormInput
            id="reset-identifier"
            name="resetIdentifier"
            label="Registered Email or Phone Number"
            value={identifier}
            onChange={(e) => {
              setIdentifier(e.target.value);
              if (error) setError('');
            }}
            placeholder="alex.rivera@campus.edu or +1 415 555 0192"
            icon={Mail}
            required
          />

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800/80 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-glow-blue hover:from-blue-500 hover:to-purple-500 disabled:opacity-60 transition-all"
            >
              {isSubmitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Send Reset Link
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
