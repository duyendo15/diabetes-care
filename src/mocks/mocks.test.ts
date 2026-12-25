import { expect, test } from 'vitest';
import { articles } from './articles';
import { messages } from './messages';
import { tickets } from './tickets';
import { users } from './users';

test.each(tickets)(
  'ticket $id: customerId points to an existing customer',
  (ticket) => {
    const customer = users.find((user) => user.id === ticket.customerId);

    expect(customer?.role).toBe('customer');
  },
);

test.each(messages)(
  'message $id: ticketId points to an existing ticket',
  (message) => {
    const ticketIds = tickets.map((ticket) => ticket.id);

    expect(ticketIds).toContain(message.ticketId);
  },
);

test.each(messages)(
  'message $id: senderId points to staff or the ticket owner',
  (message) => {
    const ticket = tickets.find((item) => item.id === message.ticketId);
    const allowedSenderIds = users
      .filter((user) => user.role === 'staff' || user.id === ticket?.customerId)
      .map((user) => user.id);

    expect(allowedSenderIds).toContain(message.senderId);
  },
);

test.each([
  { name: 'users', items: users },
  { name: 'tickets', items: tickets },
  { name: 'messages', items: messages },
  { name: 'articles', items: articles },
])('$name: ids are unique', ({ items }) => {
  const ids = items.map((item) => item.id);

  expect(new Set(ids).size).toBe(ids.length);
});
