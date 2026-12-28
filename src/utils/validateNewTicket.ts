import type { TicketCategory } from '../types'

export interface NewTicketInput {
  title: string
  category: TicketCategory | ''
  description: string
}

export interface NewTicketErrors {
  title?: string
  category?: string
  description?: string
}

export function validateNewTicket(input: NewTicketInput): NewTicketErrors {
  const errors: NewTicketErrors = {}

  if (input.title.trim() === '') {
    errors.title = 'Bạn chưa viết điều đang lo lắng.'
  }
  if (input.category === '') {
    errors.category = 'Bạn chưa chọn chủ đề.'
  }
  if (input.description.trim() === '') {
    errors.description = 'Bạn chưa viết mô tả.'
  }

  return errors
}
