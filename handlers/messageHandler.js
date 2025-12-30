const getMessageText = require('../utils/messageParser')
const { isAdmin } = require('../utils/groupHelper')
const { getAllProducts,getProductByName} = require('../services/productService')

const processedMessages = new Set()
const PREFIX = '!'

module.exports = async (sock, msg, type) => {
  if (type !== 'notify') return
  if (!msg.message) return
  if (msg.key.fromMe) return
  const messageId = msg.key.id
  const from = msg.key.remoteJid
  const sender = msg.key.participant

  if (processedMessages.has(messageId)) return

  processedMessages.add(messageId)
  setTimeout(() => processedMessages.delete(messageId), 60_000)

  const text = getMessageText(msg)
  if (!text) return
  const args = text.slice(1).trim().split(/\s+/)
  const isGroup = from.endsWith('@g.us')
  const products = await getAllProducts()
  //   cek admin
  if (!isGroup) return
  const admin = await isAdmin(sock, from, sender)
  if (!text.startsWith(PREFIX)) {
    //kondisi jika tag all atau ada data dalam prduk
    console.log(text);
    const product = products.find(p => text.includes(p.name))

    if (product) {
      console.log('Produk ditemukan:', product.name)
      const productDetail  = await getProductByName(product.name)

      if (!productDetail) {
        return sock.sendMessage(from, {
          text: '❌ Produk tidak ditemukan'
        })
      }

      const text = `
      📦 *Detail List ${productDetail .name}*
      ${productDetail .desk}
      
      `
      return sock.sendMessage(from, { text })
    }
    if (text.includes('all')) {
      const attrall = require(`../commands/member`)
      await attrall(sock, msg, args, admin)
    }
    //end kondisi jika tag all atau ada data dalam prduk
  }else{
    if (!text.startsWith(PREFIX)) return
    const commandName = args.shift().toLowerCase()

    try {
      const command = require(`../commands/${commandName}`)
      await command(sock, msg, args, admin)
    } catch (err) {
      // command tidak ditemukan
      console.log(err);
      
      await sock.sendMessage(from, {
        text: '❌ Command tidak dikenal. Ketik !help'
      })
    }
  }
//   console.log({
//     from,
//     isGroup,
//     text
//   })
}
