import type { User } from '../types.ts';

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

// Stands in for the signed-in user until login is built in Week 2.
export const currentUser: User = users[0];
