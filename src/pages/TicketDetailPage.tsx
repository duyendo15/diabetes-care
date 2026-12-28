import { useParams } from 'react-router'
import MessageItem from '../components/MessageItem.tsx'
import type { Message, Ticket, User } from '../types'
import { formatTicketCode } from '../utils/formatTicketCode'
import { getTicketMessages } from '../utils/getTicketMessages'
import { ticketStatusLabels } from '../utils/ticketStatusLabels'
import NotFoundPage from './NotFoundPage.tsx'

interface TicketDetailPageProps {
  tickets: Ticket[]
  messages: Message[]
  users: User[]
}

function TicketDetailPage({ tickets, messages, users }: TicketDetailPageProps) {
  const { ticketId } = useParams()
  const ticket = tickets.find((item) => String(item.id) === ticketId)

  if (!ticket) {
    return <NotFoundPage />
  }

  const ticketMessages = getTicketMessages(messages, ticket.id)

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">
        {formatTicketCode(ticket.id)} {ticket.title}
      </h1>
      <p className="text-sm text-gray-600">
        {ticketStatusLabels[ticket.status]} ·{' '}
        <time dateTime={ticket.createdAt}>
          {new Date(ticket.createdAt).toLocaleDateString('vi-VN')}
        </time>
      </p>
      <p>{ticket.description}</p>
      <h2 className="text-xl font-semibold">Trao đổi</h2>
      {ticketMessages.length === 0 ? (
        <p>Chưa có tin nhắn nào.</p>
      ) : (
        <ul className="space-y-3">
          {ticketMessages.map((message) => (
            <li key={message.id}>
              <MessageItem
                message={message}
                senderName={
                  users.find((user) => user.id === message.senderId)?.name ?? 'Không rõ người gửi'
                }
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default TicketDetailPage
