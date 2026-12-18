import { database } from './connection.js'

database.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'customer',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
`)

const toUser = (row) => row && ({
  id: row.id,
  name: row.name,
  email: row.email,
  role: row.role,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
})

export function createUser({ id, name, email, passwordHash, role = 'customer' }) {
  const timestamp = new Date().toISOString()
  database.prepare(`
    INSERT INTO users (id, name, email, password_hash, role, created_at, updated_at)
    VALUES (@id, @name, @email, @passwordHash, @role, @timestamp, @timestamp)
  `).run({ id, name, email, passwordHash, role, timestamp })

  return findUserById(id)
}

export function findUserByEmail(email) {
  return database.prepare('SELECT * FROM users WHERE email = ? COLLATE NOCASE').get(email)
}

export function findUserById(id) {
  return toUser(database.prepare('SELECT * FROM users WHERE id = ?').get(id))
}
