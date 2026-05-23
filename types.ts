export enum UserRole {
  STUDENT = 'STUDENT',
  CLUB_LEADER = 'CLUB_LEADER',
  SECURITY = 'SECURITY',
  PE_SCHOOL = 'PE_SCHOOL',
  ADMIN = 'ADMIN'
}

export enum ActivityType {
  SPORTS = '体育类',
  ARTS = '文艺类',
  ACADEMIC = '学术类',
  OTHER = '其他'
}

export enum ApprovalStatus {
  PENDING = '00',
  APPROVED = '01',
  REJECTED = '02'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  department?: string; // For Club Leader (Club Name) or Teachers
}

export interface TimeSlot {
  id: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  isOccupied: boolean;
}

export interface ActivityApplication {
  id: string;
  clubId: string;
  clubName: string;
  activityName: string;
  activityType: ActivityType;
  description: string;
  participantsEstimate: number;
  timeSlotId: string;
  timeSlotLabel: string; // e.g., "2025-10-30 14:00-16:00"
  status: ApprovalStatus;
  rejectReason?: string;
  createdAt: string;
}

export interface VenueApplication {
  id: string;
  activityAppId: string; // Links to the approved activity
  clubName: string;
  activityName: string;
  venueArea: string; // e.g., "Auxiliary Playground Area A"
  applyReason: string;
  proofImageUrl?: string; // Screenshot of activity approval
  status: ApprovalStatus;
  rejectReason?: string;
  createdAt: string;
}

export interface Registration {
  id: string;
  activityId: string;
  studentId: string;
  studentName: string;
  registeredAt: string;
}

export interface Stats {
  totalActivities: number;
  totalStudents: number;
  approvalRate: number;
  popularType: string;
}