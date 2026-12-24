import { expect, test } from 'vitest'
import { formatTicketCode } from './formatTicketCode'

test('adds # before the ticket id', () => {
  expect(formatTicketCode(12)).toBe('#12')
})
