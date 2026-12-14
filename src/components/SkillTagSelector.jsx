import React, { useState } from 'react';
import { Check, Plus } from 'lucide-react';

const ACCENT_STYLES = {
  blue: {
    selected:
      'border-blue-400/70 bg-gradient-to-r from-blue-500/25 to-cyan-500/20 text-blue-100 shadow-[0_0_16px_-4px_rgba(59,130,246,0.55)]',
    badge: 'bg-blue-500/20 text-blue-200 border-blue-400/30',
  },
  purple: {
    selected:
      'border-purple-400/70 bg-gradient-to-r from-purple-500/25 to-fuchsia-500/20 text-purple-100 shadow-[0_0_16px_-4px_rgba(168,85,247,0.55)]',
    badge: 'bg-purple-500/20 text-purple-200 border-purple-400/30',
  },
  cyan: {
    selected:
      'border-cyan-400/70 bg-gradient-to-r from-cyan-500/25 to-blue-500/20 text-cyan-100 shadow-[0_0_16px_-4px_rgba(6,182,212,0.55)]',
    badge: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/30',
  },
};

export default function SkillTagSelector({
  label,
  description,
  options,
  selected,
  onChange,
  accent = 'blue',
  allowCustom = true,
  customPlaceholder = 'Add custom tag...',
  error,
}) {
  const [customValue, setCustomValue] = useState('');
  const theme = ACCENT_STYLES[accent] || ACCENT_STYLES.blue;

  const mergedOptions = Array.from(new Set([...options, ...selected]));

  const toggleTag = (tag) => {
    if (selected.includes(tag)) {
      onChange(selected.filter((item) => item !== tag));
    } else {
      onChange([...selected, tag]);
    }
  };

  const handleAddCustom = () => {
    const trimmed = customValue.trim();
    if (!trimmed) return;
    const existing = mergedOptions.find(
      (item) => item.toLowerCase() === trimmed.toLowerCase()
    );
    if (existing) {
      if (!selected.includes(existing)) {
        onChange([...selected, existing]);
      }
    } else {
      onChange([...selected, trimmed]);
    }
    setCustomValue('');
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleAddCustom();
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h4 className="text-xs font-semibold tracking-wide text-slate-200">{label}</h4>
          {description && <p className="text-[11px] text-slate-400">{description}</p>}
        </div>
        <span
          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${theme.badge}`}
        >
          {selected.length} selected
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {mergedOptions.map((item) => {
          const isSelected = selected.includes(item);
          return (
            <button
              key={item}
              type="button"
              onClick={() => toggleTag(item)}
              aria-pressed={isSelected}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200 active:scale-95 ${
                isSelected
                  ? theme.selected
                  : 'border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-500 hover:text-white'
              }`}
            >
              {isSelected && <Check className="h-3 w-3 shrink-0" />}
              <span>{item}</span>
            </button>
          );
        })}
      </div>

      {allowCustom && (
        <div className="flex items-center gap-2 pt-1">
          <input
            type="text"
            value={customValue}
            onChange={(e) => setCustomValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={customPlaceholder}
            aria-label={`Add custom ${label}`}
            className="flex-1 rounded-xl border border-slate-700/70 bg-slate-950/65 px-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
          <button
            type="button"
            onClick={handleAddCustom}
            disabled={!customValue.trim()}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-blue-400/50 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            Add
          </button>
        </div>
      )}

      {error && (
        <p className="text-xs font-medium text-rose-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
