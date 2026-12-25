// customer: a patient; staff: a nurse or doctor
export type UserRole = 'customer' | 'staff';

export type TicketStatus = 'open' | 'in_progress' | 'resolved';

export type TicketCategory =
  | 'nutrition'
  | 'exercise'
  | 'glucose_monitoring'
  | 'foot_care'
  | 'medication'
  | 'other';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

export interface Ticket {
  id: number;
  title: string;
  description: string;
  status: TicketStatus;
  category: TicketCategory;
  customerId: number;
  /** ISO 8601, e.g. 2026-12-25T07:30:00+07:00 */
  createdAt: string;
}

export interface Message {
  id: number;
  ticketId: number;
  senderId: number;
  content: string;
  /** ISO 8601, e.g. 2026-12-25T07:30:00+07:00 */
  createdAt: string;
}

export interface KbArticle {
  id: number;
  title: string;
  content: string;
  category: TicketCategory;
  sourceUrl: string;
}
