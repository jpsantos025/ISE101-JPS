import type { Announcement } from '../../types/announcement';

export const announcements: Announcement[] = [
  {
    id: 'ANN-001',
    title: 'Enrollment Reminder',
    category: 'Academic',
    read: false,
    description:
      'Complete your enrollment requirements and confirm your subject load with the Registrar Office.',
  },
  {
    id: 'ANN-002',
    title: 'Sports Festival Announcement',
    category: 'Events',
    read: false,
    description:
      'Students may join the upcoming campus sports festival. Watch for team registration and schedule announcements.',
  },
  {
    id: 'ANN-003',
    title: 'Campus Clean-up Drive',
    category: 'Community',
    read: true,
    description:
      'Join the campus clean-up drive and help maintain a clean and safe learning environment.',
  },
];
