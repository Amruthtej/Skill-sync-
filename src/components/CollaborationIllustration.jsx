import React from 'react';
import { Code2, Cpu, Palette, Sparkles, Users } from 'lucide-react';

export default function CollaborationIllustration() {
  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-slate-700/50 bg-gradient-to-br from-slate-900/90 via-navy-900/95 to-indigo-950/70 p-5 sm:p-6 shadow-card-dark">
      {/* Ambient glows inside illustration */}
      <div
        className="pointer-events-none absolute -top-16 -left-16 h-48 w-48 rounded-full bg-blue-500/20 blur-3xl animate-pulse-glow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-16 -right-12 h-52 w-52 rounded-full bg-purple-500/20 blur-3xl animate-pulse-glow"
        aria-hidden="true"
      />

      {/* Header bar inside visual card */}
      <div className="relative z-10 flex items-center justify-between border-b border-slate-700/50 pb-3.5 mb-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
          <span className="text-xs font-semibold tracking-wide text-slate-200 uppercase">
            Live Campus Skill Network
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/15 border border-blue-400/30 px-2.5 py-1 text-[11px] font-medium text-blue-200">
          <Sparkles className="w-3 h-3 text-blue-300" />
          Team Match Ready
        </span>
      </div>

      {/* Central SVG Network Diagram representing students collaborating & sharing skills */}
      <div className="relative z-10">
        <svg
          viewBox="0 0 460 250"
          className="w-full h-auto"
          role="img"
          aria-label="Illustration of college students collaborating across engineering, design, and AI skills"
        >
          <defs>
            <linearGradient id="edge-blue-purple" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#a855f7" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="edge-purple-cyan" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.9" />
            </linearGradient>
            <radialGradient id="hub-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.35" />
              <stop offset="70%" stopColor="#8b5cf6" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle orbital rings */}
          <circle
            cx="230"
            cy="125"
            r="96"
            fill="url(#hub-glow)"
            stroke="#334155"
            strokeOpacity="0.55"
            strokeDasharray="4 5"
          />
          <circle
            cx="230"
            cy="125"
            r="56"
            fill="none"
            stroke="#475569"
            strokeOpacity="0.45"
          />

          {/* Connection lines between student nodes & central project hub */}
          <path
            d="M92 66 Q162 82 230 125"
            fill="none"
            stroke="url(#edge-blue-purple)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M368 66 Q298 82 230 125"
            fill="none"
            stroke="url(#edge-purple-cyan)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M96 188 Q166 168 230 125"
            fill="none"
            stroke="url(#edge-purple-cyan)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M364 188 Q296 168 230 125"
            fill="none"
            stroke="url(#edge-blue-purple)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Peer-to-peer horizontal dashed sync arcs */}
          <path
            d="M112 60 Q230 22 348 60"
            fill="none"
            stroke="#60a5fa"
            strokeOpacity="0.35"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
          <path
            d="M112 192 Q230 228 348 192"
            fill="none"
            stroke="#c084fc"
            strokeOpacity="0.35"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />

          {/* Center Collaborative Project Hub */}
          <g transform="translate(230, 125)">
            <circle r="34" fill="#0b1126" stroke="url(#edge-blue-purple)" strokeWidth="2.5" />
            <circle r="26" fill="#1e293b" fillOpacity="0.7" />
            <text
              x="0"
              y="-3"
              textAnchor="middle"
              fill="#f8fafc"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="Space Grotesk, sans-serif"
            >
              TEAM
            </text>
            <text
              x="0"
              y="11"
              textAnchor="middle"
              fill="#93c5fd"
              fontSize="8.5"
              fontWeight="600"
            >
              SYNCED
            </text>
          </g>

          {/* Student Node 1 (Top Left - Full-Stack / React) */}
          <g transform="translate(24, 34)">
            <rect
              width="124"
              height="56"
              rx="14"
              fill="#0f172a"
              fillOpacity="0.92"
              stroke="#3b82f6"
              strokeOpacity="0.55"
              strokeWidth="1.3"
            />
            <circle cx="24" cy="28" r="14" fill="#1d4ed8" fillOpacity="0.35" stroke="#60a5fa" strokeWidth="1.2" />
            <circle cx="24" cy="24" r="4.2" fill="#93c5fd" />
            <path d="M16.5 35 C18 30.5 30 30.5 31.5 35" fill="#93c5fd" />
            <text x="45" y="23" fill="#f1f5f9" fontSize="10.5" fontWeight="700">
              Maya · CS
            </text>
            <rect x="45" y="29" width="66" height="16" rx="8" fill="#1e3a8a" fillOpacity="0.7" />
            <text x="78" y="40" textAnchor="middle" fill="#93c5fd" fontSize="8.5" fontWeight="600">
              React · Python
            </text>
          </g>

          {/* Student Node 2 (Top Right - UI/UX Design) */}
          <g transform="translate(312, 34)">
            <rect
              width="124"
              height="56"
              rx="14"
              fill="#0f172a"
              fillOpacity="0.92"
              stroke="#a855f7"
              strokeOpacity="0.55"
              strokeWidth="1.3"
            />
            <circle cx="24" cy="28" r="14" fill="#7e22ce" fillOpacity="0.35" stroke="#c084fc" strokeWidth="1.2" />
            <circle cx="24" cy="24" r="4.2" fill="#e9d5ff" />
            <path d="M16.5 35 C18 30.5 30 30.5 31.5 35" fill="#e9d5ff" />
            <text x="45" y="23" fill="#f1f5f9" fontSize="10.5" fontWeight="700">
              Liam · Design
            </text>
            <rect x="45" y="29" width="66" height="16" rx="8" fill="#581c87" fillOpacity="0.7" />
            <text x="78" y="40" textAnchor="middle" fill="#e9d5ff" fontSize="8.5" fontWeight="600">
              UI/UX · Pitch
            </text>
          </g>

          {/* Student Node 3 (Bottom Left - AI/ML) */}
          <g transform="translate(24, 160)">
            <rect
              width="124"
              height="56"
              rx="14"
              fill="#0f172a"
              fillOpacity="0.92"
              stroke="#06b6d4"
              strokeOpacity="0.55"
              strokeWidth="1.3"
            />
            <circle cx="24" cy="28" r="14" fill="#0e7490" fillOpacity="0.35" stroke="#22d3ee" strokeWidth="1.2" />
            <circle cx="24" cy="24" r="4.2" fill="#a5f3fc" />
            <path d="M16.5 35 C18 30.5 30 30.5 31.5 35" fill="#a5f3fc" />
            <text x="45" y="23" fill="#f1f5f9" fontSize="10.5" fontWeight="700">
              Aria · AI/DS
            </text>
            <rect x="45" y="29" width="66" height="16" rx="8" fill="#164e63" fillOpacity="0.75" />
            <text x="78" y="40" textAnchor="middle" fill="#a5f3fc" fontSize="8.5" fontWeight="600">
              AI/ML · C++
            </text>
          </g>

          {/* Student Node 4 (Bottom Right - Robotics / Hardware) */}
          <g transform="translate(312, 160)">
            <rect
              width="124"
              height="56"
              rx="14"
              fill="#0f172a"
              fillOpacity="0.92"
              stroke="#6366f1"
              strokeOpacity="0.55"
              strokeWidth="1.3"
            />
            <circle cx="24" cy="28" r="14" fill="#4338ca" fillOpacity="0.35" stroke="#818cf8" strokeWidth="1.2" />
            <circle cx="24" cy="24" r="4.2" fill="#c7d2fe" />
            <path d="M16.5 35 C18 30.5 30 30.5 31.5 35" fill="#c7d2fe" />
            <text x="45" y="23" fill="#f1f5f9" fontSize="10.5" fontWeight="700">
              Noah · ECE
            </text>
            <rect x="45" y="29" width="66" height="16" rx="8" fill="#312e81" fillOpacity="0.75" />
            <text x="78" y="40" textAnchor="middle" fill="#c7d2fe" fontSize="8.5" fontWeight="600">
              Robotics · IoT
            </text>
          </g>
        </svg>
      </div>

      {/* Bottom feature strip inside illustration */}
      <div className="relative z-10 mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3.5 border-t border-slate-700/50">
        <div className="flex items-center gap-2 rounded-xl bg-slate-950/60 px-2.5 py-2 border border-slate-800/80">
          <Code2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
          <span className="text-[11px] font-medium text-slate-300 truncate">Engineering</span>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-slate-950/60 px-2.5 py-2 border border-slate-800/80">
          <Palette className="w-3.5 h-3.5 text-purple-400 shrink-0" />
          <span className="text-[11px] font-medium text-slate-300 truncate">UI/UX & Pitch</span>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-slate-950/60 px-2.5 py-2 border border-slate-800/80">
          <Cpu className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="text-[11px] font-medium text-slate-300 truncate">AI & Robotics</span>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-slate-950/60 px-2.5 py-2 border border-slate-800/80">
          <Users className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
          <span className="text-[11px] font-medium text-slate-300 truncate">Hackathons</span>
        </div>
      </div>
    </div>
  );
}
