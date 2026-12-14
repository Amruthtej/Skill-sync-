import React from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  GraduationCap,
  LogOut,
  Mail,
  Phone,
  Sparkles,
} from 'lucide-react';
import AlertBanner from './AlertBanner';
import { AVAILABILITY_OPTIONS } from '../data/skillOptions';

export default function AuthSuccessCard({ student, bannerMessage, onLogout }) {
  const availabilityLabels = (student.availability || []).map((id) => {
    const found = AVAILABILITY_OPTIONS.find((opt) => opt.id === id);
    return found ? found.label : id;
  });

  return (
    <div className="space-y-5 animate-fade-in-up">
      <AlertBanner
        variant="success"
        title="Authenticated Student Session"
        message={bannerMessage}
      />

      <div className="rounded-2xl border border-slate-700/70 bg-slate-950/75 p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 font-display text-lg font-bold text-white shadow-glow-blue">
              {student.fullName
                .split(' ')
                .slice(0, 2)
                .map((part) => part[0]?.toUpperCase())
                .join('')}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-display text-lg font-bold text-white">
                  {student.fullName}
                </h3>
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              </div>
              <p className="text-xs text-slate-400">
                {student.department} · {student.academicYear}
              </p>
            </div>
          </div>
          <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
            Profile Saved
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-300 border-t border-b border-slate-800/80 py-3">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-blue-400 shrink-0" />
            <span className="truncate">
              {student.collegeName} ({student.institutionType})
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-purple-400 shrink-0" />
            <span className="truncate">{student.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-cyan-400 shrink-0" />
            <span className="truncate">{student.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <CalendarCheck className="h-4 w-4 text-indigo-400 shrink-0" />
            <span className="truncate">{availabilityLabels.join(', ') || 'Flexible'}</span>
          </div>
        </div>

        {student.technicalSkills?.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Technical Skills
            </p>
            <div className="flex flex-wrap gap-1.5">
              {student.technicalSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-blue-400/40 bg-blue-500/15 px-2.5 py-0.5 text-[11px] font-medium text-blue-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {student.nonTechnicalSkills?.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Non-Technical Skills
            </p>
            <div className="flex flex-wrap gap-1.5">
              {student.nonTechnicalSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-purple-400/40 bg-purple-500/15 px-2.5 py-0.5 text-[11px] font-medium text-purple-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {student.interests?.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Areas of Interest
            </p>
            <div className="flex flex-wrap gap-1.5">
              {student.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-0.5 text-[11px] font-medium text-cyan-200"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-3 flex items-start gap-2.5">
        <Sparkles className="h-4 w-4 text-indigo-300 mt-0.5 shrink-0" />
        <p className="text-xs text-indigo-200/90 leading-relaxed">
          Your student profile is ready for upcoming SkillSync modules: teammate discovery,
          skill-complement matching, and hackathon squad invites.
        </p>
      </div>

      <button
        type="button"
        onClick={onLogout}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-slate-500 hover:text-white transition-colors"
      >
        <LogOut className="h-4 w-4" />
        Sign Out &amp; Return to Login
      </button>
    </div>
  );
}
