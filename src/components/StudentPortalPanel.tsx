import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  FileWarning,
  GraduationCap,
  Lock,
  Phone,
  ShieldBan,
  UserCheck,
} from 'lucide-react';
import { STUDENT_RECORDS } from '../data/students';
import { SimulatedHttpEvent, StudentRecord } from '../types/lab';

interface StudentPortalPanelProps {
  urlInput: string;
  onUrlInputChange: (value: string) => void;
  onSendRequest: () => void;
  onQuickNavigateToOwn: () => void;
  sessionUserId: string;
  latestEvent: SimulatedHttpEvent;
  displayedRecord: StudentRecord | null;
}

export function StudentPortalPanel({
  urlInput,
  onUrlInputChange,
  onSendRequest,
  onQuickNavigateToOwn,
  sessionUserId,
  latestEvent,
  displayedRecord,
}: StudentPortalPanelProps) {
  const sessionStudent = STUDENT_RECORDS[sessionUserId];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSendRequest();
  };

  const isForbidden = latestEvent.statusCode === 403;
  const isNotFound = latestEvent.statusCode === 404 || latestEvent.statusCode === 400;
  const isIdorBreach = latestEvent.statusCode === 200 && latestEvent.isIdorExploit;

  return (
    <section
      aria-label="Simulated Student Portal Browser"
      className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A]"
    >
      {/* Browser Top Chrome & Editable URL Bar */}
      <div className="border-b border-slate-800 bg-[#131C31] px-4 py-3.5 sm:px-5">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            </div>
            <span className="text-xs font-medium text-slate-400">
              Simulated Browser · Academy Student Portal
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <UserCheck className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>
              Session: <span className="font-medium text-slate-200">{sessionStudent.fullName}</span>{' '}
              <span className="font-mono text-slate-400 tabular-nums">(ID {sessionUserId})</span>
            </span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <button
              type="button"
              onClick={onQuickNavigateToOwn}
              className="font-medium text-sky-400 transition-colors hover:text-sky-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded whitespace-nowrap"
            >
              My record (/{sessionUserId})
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex flex-1 items-center rounded-lg border border-slate-700/90 bg-[#0B1120] transition-colors focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-500/25">
            <span className="flex items-center pl-3 pr-2 text-slate-400" aria-hidden="true">
              <Lock className="h-3.5 w-3.5 text-emerald-400/80" />
            </span>
            <label htmlFor="simulated-url-input" className="sr-only">
              Simulated API URL
            </label>
            <input
              id="simulated-url-input"
              type="text"
              value={urlInput}
              onChange={(e) => onUrlInputChange(e.target.value)}
              spellCheck={false}
              autoComplete="off"
              placeholder="https://portal.academy.edu/api/records/101"
              className="h-10 w-full bg-transparent pr-3 font-mono text-xs text-slate-100 placeholder-slate-500 focus:outline-none sm:text-[13px]"
            />
          </div>

          <button
            type="submit"
            className="flex h-10 items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 text-xs font-semibold text-white transition-colors duration-150 hover:bg-sky-500 active:bg-sky-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <span>Send Request</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </form>

        <p className="mt-2 text-xs text-slate-400">
          Edit the trailing student ID in the address bar (for example, change{' '}
          <code className="font-mono text-slate-200">101</code> to{' '}
          <code className="font-mono text-slate-200">102</code> or{' '}
          <code className="font-mono text-slate-200">103</code>) and click{' '}
          <span className="font-medium text-slate-200">Send Request</span>.
        </p>
      </div>

      {/* Simulated Portal Viewport */}
      <div className="flex-1 p-5 sm:p-6">
        {/* Portal Brand Masthead */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-800/70 text-sky-400">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-100">Academy University</div>
              <div className="text-xs text-slate-400">
                Academic Records &amp; Advising Portal
              </div>
            </div>
          </div>

          <div className="text-right font-mono text-xs text-slate-400 tabular-nums">
            Endpoint: <span className="text-slate-200">{latestEvent.path}</span>
          </div>
        </div>

        {/* 403 Forbidden State (Secure Mode Blocked) */}
        {isForbidden && (
          <div
            role="alert"
            className="rounded-xl border border-red-500/40 bg-red-950/25 p-6 text-slate-100"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-red-500/40 bg-red-500/15 text-red-400">
                <ShieldBan className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-red-300 tabular-nums">
                  <span>HTTP 403</span>
                  <span aria-hidden="true">·</span>
                  <span>Authorization Check Failed</span>
                </div>
                <h2 className="text-lg font-semibold text-red-200">
                  403 Forbidden: Access Denied
                </h2>
                <p className="text-sm leading-relaxed text-slate-300">
                  You cannot view another student&apos;s record. You are currently signed in as{' '}
                  <span className="font-semibold text-slate-100">
                    {sessionStudent.fullName} (ID {sessionUserId})
                  </span>
                  , but the request targeted{' '}
                  <span className="font-mono text-red-200 tabular-nums">
                    Student {latestEvent.requestedId}
                  </span>
                  .
                </p>
                <div className="mt-4 border-t border-red-500/20 pt-3 text-xs text-slate-400">
                  The server compared <code className="font-mono text-slate-200">session.user_id</code>{' '}
                  (<span className="font-mono text-slate-200 tabular-nums">{sessionUserId}</span>) against{' '}
                  <code className="font-mono text-slate-200">requested_id</code>{' '}
                  (<span className="font-mono text-slate-200 tabular-nums">{latestEvent.requestedId}</span>)
                  and rejected the request before reading or returning private student data.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 404 / 400 Invalid URL or Unknown Record */}
        {isNotFound && (
          <div
            role="alert"
            className="rounded-xl border border-amber-500/35 bg-amber-950/20 p-6 text-slate-100"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/15 text-amber-400">
                <FileWarning className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <div className="font-mono text-xs text-amber-300 tabular-nums">
                  HTTP {latestEvent.statusCode} · {latestEvent.statusText}
                </div>
                <h2 className="text-lg font-semibold text-amber-200">
                  {latestEvent.statusCode === 400
                    ? 'Invalid API Endpoint Path'
                    : 'Student Record Not Found'}
                </h2>
                <p className="text-sm leading-relaxed text-slate-300">{latestEvent.reason}</p>
                <p className="text-xs text-slate-400">
                  Try querying <code className="font-mono text-slate-200">/api/records/101</code>,{' '}
                  <code className="font-mono text-slate-200">/api/records/102</code>, or{' '}
                  <code className="font-mono text-slate-200">/api/records/103</code>.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 200 OK State — Student Profile & Grades Card */}
        {latestEvent.statusCode === 200 && displayedRecord && (
          <div className="space-y-5">
            {/* IDOR Breach Warning Banner (Only when viewing someone else's data in Vulnerable Mode) */}
            {isIdorBreach && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
              >
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                  aria-hidden="true"
                />
                <div className="text-xs leading-relaxed sm:text-sm">
                  <span className="font-semibold text-red-200">
                    IDOR Vulnerability Exploited:
                  </span>{' '}
                  <span className="text-red-100/90">
                    You are logged in as{' '}
                    <strong className="font-semibold text-white">
                      {sessionStudent.fullName} (ID {sessionUserId})
                    </strong>
                    , yet the unpatched server returned{' '}
                    <strong className="font-semibold text-white">
                      {displayedRecord.fullName}&apos;s (ID {displayedRecord.id})
                    </strong>{' '}
                    private academic record without checking ownership.
                  </span>
                </div>
              </div>
            )}

            {/* Main Student Profile & Grades Card */}
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0B1120]">
              {/* Profile Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 px-5 py-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="font-mono tabular-nums">Record #{displayedRecord.id}</span>
                    <span aria-hidden="true">·</span>
                    <span>{displayedRecord.department}</span>
                    <span aria-hidden="true">·</span>
                    <span>{displayedRecord.level}</span>
                  </div>
                  <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-50">
                    {displayedRecord.fullName}
                  </h2>
                  <div className="mt-0.5 font-mono text-xs text-slate-400">
                    {displayedRecord.email}
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <div className="text-xs font-medium text-slate-400">Cumulative GPA</div>
                  <div className="mt-0.5 font-mono text-2xl font-semibold text-sky-400 tabular-nums">
                    {displayedRecord.gpa}
                    <span className="text-sm font-normal text-slate-500"> / 4.00</span>
                  </div>
                </div>
              </div>

              {/* Key Personal & Academic Fields */}
              <dl className="grid grid-cols-1 divide-y divide-slate-800/80 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="px-5 py-3.5">
                  <dt className="text-xs font-medium text-slate-400">Matric Number</dt>
                  <dd className="mt-1 font-mono text-sm font-medium text-slate-100 tabular-nums">
                    {displayedRecord.matricNumber}
                  </dd>
                </div>

                <div className="px-5 py-3.5">
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                    <Phone className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>Phone Number</span>
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-medium text-slate-100 tabular-nums">
                    {displayedRecord.phoneNumber}
                  </dd>
                </div>

                <div className="px-5 py-3.5">
                  <dt className="text-xs font-medium text-slate-400">Record Owner Status</dt>
                  <dd
                    className={`mt-1 text-sm font-medium ${
                      isIdorBreach ? 'text-red-300' : 'text-emerald-300'
                    }`}
                  >
                    {isIdorBreach ? 'Unauthorized Access' : 'Verified Owner'}
                  </dd>
                </div>
              </dl>

              {/* Private Advisor Notes */}
              <div className="border-t border-slate-800 px-5 py-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                    <Lock className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                    <span>Private Advisor Notes</span>
                  </h3>
                  <span className="font-mono text-[11px] text-amber-300/90">
                    Confidential Student Data
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {displayedRecord.privateAdvisorNotes}
                </p>
              </div>

              {/* Semester Course Grades */}
              <div className="border-t border-slate-800 px-5 py-4">
                <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-300">
                  <BookOpen className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  <span>Current Semester Grades</span>
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400">
                        <th className="pb-2 pr-4 font-medium">Course</th>
                        <th className="pb-2 pr-4 font-medium">Title</th>
                        <th className="pb-2 pr-4 text-right font-medium">Units</th>
                        <th className="pb-2 pr-4 text-right font-medium">Score</th>
                        <th className="pb-2 text-right font-medium">Grade</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {displayedRecord.courses.map((course) => (
                        <tr key={course.code} className="text-slate-200">
                          <td className="py-2 pr-4 font-mono text-slate-300 whitespace-nowrap">
                            {course.code}
                          </td>
                          <td className="py-2 pr-4 text-slate-200">{course.title}</td>
                          <td className="py-2 pr-4 text-right font-mono text-slate-400 tabular-nums">
                            {course.units}
                          </td>
                          <td className="py-2 pr-4 text-right font-mono text-slate-300 tabular-nums">
                            {course.score}%
                          </td>
                          <td className="py-2 text-right font-mono font-semibold text-sky-300 tabular-nums">
                            {course.grade}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
