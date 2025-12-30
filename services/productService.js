const db = require('../database/db')

async function getAllProducts() {
  const [rows] = await db.query(
    'SELECT id, name, desk FROM products'
  )
  return rows
}

async function addProduct(name, desk) {
  await db.query(
    'INSERT INTO products (name, desk) VALUES (?, ?)',
    [name, desk]
  )
}

async function updateProduct(id, name, desk) {
  await db.query(
    'UPDATE products SET name=?, desk=? WHERE id=?',
    [name, desk, id]
  )
}

async function deleteProduct(id) {
  await db.query(
    'DELETE FROM products WHERE id=?',
    [id]
  )
}

async function getProductById(id) {
  const [rows] = await db.query(
    'SELECT name, price, desk FROM products WHERE id = ? LIMIT 1',
    [id]
  )

  return rows[0] || null
}

async function getProductByName(name) {
  const [rows] = await db.query(
    'SELECT name, price, desk FROM products WHERE name = ? LIMIT 1',
    [name]
  )

  return rows[0] || null
}

async function getSettingByName(name) {
  const [rows] = await db.query(
    'SELECT command, desk FROM setting WHERE command = ? LIMIT 1',
    [name]
  )

  return rows[0] || null
}

async function updateSetting(name, desk) {
  await db.query(
    'UPDATE setting SET desk=? WHERE command=?',
    [desk, name]
  )
}


function findProductByPrefix(text, products) {
  const t = text.trim().toLowerCase();
  return products.find(p => t.startsWith(p.name.toLowerCase()));
}

module.exports = {
  getAllProducts,
  getProductById,
  getProductByName,
  getSettingByName,
  addProduct,
  updateProduct,
  deleteProduct,
  findProductByPrefix,
  updateSetting
}
