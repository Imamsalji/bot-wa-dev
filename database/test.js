const db = require('./db')

async function test() {
  try {
    const [rows] = await db.query('SELECT 1')
    console.log('✅ Database connected')
  } catch (err) {
    console.error('❌ DB Error:', err.message)
  }
}

test()