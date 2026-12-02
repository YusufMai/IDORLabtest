import { Check, ChevronDown, ChevronUp, ClipboardList, ShieldCheck } from 'lucide-react';
import { WalkthroughState } from '../types/lab';

interface WalkthroughBannerProps {
  walkthrough: WalkthroughState;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onToggleStep: (stepKey: keyof WalkthroughState) => void;
}

interface WalkthroughItem {
  key: keyof WalkthroughState;
  stepNumber: number;
  title: string;
  hint: string;
}

const STEPS: WalkthroughItem[] = [
  {
    key: 'step1ViewedOwnProfile',
    stepNumber: 1,
    title: 'Step 1: View your own profile (101) in Vulnerable Mode.',
    hint: 'Start logged in as Student 101 (Amina Bello) and inspect /api/records/101.',
  },
  {
    key: 'step2ExploitedIdor',
    stepNumber: 2,
    title: 'Step 2: Change the URL ID to 102 and click Send Request to exploit the IDOR flaw.',
    hint: 'Notice the server returns David Okafor’s private GPA, phone, and advisor notes with 200 OK.',
  },
  {
    key: 'step3BlockedInSecureMode',
    stepNumber: 3,
    title: 'Step 3: Switch the top toggle to Secure Mode and try requesting 102 again.',
    hint: 'The patched server rejects the cross-account lookup with 403 Forbidden: Access Denied.',
  },
  {
    key: 'step4InspectedCode',
    stepNumber: 4,
    title: 'Step 4: Inspect the Backend Code Viewer to see the exact if statement that stopped the attack.',
    hint: 'Compare the unpatched lookup against the green-highlighted if (session.user_id !== requested_id) guard.',
  },
];

export function WalkthroughBanner({
  walkthrough,
  isExpanded,
  onToggleExpand,
  onToggleStep,
}: WalkthroughBannerProps) {
  const completedCount = Object.values(walkthrough).filter(Boolean).length;
  const allCompleted = completedCount === STEPS.length;

  return (
    <section
      aria-label="Interactive Lab Walkthrough"
      className="overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A]"
    >
      {/* Collapsible Header */}
      <button
        type="button"
        onClick={onToggleExpand}
        aria-expanded={isExpanded}
        className="flex w-full items-center justify-between gap-4 bg-[#131C31] px-5 py-3.5 text-left transition-colors hover:bg-slate-800/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-400"
      >
        <div className="flex flex-wrap items-center gap-3">
          <ClipboardList className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
          <span className="text-sm font-semibold text-slate-100">
            Lab Walkthrough Checklist
          </span>
          <span className="text-xs text-slate-400" aria-hidden="true">
            ·
          </span>
          <span
            className={`font-mono text-xs font-medium tabular-nums ${
              allCompleted ? 'text-emerald-300' : 'text-slate-300'
            }`}
          >
            {completedCount} of {STEPS.length} completed
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-slate-400 shrink-0">
          <span className="hidden sm:inline">{isExpanded ? 'Collapse' : 'Expand'}</span>
          {isExpanded ? (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          )}
        </div>
      </button>

      {/* Checklist Body */}
      {isExpanded && (
        <div className="border-t border-slate-800 p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {STEPS.map((step) => {
              const checked = walkthrough[step.key];
              return (
                <button
                  key={step.key}
                  type="button"
                  onClick={() => onToggleStep(step.key)}
                  aria-pressed={checked}
                  className={`flex items-start gap-3 rounded-lg border p-3.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    checked
                      ? 'border-emerald-500/35 bg-emerald-500/10'
                      : 'border-slate-800 bg-[#0B1120] hover:border-slate-700'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                      checked
                        ? 'border-emerald-500 bg-emerald-500 text-slate-950'
                        : 'border-slate-600 bg-slate-900 text-transparent'
                    }`}
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div
                      className={`text-xs font-semibold leading-snug sm:text-[13px] ${
                        checked ? 'text-emerald-200' : 'text-slate-100'
                      }`}
                    >
                      {step.title}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{step.hint}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {allCompleted && (
            <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong className="font-semibold text-emerald-100">Lab Complete:</strong> You
                observed how trusting a direct object reference (<code className="font-mono">params.id</code>)
                without verifying <code className="font-mono">session.user_id</code> exposes private
                records, and how an explicit server-side ownership check prevents IDOR attacks.
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
