export type SecurityMode = 'vulnerable' | 'secure';

export interface CourseGrade {
  code: string;
  title: string;
  units: number;
  grade: string;
  score: number;
}

export interface StudentRecord {
  id: string;
  fullName: string;
  matricNumber: string;
  department: string;
  level: string;
  gpa: string;
  phoneNumber: string;
  email: string;
  privateAdvisorNotes: string;
  courses: CourseGrade[];
}

export interface SimulatedHttpEvent {
  id: string;
  timestamp: string;
  method: 'GET';
  url: string;
  path: string;
  sessionUserId: string;
  sessionUserName: string;
  requestedId: string | null;
  statusCode: 200 | 403 | 404 | 400;
  statusText: string;
  mode: SecurityMode;
  isIdorExploit: boolean;
  reason: string;
}

export interface WalkthroughState {
  step1ViewedOwnProfile: boolean;
  step2ExploitedIdor: boolean;
  step3BlockedInSecureMode: boolean;
  step4InspectedCode: boolean;
}
