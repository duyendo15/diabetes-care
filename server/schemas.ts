import { z } from 'zod';
import type { NewTicket, TicketCategory } from '../src/types.ts';

// The mapped type makes type-check fail when a category is missing or unknown.
const categories = {
  nutrition: 'nutrition',
  exercise: 'exercise',
  glucose_monitoring: 'glucose_monitoring',
  foot_care: 'foot_care',
  medication: 'medication',
  other: 'other',
} as const satisfies { [Category in TicketCategory]: Category };

function requiredText(error: string) {
  return z.string({ error }).trim().min(1, { error });
}

// Same messages as src/utils/validateNewTicket.ts.
export const newTicketSchema: z.ZodType<NewTicket> = z.object({
  title: requiredText('Bạn chưa viết điều đang lo lắng.'),
  category: z.enum(categories, { error: 'Bạn chưa chọn chủ đề.' }),
  description: requiredText('Bạn chưa viết mô tả.'),
});

export const newMessageSchema = z.object({
  content: requiredText('Bạn chưa viết tin nhắn.'),
});
