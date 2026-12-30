import { openDatabase, seedDatabase } from './database.ts'

const db = openDatabase('diabetes-care.db')
seedDatabase(db)
db.close()

console.log('Seeded diabetes-care.db')
