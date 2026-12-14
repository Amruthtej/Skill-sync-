import React from 'react';

export default function Logo({ size = 'md', showTagline = false }) {
  const iconSizes = {
    sm: 'w-9 h-9',
    md: 'w-11 h-11',
    lg: 'w-14 h-14',
  };

  const titleSizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
  };

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 via-indigo-500/15 to-purple-500/25 border border-blue-400/30 shadow-glow-blue ${iconSizes[size]}`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="skillsync-grad-a" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          {/* Sync orbit arcs */}
          <path
            d="M12 13C15.5 8.5 23 7.8 27.8 11.8"
            stroke="url(#skillsync-grad-a)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M28 27C24.5 31.5 17 32.2 12.2 28.2"
            stroke="url(#skillsync-grad-a)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Cross-link edges */}
          <path
            d="M12 14L28 26M28 14L12 26"
            stroke="url(#skillsync-grad-a)"
            strokeWidth="1.8"
            strokeOpacity="0.65"
            strokeLinecap="round"
          />
          {/* Skill nodes */}
          <circle cx="11.5" cy="13.5" r="3.6" fill="#3b82f6" stroke="#bfdbfe" strokeWidth="1.4" />
          <circle cx="28.5" cy="13.5" r="3.6" fill="#8b5cf6" stroke="#ddd6fe" strokeWidth="1.4" />
          <circle cx="11.5" cy="26.5" r="3.6" fill="#06b6d4" stroke="#cffafe" strokeWidth="1.4" />
          <circle cx="28.5" cy="26.5" r="3.6" fill="#a855f7" stroke="#f3e8ff" strokeWidth="1.4" />
          {/* Center nexus */}
          <circle cx="20" cy="20" r="3" fill="#ffffff" />
        </svg>
      </div>

      <div className="flex flex-col">
        <span
          className={`font-display font-bold tracking-tight text-white leading-none ${titleSizes[size]}`}
        >
          Skill<span className="text-gradient-brand">Sync</span>
        </span>
        {showTagline && (
          <span className="mt-1 text-xs font-medium tracking-wide text-blue-300/90">
            Connect Skills. Build Teams. Create Impact.
          </span>
        )}
      </div>
    </div>
  );
}
