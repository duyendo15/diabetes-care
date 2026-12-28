import type { Message } from '../types'

export function getTicketMessages(messages: Message[], ticketId: number): Message[] {
  return messages
    .filter((message) => message.ticketId === ticketId)
    .sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt))
}
