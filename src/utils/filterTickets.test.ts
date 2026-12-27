import { expect, test } from 'vitest'
import type { Ticket } from '../types'
import { filterTickets, type StatusFilter } from './filterTickets'

const tickets: Ticket[] = [
  {
    id: 1,
    title: 'Đo đường huyết',
    description: 'Tôi mới mua máy đo.',
    status: 'open',
    category: 'glucose_monitoring',
    customerId: 1,
    createdAt: '2026-12-22T08:30:00+07:00',
  },
  {
    id: 2,
    title: 'Bữa sáng ít đường',
    description: 'Tôi muốn đổi món.',
    status: 'resolved',
    category: 'nutrition',
    customerId: 1,
    createdAt: '2026-12-18T07:15:00+07:00',
  },
]

test.each<{ name: string; keyword: string; status: StatusFilter; expectedIds: number[] }>([
  { name: 'empty keyword and all statuses', keyword: '', status: 'all', expectedIds: [1, 2] },
  { name: 'spaces only', keyword: '   ', status: 'all', expectedIds: [1, 2] },
  { name: 'different letter case', keyword: 'BỮA SÁNG', status: 'all', expectedIds: [2] },
  { name: 'spaces around the keyword', keyword: '  bữa sáng ', status: 'all', expectedIds: [2] },
  { name: 'match in the description', keyword: 'máy đo', status: 'all', expectedIds: [1] },
  { name: 'status only', keyword: '', status: 'resolved', expectedIds: [2] },
  { name: 'keyword and status together', keyword: 'đường', status: 'open', expectedIds: [1] },
  { name: 'keyword matches but status does not', keyword: 'bữa sáng', status: 'open', expectedIds: [] },
  { name: 'no match', keyword: 'thuốc', status: 'all', expectedIds: [] },
])('$name', ({ keyword, status, expectedIds }) => {
  const result = filterTickets(tickets, keyword, status)

  expect(result.map((ticket) => ticket.id)).toEqual(expectedIds)
})

test('does not change the original list', () => {
  const original = structuredClone(tickets)

  filterTickets(tickets, 'bữa sáng', 'resolved')

  expect(tickets).toEqual(original)
})
