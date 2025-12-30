const db = require('../database/db')

async function getCommand() {
  const [rows] = await db.query(
    'SELECT id, name, price, stock FROM products'
  )
  return rows
}

async function setCommand(name, price, stock) {
  await db.query(
    'INSERT INTO products (name, price, stock) VALUES (?, ?, ?)',
    [name, price, stock]
  )
}

module.exports = {
}
