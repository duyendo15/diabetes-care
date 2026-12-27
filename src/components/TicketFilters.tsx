import type { StatusFilter } from '../utils/filterTickets'
import { ticketStatusLabels } from '../utils/ticketStatusLabels'

interface TicketFiltersProps {
  keyword: string
  status: StatusFilter
  onKeywordChange: (keyword: string) => void
  onStatusChange: (status: StatusFilter) => void
}

function TicketFilters({ keyword, status, onKeywordChange, onStatusChange }: TicketFiltersProps) {
  return (
    <div className="flex flex-wrap gap-4">
      <label className="flex flex-col gap-1">
        Tìm kiếm
        <input
          type="search"
          value={keyword}
          onChange={(event) => onKeywordChange(event.target.value)}
          className="rounded border border-gray-400 px-3 py-2"
        />
      </label>
      <label className="flex flex-col gap-1">
        Trạng thái
        <select
          value={status}
          // Every option below is a StatusFilter, but the DOM only gives a string.
          onChange={(event) => onStatusChange(event.target.value as StatusFilter)}
          className="rounded border border-gray-400 px-3 py-2"
        >
          <option value="all">Tất cả</option>
          {Object.entries(ticketStatusLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

export default TicketFilters
