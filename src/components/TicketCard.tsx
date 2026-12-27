import { Link } from 'react-router'
import type { Ticket } from '../types'
import { formatTicketCode } from '../utils/formatTicketCode'
import { ticketStatusLabels } from '../utils/ticketStatusLabels'

interface TicketCardProps {
  ticket: Ticket
}

function TicketCard({ ticket }: TicketCardProps) {
  return (
    <Link
      to={`/tickets/${ticket.id}`}
      className="block rounded border border-gray-200 p-4 hover:bg-gray-50"
    >
      <h2 className="font-semibold">
        {formatTicketCode(ticket.id)} {ticket.title}
      </h2>
      <p className="mt-1 text-sm text-gray-600">
        {ticketStatusLabels[ticket.status]} ·{' '}
        <time dateTime={ticket.createdAt}>
          {new Date(ticket.createdAt).toLocaleDateString('vi-VN')}
        </time>
      </p>
    </Link>
  )
}

export default TicketCard
