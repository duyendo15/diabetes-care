import { useState } from 'react'
import FieldError from '../components/FieldError.tsx'
import type { NewTicket, TicketCategory } from '../types'
import { ticketCategoryLabels } from '../utils/ticketCategoryLabels'
import { validateNewTicket } from '../utils/validateNewTicket'

interface NewTicketPageProps {
  onCreate: (newTicket: NewTicket) => void
}

function NewTicketPage({ onCreate }: NewTicketPageProps) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<TicketCategory | ''>('')
  const [description, setDescription] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Computed on every render, so an error disappears as soon as its field is filled in.
  const foundErrors = validateNewTicket({ title, category, description })
  const errors = isSubmitted ? foundErrors : {}

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        setIsSubmitted(true)

        if (category === '' || Object.keys(foundErrors).length > 0) {
          return
        }

        onCreate({ title: title.trim(), category, description: description.trim() })
      }}
      className="max-w-xl space-y-4 text-lg"
    >
      <h1 className="text-2xl font-bold">Gửi câu hỏi</h1>
      <div>
        <label className="flex flex-col gap-1">
          Bạn đang lo lắng điều gì?
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            aria-invalid={Boolean(errors.title)}
            aria-describedby="title-error"
            className="rounded border border-gray-400 px-3 py-3"
          />
        </label>
        <FieldError id="title-error" message={errors.title} />
      </div>
      <div>
        <label className="flex flex-col gap-1">
          Chủ đề
          <select
            value={category}
            // Every option that can be picked is a TicketCategory, but the DOM only gives a string.
            onChange={(event) => setCategory(event.target.value as TicketCategory)}
            aria-invalid={Boolean(errors.category)}
            aria-describedby="category-error"
            className="rounded border border-gray-400 px-3 py-3"
          >
            <option value="" disabled hidden>
              Chọn chủ đề
            </option>
            {Object.entries(ticketCategoryLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <FieldError id="category-error" message={errors.category} />
      </div>
      <div>
        <label className="flex flex-col gap-1">
          Mô tả
          <textarea
            rows={5}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            aria-invalid={Boolean(errors.description)}
            aria-describedby="description-error"
            className="rounded border border-gray-400 px-3 py-3"
          />
        </label>
        <FieldError id="description-error" message={errors.description} />
      </div>
      <button type="submit" className="rounded bg-blue-700 px-6 py-3 font-semibold text-white">
        Gửi câu hỏi
      </button>
    </form>
  )
}

export default NewTicketPage
