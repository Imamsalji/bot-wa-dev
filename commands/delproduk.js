const { deleteProduct } = require('../services/productService')

module.exports = async (sock, msg, args, isAdmin) => {
  const jid = msg.key.remoteJid
  if (!isAdmin) {
    return sock.sendMessage(jid, { text: '❌ Admin only' })
  }

  const id = args[0]
  if (!id) {
    return sock.sendMessage(jid, {
      text: '❗ Format:\n!delproduk id'
    })
  }

  await deleteProduct(id)

  await sock.sendMessage(jid, {
    text: '🗑️ Produk berhasil dihapus'
  })
}
