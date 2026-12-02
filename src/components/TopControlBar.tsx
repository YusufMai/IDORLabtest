import { RotateCcw, ShieldAlert, ShieldCheck, User } from 'lucide-react';
import { STUDENT_LIST } from '../data/students';
import { SecurityMode } from '../types/lab';

interface TopControlBarProps {
  mode: SecurityMode;
  onModeChange: (mode: SecurityMode) => void;
  sessionUserId: string;
  onSessionUserChange: (userId: string) => void;
  onResetLab: () => void;
}

export function TopControlBar({
  mode,
  onModeChange,
  sessionUserId,
  onSessionUserChange,
  onResetLab,
}: TopControlBarProps) {
  return (
    <header className="border-b border-slate-800 bg-[#0F172A]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        {/* Brand Title */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors duration-150 ${
              mode === 'vulnerable'
                ? 'border-red-500/40 bg-red-500/10 text-red-400'
                : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
            }`}
          >
            {mode === 'vulnerable' ? (
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
            ) : (
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            )}
          </div>
          <h1 className="text-base font-semibold tracking-tight text-slate-50 sm:text-lg whitespace-nowrap">
            IDOR Lab: Student Portal
          </h1>
        </div>

        {/* Mode Toggle Switch */}
        <div
          role="group"
          aria-label="Backend security mode"
          className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0B1120] p-1"
        >
          <button
            type="button"
            onClick={() => onModeChange('vulnerable')}
            aria-pressed={mode === 'vulnerable'}
            className={`flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 ${
              mode === 'vulnerable'
                ? 'border border-red-500/50 bg-red-500/20 text-red-200 shadow-sm'
                : 'border border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Vulnerable Mode (Unpatched)</span>
          </button>

          <button
            type="button"
            onClick={() => onModeChange('secure')}
            aria-pressed={mode === 'secure'}
            className={`flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
              mode === 'secure'
                ? 'border border-emerald-500/50 bg-emerald-500/20 text-emerald-200 shadow-sm'
                : 'border border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Secure Mode (Patched)</span>
          </button>
        </div>

        {/* User Switcher & Reset Lab */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <label
              htmlFor="session-user-select"
              className="hidden items-center gap-1.5 text-xs font-medium text-slate-400 xl:flex whitespace-nowrap"
            >
              <User className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <span>Logged in as</span>
            </label>
            <select
              id="session-user-select"
              value={sessionUserId}
              onChange={(e) => onSessionUserChange(e.target.value)}
              aria-label="Logged in student account"
              className="h-9 rounded-lg border border-slate-700/80 bg-[#0B1120] px-3 text-xs font-medium text-slate-100 transition-colors hover:border-slate-600 focus-visible:border-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/30"
            >
              {STUDENT_LIST.map((student) => (
                <option key={student.id} value={student.id}>
                  Student {student.id}: {student.fullName}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onResetLab}
            className="flex h-9 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/70 px-3.5 text-xs font-medium text-slate-200 transition-colors duration-150 hover:border-slate-600 hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Lab</span>
          </button>
        </div>
      </div>
    </header>
  );
}
