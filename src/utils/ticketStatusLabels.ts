import type { TicketStatus } from '../types'

export const ticketStatusLabels: Record<TicketStatus, string> = {
  open: 'Mới',
  in_progress: 'Đang xử lý',
  resolved: 'Đã xử lý',
}
