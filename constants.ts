import { User, UserRole, ApprovalStatus, ActivityType, TimeSlot, ActivityApplication, VenueApplication, Registration } from './types';

// Mock Users for Login Simulation
export const MOCK_USERS: User[] = [
  { id: 'S1001', name: '张三', role: UserRole.STUDENT },
  { id: 'C2001', name: '李四', role: UserRole.CLUB_LEADER, department: '足球协会' },
  { id: 'SEC01', name: '王保卫', role: UserRole.SECURITY, department: '保卫处' },
  { id: 'PE01', name: '赵体育', role: UserRole.PE_SCHOOL, department: '体育学院' },
  { id: 'ADM01', name: '系统管理员', role: UserRole.ADMIN }
];

// Mock Time Slots
export const MOCK_TIME_SLOTS: TimeSlot[] = [
  { id: 'TS1', date: '2025-05-20', startTime: '14:00', endTime: '16:00', isOccupied: false },
  { id: 'TS2', date: '2025-05-20', startTime: '16:00', endTime: '18:00', isOccupied: true },
  { id: 'TS3', date: '2025-05-21', startTime: '14:00', endTime: '16:00', isOccupied: false },
  { id: 'TS4', date: '2025-05-21', startTime: '19:00', endTime: '21:00', isOccupied: false },
];

// Mock Activity Applications
export const MOCK_ACTIVITIES: ActivityApplication[] = [
  {
    id: 'ACT001',
    clubId: 'C2001',
    clubName: '足球协会',
    activityName: '新生杯足球赛',
    activityType: ActivityType.SPORTS,
    description: '年度新生足球友谊赛，促进新生交流。',
    participantsEstimate: 50,
    timeSlotId: 'TS2',
    timeSlotLabel: '2025-05-20 16:00-18:00',
    status: ApprovalStatus.APPROVED,
    createdAt: '2025-05-10T10:00:00Z'
  },
  {
    id: 'ACT002',
    clubId: 'C2001',
    clubName: '足球协会',
    activityName: '足球战术讲座',
    activityType: ActivityType.SPORTS,
    description: '邀请教练讲解现代足球战术。',
    participantsEstimate: 30,
    timeSlotId: 'TS3',
    timeSlotLabel: '2025-05-21 14:00-16:00',
    status: ApprovalStatus.PENDING,
    createdAt: '2025-05-12T09:00:00Z'
  }
];

// Mock Venue Applications
export const MOCK_VENUE_APPS: VenueApplication[] = [
  {
    id: 'VEN001',
    activityAppId: 'ACT001',
    clubName: '足球协会',
    activityName: '新生杯足球赛',
    venueArea: '副操场中心区域',
    applyReason: '需要大型场地进行正规比赛。',
    status: ApprovalStatus.APPROVED, // Fully approved, ready for students
    createdAt: '2025-05-11T14:00:00Z'
  }
];

// Mock Registrations
export const MOCK_REGISTRATIONS: Registration[] = [
  { id: 'REG01', activityId: 'ACT001', studentId: 'S1001', studentName: '张三', registeredAt: '2025-05-15T12:00:00Z' }
];