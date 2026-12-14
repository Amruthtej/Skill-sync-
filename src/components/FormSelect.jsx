import React from 'react';
import { ChevronDown } from 'lucide-react';

export default function FormSelect({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  options,
  placeholder = 'Select an option',
  icon: Icon,
  error,
  required = false,
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-xs font-semibold tracking-wide text-slate-200"
      >
        {label}
        {required && <span className="ml-1 text-blue-400">*</span>}
      </label>

      <div className="relative group">
        {Icon && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 group-focus-within:text-blue-400 transition-colors">
            <Icon className="h-4 w-4" />
          </div>
        )}

        <select
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`w-full appearance-none rounded-xl border bg-slate-950/75 py-2.5 pr-9 text-sm transition-all duration-200 focus:outline-none focus:ring-2 ${
            Icon ? 'pl-10' : 'pl-3.5'
          } ${value ? 'text-slate-100' : 'text-slate-500'} ${
            error
              ? 'border-rose-500/70 focus:border-rose-400 focus:ring-rose-500/25'
              : 'border-slate-700/70 hover:border-slate-600 focus:border-blue-500 focus:ring-blue-500/25'
          }`}
        >
          <option value="" className="bg-slate-900 text-slate-400">
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt} value={opt} className="bg-slate-900 text-slate-100">
              {opt}
            </option>
          ))}
        </select>

        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400">
          <ChevronDown className="h-4 w-4" />
        </div>
      </div>

      {error && (
        <p id={`${id}-error`} className="text-xs font-medium text-rose-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
