import { expect, test } from 'vitest'
import { validateNewTicket, type NewTicketInput } from './validateNewTicket'

const validInput: NewTicketInput = {
  title: 'Đi bộ buổi tối',
  category: 'exercise',
  description: 'Tôi nên đi bộ bao lâu?',
}

test('returns no errors when every field is filled in', () => {
  expect(validateNewTicket(validInput)).toEqual({})
})

test('returns an error for every empty field', () => {
  const errors = validateNewTicket({ title: '', category: '', description: '' })

  expect(Object.keys(errors)).toEqual(['title', 'category', 'description'])
})

test('treats spaces only as empty', () => {
  const errors = validateNewTicket({ ...validInput, title: '   ', description: ' \n ' })

  expect(Object.keys(errors)).toEqual(['title', 'description'])
})
