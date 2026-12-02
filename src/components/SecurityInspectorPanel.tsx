import React from 'react';
import {
  Activity,
  CheckCircle2,
  Code2,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { SecurityMode, SimulatedHttpEvent } from '../types/lab';

interface SecurityInspectorPanelProps {
  mode: SecurityMode;
  latestEvent: SimulatedHttpEvent;
  requestHistory: SimulatedHttpEvent[];
  onInspectCode: () => void;
  codeInspected: boolean;
}

interface CodeLine {
  lineNumber: number;
  highlight?: 'vulnerable' | 'secure';
  tokens: Array<{
    text: string;
    type: 'keyword' | 'string' | 'comment' | 'ident' | 'func' | 'operator' | 'number' | 'plain';
  }>;
}

const VULNERABLE_CODE_LINES: CodeLine[] = [
  {
    lineNumber: 1,
    tokens: [
      { text: 'app.', type: 'plain' },
      { text: 'get', type: 'func' },
      { text: '(', type: 'plain' },
      { text: "'/api/records/:id'", type: 'string' },
      { text: ', (', type: 'plain' },
      { text: 'req', type: 'ident' },
      { text: ', ', type: 'plain' },
      { text: 'res', type: 'ident' },
      { text: ') ', type: 'plain' },
      { text: '=>', type: 'operator' },
      { text: ' {', type: 'plain' },
    ],
  },
  {
    lineNumber: 2,
    tokens: [
      { text: '  ', type: 'plain' },
      { text: 'const', type: 'keyword' },
      { text: ' requested_id ', type: 'ident' },
      { text: '=', type: 'operator' },
      { text: ' req.params.id;', type: 'plain' },
    ],
  },
  {
    lineNumber: 3,
    tokens: [
      { text: '  ', type: 'plain' },
      { text: 'const', type: 'keyword' },
      { text: ' session ', type: 'ident' },
      { text: '=', type: 'operator' },
      { text: ' req.session;', type: 'plain' },
    ],
  },
  {
    lineNumber: 4,
    highlight: 'vulnerable',
    tokens: [
      { text: '  // Missing ownership check: trusts user-supplied ID directly', type: 'comment' },
    ],
  },
  {
    lineNumber: 5,
    highlight: 'vulnerable',
    tokens: [
      { text: '  ', type: 'plain' },
      { text: 'const', type: 'keyword' },
      { text: ' record ', type: 'ident' },
      { text: '=', type: 'operator' },
      { text: ' db.', type: 'plain' },
      { text: 'findStudentById', type: 'func' },
      { text: '(requested_id);', type: 'plain' },
    ],
  },
  {
    lineNumber: 6,
    tokens: [
      { text: '  ', type: 'plain' },
      { text: 'if', type: 'keyword' },
      { text: ' (!record) ', type: 'plain' },
      { text: 'return', type: 'keyword' },
      { text: ' res.', type: 'plain' },
      { text: 'status', type: 'func' },
      { text: '(', type: 'plain' },
      { text: '404', type: 'number' },
      { text: ').', type: 'plain' },
      { text: 'json', type: 'func' },
      { text: '({ error: ', type: 'plain' },
      { text: "'Not found'", type: 'string' },
      { text: ' });', type: 'plain' },
    ],
  },
  {
    lineNumber: 7,
    tokens: [
      { text: '  ', type: 'plain' },
      { text: 'return', type: 'keyword' },
      { text: ' res.', type: 'plain' },
      { text: 'status', type: 'func' },
      { text: '(', type: 'plain' },
      { text: '200', type: 'number' },
      { text: ').', type: 'plain' },
      { text: 'json', type: 'func' },
      { text: '(record);', type: 'plain' },
    ],
  },
  {
    lineNumber: 8,
    tokens: [{ text: '});', type: 'plain' }],
  },
];

const SECURE_CODE_LINES: CodeLine[] = [
  {
    lineNumber: 1,
    tokens: [
      { text: 'app.', type: 'plain' },
      { text: 'get', type: 'func' },
      { text: '(', type: 'plain' },
      { text: "'/api/records/:id'", type: 'string' },
      { text: ', (', type: 'plain' },
      { text: 'req', type: 'ident' },
      { text: ', ', type: 'plain' },
      { text: 'res', type: 'ident' },
      { text: ') ', type: 'plain' },
      { text: '=>', type: 'operator' },
      { text: ' {', type: 'plain' },
    ],
  },
  {
    lineNumber: 2,
    tokens: [
      { text: '  ', type: 'plain' },
      { text: 'const', type: 'keyword' },
      { text: ' requested_id ', type: 'ident' },
      { text: '=', type: 'operator' },
      { text: ' req.params.id;', type: 'plain' },
    ],
  },
  {
    lineNumber: 3,
    tokens: [
      { text: '  ', type: 'plain' },
      { text: 'const', type: 'keyword' },
      { text: ' session ', type: 'ident' },
      { text: '=', type: 'operator' },
      { text: ' req.session;', type: 'plain' },
    ],
  },
  {
    lineNumber: 4,
    highlight: 'secure',
    tokens: [
      { text: '  // Server-side authorization check: enforce record ownership', type: 'comment' },
    ],
  },
  {
    lineNumber: 5,
    highlight: 'secure',
    tokens: [
      { text: '  ', type: 'plain' },
      { text: 'if', type: 'keyword' },
      { text: ' (session.user_id ', type: 'plain' },
      { text: '!==', type: 'operator' },
      { text: ' requested_id) {', type: 'plain' },
    ],
  },
  {
    lineNumber: 6,
    highlight: 'secure',
    tokens: [
      { text: '    ', type: 'plain' },
      { text: 'return', type: 'keyword' },
      { text: ' res.', type: 'plain' },
      { text: 'status', type: 'func' },
      { text: '(', type: 'plain' },
      { text: '403', type: 'number' },
      { text: ').', type: 'plain' },
      { text: 'json', type: 'func' },
      { text: '({ error: ', type: 'plain' },
      { text: "'403 Forbidden: Access Denied'", type: 'string' },
      { text: ' });', type: 'plain' },
    ],
  },
  {
    lineNumber: 7,
    highlight: 'secure',
    tokens: [{ text: '  }', type: 'plain' }],
  },
  {
    lineNumber: 8,
    tokens: [
      { text: '  ', type: 'plain' },
      { text: 'const', type: 'keyword' },
      { text: ' record ', type: 'ident' },
      { text: '=', type: 'operator' },
      { text: ' db.', type: 'plain' },
      { text: 'findStudentById', type: 'func' },
      { text: '(requested_id);', type: 'plain' },
    ],
  },
  {
    lineNumber: 9,
    tokens: [
      { text: '  ', type: 'plain' },
      { text: 'if', type: 'keyword' },
      { text: ' (!record) ', type: 'plain' },
      { text: 'return', type: 'keyword' },
      { text: ' res.', type: 'plain' },
      { text: 'status', type: 'func' },
      { text: '(', type: 'plain' },
      { text: '404', type: 'number' },
      { text: ').', type: 'plain' },
      { text: 'json', type: 'func' },
      { text: '({ error: ', type: 'plain' },
      { text: "'Not found'", type: 'string' },
      { text: ' });', type: 'plain' },
    ],
  },
  {
    lineNumber: 10,
    tokens: [
      { text: '  ', type: 'plain' },
      { text: 'return', type: 'keyword' },
      { text: ' res.', type: 'plain' },
      { text: 'status', type: 'func' },
      { text: '(', type: 'plain' },
      { text: '200', type: 'number' },
      { text: ').', type: 'plain' },
      { text: 'json', type: 'func' },
      { text: '(record);', type: 'plain' },
    ],
  },
  {
    lineNumber: 11,
    tokens: [{ text: '});', type: 'plain' }],
  },
];

function getTokenClass(type: CodeLine['tokens'][number]['type']): string {
  switch (type) {
    case 'keyword':
      return 'text-violet-300 font-medium';
    case 'string':
      return 'text-amber-300';
    case 'comment':
      return 'text-slate-400 italic';
    case 'ident':
      return 'text-sky-300';
    case 'func':
      return 'text-cyan-300';
    case 'operator':
      return 'text-rose-300';
    case 'number':
      return 'text-emerald-300';
    default:
      return 'text-slate-200';
  }
}

export function SecurityInspectorPanel({
  mode,
  latestEvent,
  requestHistory,
  onInspectCode,
  codeInspected,
}: SecurityInspectorPanelProps) {
  const codeLines = mode === 'vulnerable' ? VULNERABLE_CODE_LINES : SECURE_CODE_LINES;
  const idsMatch = latestEvent.requestedId !== null && latestEvent.sessionUserId === latestEvent.requestedId;

  const getStatusStyle = (statusCode: SimulatedHttpEvent['statusCode']) => {
    if (statusCode === 200) {
      return 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300';
    }
    if (statusCode === 403) {
      return 'border-red-500/40 bg-red-500/15 text-red-300';
    }
    return 'border-amber-500/40 bg-amber-500/15 text-amber-300';
  };

  return (
    <aside
      aria-label="Security Inspector and Backend Code View"
      className="flex flex-col gap-5"
    >
      {/* Live HTTP Request/Response Log */}
      <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A]">
        <div className="flex items-center justify-between border-b border-slate-800 bg-[#131C31] px-4 py-3">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-slate-100">
              Live HTTP Request &amp; Response Log
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-400 tabular-nums">
            {latestEvent.timestamp}
          </span>
        </div>

        <div className="space-y-4 p-4">
          {/* Request Line & Status Code */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#0B1120] px-3.5 py-2.5">
            <div className="flex min-w-0 items-center gap-2 font-mono text-xs">
              <span className="rounded bg-sky-500/15 px-1.5 py-0.5 font-semibold text-sky-300">
                {latestEvent.method}
              </span>
              <span className="truncate text-slate-200">{latestEvent.path}</span>
            </div>
            <span
              className={`rounded border px-2 py-0.5 font-mono text-xs font-semibold tabular-nums whitespace-nowrap ${getStatusStyle(
                latestEvent.statusCode
              )}`}
            >
              {latestEvent.statusCode} {latestEvent.statusText}
            </span>
          </div>

          {/* Key Server Inspection Parameters */}
          <dl className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-slate-800 bg-[#0B1120] px-3.5 py-2.5">
              <dt className="font-mono text-[11px] text-slate-400">session.user_id</dt>
              <dd className="mt-1 font-mono text-sm font-semibold text-sky-300 tabular-nums">
                &quot;{latestEvent.sessionUserId}&quot;
              </dd>
              <dd className="mt-0.5 text-[11px] text-slate-400 truncate">
                {latestEvent.sessionUserName}
              </dd>
            </div>

            <div className="rounded-lg border border-slate-800 bg-[#0B1120] px-3.5 py-2.5">
              <dt className="font-mono text-[11px] text-slate-400">params.id</dt>
              <dd
                className={`mt-1 font-mono text-sm font-semibold tabular-nums ${
                  idsMatch ? 'text-emerald-300' : 'text-amber-300'
                }`}
              >
                {latestEvent.requestedId !== null ? `"${latestEvent.requestedId}"` : 'null'}
              </dd>
              <dd className="mt-0.5 text-[11px] text-slate-400">
                {idsMatch ? 'Matches session owner' : 'Different resource ID'}
              </dd>
            </div>
          </dl>

          {/* Authorization Evaluation Summary */}
          <div className="rounded-lg border border-slate-800 bg-[#0B1120] px-3.5 py-2.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-medium text-slate-400">Authorization Rule</span>
              <span
                className={`font-mono font-medium ${
                  mode === 'secure' ? 'text-emerald-300' : 'text-red-300'
                }`}
              >
                {mode === 'secure' ? 'Enforced (Patched)' : 'Bypassed (Unpatched)'}
              </span>
            </div>
            <p className="mt-1.5 leading-relaxed text-slate-300">{latestEvent.reason}</p>
          </div>

          {/* Recent HTTP Trace History */}
          <div>
            <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5 font-medium">
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Recent Request Trace</span>
              </span>
              <span className="font-mono text-[11px] tabular-nums">
                {requestHistory.length} logged
              </span>
            </div>

            <div className="max-h-36 overflow-y-auto rounded-lg border border-slate-800 bg-[#0B1120] divide-y divide-slate-800/70">
              {requestHistory.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between gap-2 px-3 py-2 font-mono text-[11px]"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="text-slate-500 tabular-nums shrink-0">
                      {entry.timestamp}
                    </span>
                    <span className="text-sky-300 shrink-0">{entry.method}</span>
                    <span className="truncate text-slate-200">{entry.path}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-slate-400 tabular-nums">
                      user:{entry.sessionUserId}
                    </span>
                    <span
                      className={`font-semibold tabular-nums ${
                        entry.statusCode === 200
                          ? entry.isIdorExploit
                            ? 'text-amber-300'
                            : 'text-emerald-300'
                          : entry.statusCode === 403
                          ? 'text-red-300'
                          : 'text-amber-300'
                      }`}
                    >
                      {entry.statusCode}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Backend Code Viewer */}
      <div
        onClick={() => {
          if (mode === 'secure' && !codeInspected) {
            onInspectCode();
          }
        }}
        className={`overflow-hidden rounded-xl border bg-[#0F172A] transition-colors ${
          mode === 'secure' ? 'border-emerald-500/35' : 'border-red-500/35'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-[#131C31] px-4 py-3">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-slate-100">
              Backend Code Viewer
            </h2>
            <span className="font-mono text-xs text-slate-400">· server.ts</span>
          </div>

          <div className="flex items-center gap-2">
            {mode === 'vulnerable' ? (
              <span className="flex items-center gap-1.5 text-xs font-medium text-red-300">
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Unpatched Handler</span>
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Patched Handler</span>
              </span>
            )}
          </div>
        </div>

        {/* Code Surface */}
        <div className="overflow-x-auto bg-[#0B1120] py-3 font-mono text-xs leading-6">
          {codeLines.map((line) => {
            const rowBg =
              line.highlight === 'vulnerable'
                ? 'bg-red-500/12'
                : line.highlight === 'secure'
                ? 'bg-emerald-500/15'
                : '';
            const numColor =
              line.highlight === 'vulnerable'
                ? 'text-red-400'
                : line.highlight === 'secure'
                ? 'text-emerald-400 font-semibold'
                : 'text-slate-600';

            return (
              <div
                key={`${mode}-${line.lineNumber}`}
                className={`flex items-start px-3 ${rowBg}`}
              >
                <span
                  className={`mr-4 w-6 select-none text-right tabular-nums shrink-0 ${numColor}`}
                >
                  {line.lineNumber}
                </span>
                <pre className="whitespace-pre">
                  {line.tokens.map((token, idx) => (
                    <span key={idx} className={getTokenClass(token.type)}>
                      {token.text}
                    </span>
                  ))}
                </pre>
              </div>
            );
          })}
        </div>

        {/* Code Explanation & Inspection Trigger */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-[#131C31]/70 px-4 py-3 text-xs">
          <p className="max-w-md leading-relaxed text-slate-300">
            {mode === 'vulnerable' ? (
              <>
                <span className="font-semibold text-red-300">Flaw (Lines 4–5):</span> The endpoint
                fetches the student record using <code className="font-mono text-slate-100">req.params.id</code>{' '}
                without verifying whether it belongs to <code className="font-mono text-slate-100">session.user_id</code>.
              </>
            ) : (
              <>
                <span className="font-semibold text-emerald-300">Fix (Lines 4–7):</span> Adding{' '}
                <code className="font-mono text-emerald-200">
                  if (session.user_id !== requested_id)
                </code>{' '}
                blocks unauthorized cross-student lookups with <code className="font-mono text-slate-100">403 Forbidden</code>.
              </>
            )}
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspectCode();
            }}
            className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
              codeInspected
                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                : 'border-slate-700 bg-slate-800 text-slate-200 hover:border-slate-600 hover:bg-slate-700'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{codeInspected ? 'Code Inspected' : 'Mark Code Inspected'}</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
