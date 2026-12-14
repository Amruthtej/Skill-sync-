import React from 'react';
import { Layers, Rocket, ShieldCheck } from 'lucide-react';
import Logo from './Logo';
import CollaborationIllustration from './CollaborationIllustration';

export default function AuthLayout({
  activeMode,
  onModeChange,
  isAuthenticated,
  children,
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-navy-950 text-slate-100">
      {/* Subtle futuristic grid & ambient electric blue / purple gradients */}
      <div className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none fixed -top-32 -left-24 h-[440px] w-[440px] rounded-full bg-blue-600/20 blur-[120px] animate-pulse-glow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed top-1/3 -right-32 h-[460px] w-[460px] rounded-full bg-purple-600/20 blur-[130px] animate-pulse-glow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed -bottom-40 left-1/3 h-[380px] w-[380px] rounded-full bg-cyan-500/10 blur-[110px]"
        aria-hidden="true"
      />

      {/* Top minimal navigation header */}
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 pt-5 pb-2">
        <Logo size="md" />
        <div className="flex items-center gap-2 rounded-full border border-slate-800/90 bg-slate-900/70 px-3 py-1.5 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_8px_#60a5fa]" />
          <span className="text-[11px] font-medium text-slate-300">
            Student Collaboration Platform
          </span>
        </div>
      </header>

      {/* Main responsive split-screen container */}
      <main className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 items-start gap-8 lg:gap-12 px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Left Hero & Collaboration Illustration Column */}
        <section className="lg:col-span-6 space-y-6 lg:sticky lg:top-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold text-blue-300">
              <span>Built for Campus Builders &amp; Hackathon Teams</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl xl:text-5xl font-bold tracking-tight text-white leading-[1.12]">
              Connect Skills.{' '}
              <span className="text-gradient-brand">Build Teams.</span>{' '}
              Create Impact.
            </h1>

            <p className="max-w-xl text-sm sm:text-base text-slate-300/90 leading-relaxed">
              SkillSync helps college students discover peers with complementary technical and
              creative strengths—so you can form balanced teams for academic projects, hackathons,
              and ambitious campus builds.
            </p>
          </div>

          <CollaborationIllustration />

          {/* Value highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-3.5 backdrop-blur-sm">
              <Layers className="h-4 w-4 text-blue-400 mb-2" />
              <p className="text-xs font-semibold text-white">Complementary Skills</p>
              <p className="mt-0.5 text-[11px] text-slate-400 leading-snug">
                Pair developers, designers, researchers &amp; speakers effortlessly.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-3.5 backdrop-blur-sm">
              <Rocket className="h-4 w-4 text-purple-400 mb-2" />
              <p className="text-xs font-semibold text-white">Hackathon Ready</p>
              <p className="mt-0.5 text-[11px] text-slate-400 leading-snug">
                Match based on real project availability and shared domains.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-3.5 backdrop-blur-sm">
              <ShieldCheck className="h-4 w-4 text-cyan-400 mb-2" />
              <p className="text-xs font-semibold text-white">Campus Focused</p>
              <p className="mt-0.5 text-[11px] text-slate-400 leading-snug">
                Structured profiles tailored for college years and departments.
              </p>
            </div>
          </div>
        </section>

        {/* Right Interactive Auth Card Column */}
        <section className="lg:col-span-6 w-full max-w-xl mx-auto lg:max-w-none">
          <div className="relative rounded-3xl p-[1px] bg-gradient-to-br from-blue-500/40 via-slate-700/40 to-purple-500/40 shadow-card-dark">
            <div className="rounded-[calc(1.5rem-1px)] glass-panel p-5 sm:p-7">
              {!isAuthenticated && (
                <div
                  role="tablist"
                  aria-label="Authentication mode"
                  className="grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-800 bg-slate-950/80 p-1.5 mb-6"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeMode === 'login'}
                    onClick={() => onModeChange('login')}
                    className={`rounded-xl py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                      activeMode === 'login'
                        ? 'bg-gradient-to-r from-blue-600/90 to-indigo-600/90 text-white shadow-glow-blue'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeMode === 'register'}
                    onClick={() => onModeChange('register')}
                    className={`rounded-xl py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                      activeMode === 'register'
                        ? 'bg-gradient-to-r from-indigo-600/90 to-purple-600/90 text-white shadow-glow-purple'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Create Account
                  </button>
                </div>
              )}

              {children}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
