import { StudentRecord } from '../types/lab';

export const STUDENT_RECORDS: Record<string, StudentRecord> = {
  '101': {
    id: '101',
    fullName: 'Amina Bello',
    matricNumber: 'ACAD/2023/1014',
    department: 'Computer Science',
    level: '300 Level',
    gpa: '3.86',
    phoneNumber: '+234 803 419 2204',
    email: 'amina.bello@academy.edu',
    privateAdvisorNotes:
      'Dean’s List candidate. Approved for the Summer Security Fellowship stipend (₦450,000). Confidential medical accommodation granted for extended exam window on May 14.',
    courses: [
      { code: 'CSC 301', title: 'Operating Systems', units: 3, grade: 'A', score: 88 },
      { code: 'CSC 305', title: 'Computer Networks', units: 3, grade: 'A', score: 84 },
      { code: 'CSC 312', title: 'Database Architecture', units: 3, grade: 'B+', score: 77 },
      { code: 'SEC 304', title: 'Applied Cryptography', units: 2, grade: 'A', score: 91 },
    ],
  },
  '102': {
    id: '102',
    fullName: 'David Okafor',
    matricNumber: 'ACAD/2023/1089',
    department: 'Information Security',
    level: '300 Level',
    gpa: '3.42',
    phoneNumber: '+234 809 772 5180',
    email: 'david.okafor@academy.edu',
    privateAdvisorNotes:
      'Tuition installment plan active (Balance due: ₦185,000 before June 1). Referred to academic counseling after missed midterm in SEC 302 due to family bereavement.',
    courses: [
      { code: 'SEC 302', title: 'Network Defense', units: 3, grade: 'C+', score: 63 },
      { code: 'CSC 305', title: 'Computer Networks', units: 3, grade: 'B', score: 74 },
      { code: 'SEC 310', title: 'Digital Forensics', units: 3, grade: 'A', score: 82 },
      { code: 'CSC 314', title: 'Web Application Design', units: 2, grade: 'B+', score: 78 },
    ],
  },
  '103': {
    id: '103',
    fullName: 'Chinedu Eze',
    matricNumber: 'ACAD/2023/1142',
    department: 'Software Engineering',
    level: '200 Level',
    gpa: '2.91',
    phoneNumber: '+234 706 310 8845',
    email: 'chinedu.eze@academy.edu',
    privateAdvisorNotes:
      'Placed on Academic Warning Watchlist for Spring term. Required bi-weekly check-ins with Dr. Mensah. Financial aid appeal under private committee review.',
    courses: [
      { code: 'SWE 201', title: 'Software Construction', units: 3, grade: 'B', score: 72 },
      { code: 'CSC 204', title: 'Data Structures & Algorithms', units: 3, grade: 'C', score: 58 },
      { code: 'MTH 202', title: 'Discrete Mathematics', units: 3, grade: 'C+', score: 61 },
      { code: 'SWE 210', title: 'Human-Computer Interaction', units: 2, grade: 'B+', score: 76 },
    ],
  },
};

export const STUDENT_LIST: StudentRecord[] = [
  STUDENT_RECORDS['101'],
  STUDENT_RECORDS['102'],
  STUDENT_RECORDS['103'],
];

export const BASE_API_ORIGIN = 'https://portal.academy.edu';
export const DEFAULT_RECORD_ID = '101';

export function buildRecordUrl(id: string): string {
  return `${BASE_API_ORIGIN}/api/records/${id}`;
}
