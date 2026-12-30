import { DatabaseSync } from 'node:sqlite'
import { articles } from '../src/mocks/articles.ts'
import { messages } from '../src/mocks/messages.ts'
import { tickets } from '../src/mocks/tickets.ts'
import { users } from '../src/mocks/users.ts'

// Column names and allowed values match src/types.ts.
const schema = `
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    role TEXT NOT NULL CHECK (role IN ('customer', 'staff'))
  );

  CREATE TABLE IF NOT EXISTS tickets (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('open', 'in_progress', 'resolved')),
    category TEXT NOT NULL CHECK (category IN (
      'nutrition', 'exercise', 'glucose_monitoring', 'foot_care', 'medication', 'other'
    )),
    customerId INTEGER NOT NULL REFERENCES users (id),
    createdAt TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY,
    ticketId INTEGER NOT NULL REFERENCES tickets (id),
    senderId INTEGER NOT NULL REFERENCES users (id),
    content TEXT NOT NULL,
    createdAt TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS articles (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN (
      'nutrition', 'exercise', 'glucose_monitoring', 'foot_care', 'medication', 'other'
    )),
    sourceUrl TEXT NOT NULL
  );
`

export function openDatabase(path: string): DatabaseSync {
  const db = new DatabaseSync(path)
  db.exec(schema)
  return db
}

/** Adds the mock data. Rows whose id already exists are left as they are. */
export function seedDatabase(db: DatabaseSync): void {
  const insertUser = db.prepare(`
    INSERT INTO users (id, name, email, role)
    VALUES (:id, :name, :email, :role)
    ON CONFLICT (id) DO NOTHING
  `)
  const insertTicket = db.prepare(`
    INSERT INTO tickets (id, title, description, status, category, customerId, createdAt)
    VALUES (:id, :title, :description, :status, :category, :customerId, :createdAt)
    ON CONFLICT (id) DO NOTHING
  `)
  const insertMessage = db.prepare(`
    INSERT INTO messages (id, ticketId, senderId, content, createdAt)
    VALUES (:id, :ticketId, :senderId, :content, :createdAt)
    ON CONFLICT (id) DO NOTHING
  `)
  const insertArticle = db.prepare(`
    INSERT INTO articles (id, title, content, category, sourceUrl)
    VALUES (:id, :title, :content, :category, :sourceUrl)
    ON CONFLICT (id) DO NOTHING
  `)

  // Parents first: a ticket needs its customer, a message needs its ticket.
  for (const user of users) insertUser.run({ ...user })
  for (const ticket of tickets) insertTicket.run({ ...ticket })
  for (const message of messages) insertMessage.run({ ...message })
  for (const article of articles) insertArticle.run({ ...article })
}
