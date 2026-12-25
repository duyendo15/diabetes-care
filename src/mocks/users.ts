import type { User } from '../types';

// Fake people only. Never add real customer data.
export const users: User[] = [
  {
    id: 1,
    name: 'Nguyễn Văn An',
    email: 'an.nguyen@example.com',
    role: 'customer',
  },
  {
    id: 2,
    name: 'Trần Thị Bình',
    email: 'binh.tran@example.com',
    role: 'customer',
  },
  {
    id: 3,
    name: 'Lê Thu Hà',
    email: 'ha.le@example.com',
    role: 'staff',
  },
];
