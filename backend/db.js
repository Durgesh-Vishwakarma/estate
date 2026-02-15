import sqlite3 from 'sqlite3'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dbPath = path.join(__dirname, 'data.db')

const db = new sqlite3.Database(dbPath)

const initDb = async () => {
  await run(
    'CREATE TABLE IF NOT EXISTS content (id INTEGER PRIMARY KEY, data TEXT NOT NULL)'
  )

  const row = await get('SELECT data FROM content WHERE id = 1')
  if (!row) {
    const seedPath = path.join(__dirname, 'seed.json')
    const seedRaw = await readFile(seedPath, 'utf-8')
    await run('INSERT INTO content (id, data) VALUES (1, ?)', [seedRaw])
  }
}

const run = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.run(sql, params, function onRun(err) {
      if (err) reject(err)
      else resolve(this)
    })
  })

const get = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err)
      else resolve(row)
    })
  })

const setContent = async (data) => {
  const payload = JSON.stringify(data)
  await run('UPDATE content SET data = ? WHERE id = 1', [payload])
}

const getContent = async () => {
  const row = await get('SELECT data FROM content WHERE id = 1')
  return row ? JSON.parse(row.data) : null
}

export { db, initDb, getContent, setContent }
