import { useState } from 'react';
import { SecurityInspectorPanel } from './components/SecurityInspectorPanel';
import { StudentPortalPanel } from './components/StudentPortalPanel';
import { TopControlBar } from './components/TopControlBar';
import { WalkthroughBanner } from './components/WalkthroughBanner';
import {
  BASE_API_ORIGIN,
  buildRecordUrl,
  DEFAULT_RECORD_ID,
  STUDENT_RECORDS,
} from './data/students';
import {
  SecurityMode,
  SimulatedHttpEvent,
  StudentRecord,
  WalkthroughState,
} from './types/lab';

function formatTimestamp(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function parseRecordRequest(rawInput: string): {
  normalizedUrl: string;
  path: string;
  requestedId: string | null;
  isValidRoute: boolean;
} {
  const trimmed = rawInput.trim();

  // Convenience: if user enters just digits (e.g., "102"), resolve to full record URL
  if (/^\d+$/.test(trimmed)) {
    const url = buildRecordUrl(trimmed);
    return {
      normalizedUrl: url,
      path: `/api/records/${trimmed}`,
      requestedId: trimmed,
      isValidRoute: true,
    };
  }

  const fullMatch = trimmed.match(
    /^https?:\/\/portal\.academy\.edu(\/api\/records\/([^/?#]+))\/?$/i
  );
  if (fullMatch) {
    return {
      normalizedUrl: `${BASE_API_ORIGIN}${fullMatch[1]}`,
      path: fullMatch[1],
      requestedId: fullMatch[2],
      isValidRoute: true,
    };
  }

  const pathMatch = trimmed.match(/^(\/?api\/records\/([^/?#]+))\/?$/i);
  if (pathMatch) {
    const cleanPath = pathMatch[1].startsWith('/') ? pathMatch[1] : `/${pathMatch[1]}`;
    return {
      normalizedUrl: `${BASE_API_ORIGIN}${cleanPath}`,
      path: cleanPath,
      requestedId: pathMatch[2],
      isValidRoute: true,
    };
  }

  return {
    normalizedUrl: trimmed || buildRecordUrl(DEFAULT_RECORD_ID),
    path: trimmed.replace(/^https?:\/\/[^/]+/i, '') || '/',
    requestedId: null,
    isValidRoute: false,
  };
}

function evaluateSimulatedRequest(params: {
  rawUrl: string;
  mode: SecurityMode;
  sessionUserId: string;
}): {
  event: SimulatedHttpEvent;
  record: StudentRecord | null;
  normalizedUrl: string;
} {
  const { rawUrl, mode, sessionUserId } = params;
  const parsed = parseRecordRequest(rawUrl);
  const sessionUser = STUDENT_RECORDS[sessionUserId];
  const timestamp = formatTimestamp(new Date());
  const eventId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  if (!parsed.isValidRoute || parsed.requestedId === null) {
    return {
      normalizedUrl: parsed.normalizedUrl,
      record: null,
      event: {
        id: eventId,
        timestamp,
        method: 'GET',
        url: parsed.normalizedUrl,
        path: parsed.path,
        sessionUserId,
        sessionUserName: sessionUser.fullName,
        requestedId: null,
        statusCode: 400,
        statusText: 'Bad Request',
        mode,
        isIdorExploit: false,
        reason: 'Route did not match /api/records/:id. Enter a valid student record URL.',
      },
    };
  }

  const requestedId = parsed.requestedId;

  // Secure Mode checks ownership BEFORE looking up or returning another student's record
  if (mode === 'secure' && sessionUserId !== requestedId) {
    return {
      normalizedUrl: parsed.normalizedUrl,
      record: null,
      event: {
        id: eventId,
        timestamp,
        method: 'GET',
        url: parsed.normalizedUrl,
        path: parsed.path,
        sessionUserId,
        sessionUserName: sessionUser.fullName,
        requestedId,
        statusCode: 403,
        statusText: 'Forbidden',
        mode,
        isIdorExploit: false,
        reason: `Blocked by authorization check: session.user_id ("${sessionUserId}") !== params.id ("${requestedId}").`,
      },
    };
  }

  const targetRecord = STUDENT_RECORDS[requestedId] ?? null;

  if (!targetRecord) {
    return {
      normalizedUrl: parsed.normalizedUrl,
      record: null,
      event: {
        id: eventId,
        timestamp,
        method: 'GET',
        url: parsed.normalizedUrl,
        path: parsed.path,
        sessionUserId,
        sessionUserName: sessionUser.fullName,
        requestedId,
        statusCode: 404,
        statusText: 'Not Found',
        mode,
        isIdorExploit: false,
        reason: `No student record exists with ID "${requestedId}" in the database.`,
      },
    };
  }

  const isIdorExploit = mode === 'vulnerable' && sessionUserId !== requestedId;

  return {
    normalizedUrl: parsed.normalizedUrl,
    record: targetRecord,
    event: {
      id: eventId,
      timestamp,
      method: 'GET',
      url: parsed.normalizedUrl,
      path: parsed.path,
      sessionUserId,
      sessionUserName: sessionUser.fullName,
      requestedId,
      statusCode: 200,
      statusText: 'OK',
      mode,
      isIdorExploit,
      reason: isIdorExploit
        ? `Unpatched endpoint returned Student ${requestedId}'s private record to Student ${sessionUserId} without an ownership check.`
        : `Authorized lookup: session.user_id ("${sessionUserId}") matches params.id ("${requestedId}").`,
    },
  };
}

function createInitialState() {
  const initialResult = evaluateSimulatedRequest({
    rawUrl: buildRecordUrl(DEFAULT_RECORD_ID),
    mode: 'vulnerable',
    sessionUserId: DEFAULT_RECORD_ID,
  });

  return {
    mode: 'vulnerable' as SecurityMode,
    sessionUserId: DEFAULT_RECORD_ID,
    urlInput: initialResult.normalizedUrl,
    latestEvent: initialResult.event,
    displayedRecord: initialResult.record,
    requestHistory: [initialResult.event],
    walkthrough: {
      step1ViewedOwnProfile: true,
      step2ExploitedIdor: false,
      step3BlockedInSecureMode: false,
      step4InspectedCode: false,
    } satisfies WalkthroughState,
  };
}

export default function App() {
  const [initial] = useState(createInitialState);
  const [mode, setMode] = useState<SecurityMode>(initial.mode);
  const [sessionUserId, setSessionUserId] = useState<string>(initial.sessionUserId);
  const [urlInput, setUrlInput] = useState<string>(initial.urlInput);
  const [latestEvent, setLatestEvent] = useState<SimulatedHttpEvent>(initial.latestEvent);
  const [displayedRecord, setDisplayedRecord] = useState<StudentRecord | null>(
    initial.displayedRecord
  );
  const [requestHistory, setRequestHistory] = useState<SimulatedHttpEvent[]>(
    initial.requestHistory
  );
  const [walkthrough, setWalkthrough] = useState<WalkthroughState>(initial.walkthrough);
  const [isWalkthroughOpen, setIsWalkthroughOpen] = useState<boolean>(true);

  const executeRequest = (targetUrl: string, activeMode: SecurityMode, activeUserId: string) => {
    const result = evaluateSimulatedRequest({
      rawUrl: targetUrl,
      mode: activeMode,
      sessionUserId: activeUserId,
    });

    setUrlInput(result.normalizedUrl);
    setLatestEvent(result.event);
    setDisplayedRecord(result.record);
    setRequestHistory((prev) => [result.event, ...prev].slice(0, 10));

    // Update walkthrough progression automatically based on student actions
    setWalkthrough((prev) => ({
      ...prev,
      step1ViewedOwnProfile:
        prev.step1ViewedOwnProfile ||
        (activeMode === 'vulnerable' &&
          result.event.statusCode === 200 &&
          result.event.requestedId === activeUserId),
      step2ExploitedIdor:
        prev.step2ExploitedIdor ||
        (activeMode === 'vulnerable' &&
          result.event.statusCode === 200 &&
          result.event.isIdorExploit),
      step3BlockedInSecureMode:
        prev.step3BlockedInSecureMode ||
        (activeMode === 'secure' && result.event.statusCode === 403),
    }));
  };

  const handleSendRequest = () => {
    executeRequest(urlInput, mode, sessionUserId);
  };

  const handleQuickNavigateToOwn = () => {
    const ownUrl = buildRecordUrl(sessionUserId);
    setUrlInput(ownUrl);
    executeRequest(ownUrl, mode, sessionUserId);
  };

  const handleModeChange = (nextMode: SecurityMode) => {
    setMode(nextMode);
  };

  const handleSessionUserChange = (nextUserId: string) => {
    setSessionUserId(nextUserId);
  };

  const handleInspectCode = () => {
    if (mode === 'secure') {
      setWalkthrough((prev) => ({
        ...prev,
        step4InspectedCode: true,
      }));
    } else {
      // Allow marking inspected at any time if clicked explicitly
      setWalkthrough((prev) => ({
        ...prev,
        step4InspectedCode: true,
      }));
    }
  };

  const handleToggleWalkthroughStep = (stepKey: keyof WalkthroughState) => {
    setWalkthrough((prev) => ({
      ...prev,
      [stepKey]: !prev[stepKey],
    }));
  };

  const handleResetLab = () => {
    const fresh = createInitialState();
    setMode(fresh.mode);
    setSessionUserId(fresh.sessionUserId);
    setUrlInput(fresh.urlInput);
    setLatestEvent(fresh.latestEvent);
    setDisplayedRecord(fresh.displayedRecord);
    setRequestHistory(fresh.requestHistory);
    setWalkthrough(fresh.walkthrough);
    setIsWalkthroughOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0B1120] text-slate-100">
      <TopControlBar
        mode={mode}
        onModeChange={handleModeChange}
        sessionUserId={sessionUserId}
        onSessionUserChange={handleSessionUserChange}
        onResetLab={handleResetLab}
      />

      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-6 px-4 py-6 sm:px-6">
        {/* Two-Column Split Workspace: 60% Portal / 40% Inspector */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <StudentPortalPanel
            urlInput={urlInput}
            onUrlInputChange={setUrlInput}
            onSendRequest={handleSendRequest}
            onQuickNavigateToOwn={handleQuickNavigateToOwn}
            sessionUserId={sessionUserId}
            latestEvent={latestEvent}
            displayedRecord={displayedRecord}
          />

          <SecurityInspectorPanel
            mode={mode}
            latestEvent={latestEvent}
            requestHistory={requestHistory}
            onInspectCode={handleInspectCode}
            codeInspected={walkthrough.step4InspectedCode}
          />
        </div>

        {/* Bottom Interactive Lab Walkthrough Banner */}
        <WalkthroughBanner
          walkthrough={walkthrough}
          isExpanded={isWalkthroughOpen}
          onToggleExpand={() => setIsWalkthroughOpen((prev) => !prev)}
          onToggleStep={handleToggleWalkthroughStep}
        />
      </main>
    </div>
  );
}
