import React, { useState } from 'react';
import { ArrowRight, Loader2, Lock, Mail, Sparkles } from 'lucide-react';
import FormInput from './FormInput';
import AlertBanner from './AlertBanner';
import ForgotPasswordModal from './ForgotPasswordModal';
import { validateLoginForm } from '../utils/validation';
import {
  getDemoCredentials,
  getRememberedIdentifier,
  loginStudent,
} from '../services/authService';

export default function LoginForm({ onSuccess, onSwitchToRegister }) {
  const remembered = getRememberedIdentifier();
  const [values, setValues] = useState({
    identifier: remembered,
    password: '',
    rememberMe: Boolean(remembered),
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isForgotOpen, setIsForgotOpen] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const nextValue = type === 'checkbox' ? checked : value;
    setValues((prev) => ({ ...prev, [name]: nextValue }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitError) setSubmitError('');
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    const fieldErrors = validateLoginForm(values);
    if (fieldErrors[name]) {
      setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
    }
  };

  const handleUseDemo = () => {
    const demo = getDemoCredentials();
    setValues((prev) => ({
      ...prev,
      identifier: demo.identifier,
      password: demo.password,
    }));
    setErrors({});
    setSubmitError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateLoginForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const profile = await loginStudent(values);
      onSuccess(profile, 'Welcome back! You have successfully signed in to SkillSync.');
    } catch (err) {
      setSubmitError(err.message || 'Sign in failed. Please check your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-5 animate-fade-in-up" noValidate>
        <div className="space-y-1">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            Welcome back
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Sign in with your email or phone number to reconnect with teammates.
          </p>
        </div>

        {submitError && (
          <AlertBanner
            variant="error"
            title="Authentication Error"
            message={submitError}
            onDismiss={() => setSubmitError('')}
          />
        )}

        <div className="space-y-4">
          <FormInput
            id="login-identifier"
            name="identifier"
            label="Email or Phone Number"
            value={values.identifier}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="alex.rivera@campus.edu or +1 415 555 0192"
            icon={Mail}
            error={errors.identifier}
            autoComplete="username"
            required
          />

          <FormInput
            id="login-password"
            name="password"
            type="password"
            label="Password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Enter your password"
            icon={Lock}
            error={errors.password}
            autoComplete="current-password"
            required
          />
        </div>

        <div className="flex items-center justify-between gap-2 text-xs">
          <label className="inline-flex items-center gap-2 cursor-pointer select-none text-slate-300 hover:text-white transition-colors">
            <input
              type="checkbox"
              name="rememberMe"
              checked={values.rememberMe}
              onChange={handleChange}
              className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-blue-500 focus:ring-2 focus:ring-blue-500/30 focus:ring-offset-0"
            />
            <span>Remember me</span>
          </label>

          <button
            type="button"
            onClick={() => setIsForgotOpen(true)}
            className="font-semibold text-blue-400 hover:text-blue-300 transition-colors"
          >
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="group relative flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-glow-blue hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 focus:outline-none focus:ring-2 focus:ring-blue-400/50 disabled:opacity-60 transition-all duration-200"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              Sign In to SkillSync
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>

        {/* Demo quick-fill helper */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <Sparkles className="h-3.5 w-3.5 text-purple-400 shrink-0" />
            <span>Want a quick preview?</span>
          </div>
          <button
            type="button"
            onClick={handleUseDemo}
            className="text-[11px] font-semibold text-blue-300 hover:text-blue-200 underline underline-offset-2 transition-colors"
          >
            Fill Demo Student Credentials
          </button>
        </div>

        <p className="text-center text-xs text-slate-400 pt-1">
          New to SkillSync?{' '}
          <button
            type="button"
            onClick={onSwitchToRegister}
            className="font-semibold text-blue-400 hover:text-blue-300 transition-colors"
          >
            Create a student account
          </button>
        </p>
      </form>

      <ForgotPasswordModal
        isOpen={isForgotOpen}
        initialIdentifier={values.identifier}
        onClose={() => setIsForgotOpen(false)}
      />
    </>
  );
}
