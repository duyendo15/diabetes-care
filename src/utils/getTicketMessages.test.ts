import { expect, test } from 'vitest'
import type { Message } from '../types'
import { getTicketMessages } from './getTicketMessages'

const messages: Message[] = [
  { id: 1, ticketId: 1, senderId: 3, content: 'Trả lời', createdAt: '2026-12-22T09:10:00+07:00' },
  { id: 2, ticketId: 2, senderId: 3, content: 'Ticket khác', createdAt: '2026-12-18T09:00:00+07:00' },
  { id: 3, ticketId: 1, senderId: 1, content: 'Câu hỏi', createdAt: '2026-12-22T08:35:00+07:00' },
]

test('returns only the messages of the ticket, oldest first', () => {
  const result = getTicketMessages(messages, 1)

  expect(result.map((message) => message.id)).toEqual([3, 1])
})

test('returns an empty list when the ticket has no messages', () => {
  expect(getTicketMessages(messages, 99)).toEqual([])
})

test('does not change the original list', () => {
  const original = structuredClone(messages)

  getTicketMessages(messages, 1)

  expect(messages).toEqual(original)
})
