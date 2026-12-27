import type { Ticket, TicketStatus } from '../types'

export type StatusFilter = TicketStatus | 'all'

export function filterTickets(tickets: Ticket[], keyword: string, status: StatusFilter): Ticket[] {
  const search = keyword.trim().toLowerCase()

  return tickets.filter((ticket) => {
    const matchesStatus = status === 'all' || ticket.status === status
    const matchesKeyword =
      ticket.title.toLowerCase().includes(search) ||
      ticket.description.toLowerCase().includes(search)

    return matchesStatus && matchesKeyword
  })
}
