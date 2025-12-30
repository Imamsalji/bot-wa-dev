const { updateProduct } = require('../services/productService')

module.exports = async (sock, msg, args, isAdmin) => {
  const jid = msg.key.remoteJid
  if (!isAdmin) {
    return sock.sendMessage(jid, { text: '❌ Admin only' })
  }

  const data = args.join(' ').split('|')
  if (data.length < 3) {
    return sock.sendMessage(jid, {
      text: '❗ Format:\n!editproduk id|nama|\ndesk'
    })
  }

  const text = msg.message.extendedTextMessage?.text || '';

  const [id, name] = data
  console.log('edit');
  console.log(text);
  await updateProduct(id, name.trim(),text.split('\n').slice(1).join('\n'))

  await sock.sendMessage(jid, {
    text: '✅ Produk berhasil diupdate'
  })
}
