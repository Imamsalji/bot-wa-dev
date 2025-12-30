const { getAllProducts,getProductByName} = require('../services/productService')
const { getSettingByName } = require('../services/productService')

module.exports = async (sock, msg, args) => {
  const jid = msg.key.remoteJid
  const products = await getAllProducts()
  const command = await getSettingByName('produk')

  // 👉 JIKA ADA ID → SHOW 1 PRODUK
  if (args[0]) {
    const product = await getProductByName(args[0])

    if (!product) {
      return sock.sendMessage(jid, {
        text: '❌ Produk tidak ditemukan'
      })
    }

    const text = `
    📦 *Detail List ${product.name}*
    
     ${product.desk.replace(/↳/g, '\n')}
    
    `

    return sock.sendMessage(jid, { text })
  }

  if (products.length === 0) {
    return sock.sendMessage(jid, { text: '📦 Produk kosong' })
  }

  let text = command.desk + '\n'
  products.forEach(p => {
    text += ` ${p.id}. ${p.name} \n`
  })

  await sock.sendMessage(jid, { text })
}
