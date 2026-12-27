import { useState } from 'react'
import TicketCard from '../components/TicketCard.tsx'
import TicketFilters from '../components/TicketFilters.tsx'
import type { Ticket } from '../types'
import { filterTickets, type StatusFilter } from '../utils/filterTickets'

interface TicketListPageProps {
  tickets: Ticket[]
}

function TicketListPage({ tickets }: TicketListPageProps) {
  const [keyword, setKeyword] = useState('')
  const [status, setStatus] = useState<StatusFilter>('all')

  // Computed on every render, so it can never be out of sync with the filters.
  const visibleTickets = filterTickets(tickets, keyword, status)

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Câu hỏi của tôi</h1>
      {tickets.length === 0 ? (
        <p>Bạn chưa có câu hỏi nào.</p>
      ) : (
        <>
          <TicketFilters
            keyword={keyword}
            status={status}
            onKeywordChange={setKeyword}
            onStatusChange={setStatus}
          />
          {visibleTickets.length === 0 ? (
            <p>Không có câu hỏi nào phù hợp.</p>
          ) : (
            <ul className="space-y-3">
              {visibleTickets.map((ticket) => (
                <li key={ticket.id}>
                  <TicketCard ticket={ticket} />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  )
}

export default TicketListPage
