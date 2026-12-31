import { expect, test } from 'vitest';
import { z } from 'zod';
import { newMessageSchema, newTicketSchema } from './schemas.ts';

const validTicket = {
  title: 'Chọn giày',
  category: 'foot_care',
  description: 'Tôi nên chọn giày nào?',
};

function getInvalidFields(schema: z.ZodType, input: unknown) {
  const result = schema.safeParse(input);

  return result.success ? [] : Object.keys(z.flattenError(result.error).fieldErrors);
}

test('trims the text and drops fields that only the server sets', () => {
  const input = {
    ...validTicket,
    title: '  Chọn giày  ',
    id: 99,
    status: 'resolved',
    customerId: 2,
    createdAt: '2020-01-01T00:00:00Z',
  };

  expect(newTicketSchema.parse(input)).toEqual(validTicket);
});

test.each([
  { name: 'missing title', input: { ...validTicket, title: undefined }, fields: ['title'] },
  { name: 'title of the wrong type', input: { ...validTicket, title: 123 }, fields: ['title'] },
  { name: 'blank description', input: { ...validTicket, description: '  ' }, fields: ['description'] },
  { name: 'unknown category', input: { ...validTicket, category: 'billing' }, fields: ['category'] },
  { name: 'empty body', input: {}, fields: ['title', 'category', 'description'] },
])('names the invalid ticket fields: $name', ({ input, fields }) => {
  expect(getInvalidFields(newTicketSchema, input)).toEqual(fields);
});

test('accepts a message with text and refuses a blank one', () => {
  expect(newMessageSchema.parse({ content: ' Xin chào ' })).toEqual({ content: 'Xin chào' });
  expect(getInvalidFields(newMessageSchema, { content: '   ' })).toEqual(['content']);
});
