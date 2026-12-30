import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, test } from 'vitest'
import { articles } from '../src/mocks/articles.ts'
import { messages } from '../src/mocks/messages.ts'
import { tickets } from '../src/mocks/tickets.ts'
import { users } from '../src/mocks/users.ts'
import { openDatabase, seedDatabase } from './database.ts'

test('seeding twice stores each mock row once', () => {
  const db = openDatabase(':memory:')

  seedDatabase(db)
  seedDatabase(db)

  expect(db.prepare('SELECT * FROM users ORDER BY id').all()).toEqual(users)
  expect(db.prepare('SELECT * FROM tickets ORDER BY id').all()).toEqual(tickets)
  expect(db.prepare('SELECT * FROM messages ORDER BY id').all()).toEqual(messages)
  expect(db.prepare('SELECT * FROM articles ORDER BY id').all()).toEqual(articles)
})

test('refuses a ticket whose customer does not exist', () => {
  const db = openDatabase(':memory:')
  seedDatabase(db)

  expect(() =>
    db.exec(`INSERT INTO tickets (title, description, status, category, customerId, createdAt)
      VALUES ('Test', 'Test', 'open', 'other', 999, '2026-12-30T08:00:00+07:00')`),
  ).toThrow('FOREIGN KEY constraint failed')
})

test('refuses an unknown category in tickets and articles', () => {
  const db = openDatabase(':memory:')
  seedDatabase(db)

  expect(() => db.exec(`UPDATE tickets SET category = 'billing' WHERE id = 1`)).toThrow(
    'CHECK constraint failed',
  )
  expect(() => db.exec(`UPDATE articles SET category = 'billing' WHERE id = 1`)).toThrow(
    'CHECK constraint failed',
  )
})

test.each([
  'nutrition',
  'exercise',
  'glucose_monitoring',
  'foot_care',
  'medication',
  'other',
])('accepts category %s in tickets and articles', (category) => {
  const db = openDatabase(':memory:')
  seedDatabase(db)

  db.prepare('UPDATE tickets SET category = ? WHERE id = 1').run(category)
  db.prepare('UPDATE articles SET category = ? WHERE id = 1').run(category)
})

test('keeps an added row after the database is closed and opened again', () => {
  const folder = mkdtempSync(join(tmpdir(), 'diabetes-care-'))
  const path = join(folder, 'test.db')

  try {
    const db = openDatabase(path)
    seedDatabase(db)
    db.exec(`INSERT INTO users (id, name, email, role)
      VALUES (100, 'Test', 'test@example.com', 'customer')`)
    db.close()

    const reopened = openDatabase(path)
    seedDatabase(reopened)
    const user = reopened.prepare('SELECT name FROM users WHERE id = 100').get()
    reopened.close()

    expect(user).toEqual({ name: 'Test' })
  } finally {
    rmSync(folder, { recursive: true })
  }
})
