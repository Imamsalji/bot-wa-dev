const { addProduct } = require('../services/productService')

module.exports = async (sock, msg, args, isAdmin) => {
  const jid = msg.key.remoteJid
  if (!isAdmin) {
    return sock.sendMessage(jid, { text: '❌ Admin only' })
  }
  console.log('args');
  console.log(args);

  const data = args.join(' ').split('|')
  if (data.length < 2) {
    return sock.sendMessage(jid, {
      text: '❗ Format:\n!addproduk nama|\n deskripsi'
    })
  }
  
  // console.log('data');
  // console.log(data);
  const [name,desk] = data
  //

  const text = msg.message.extendedTextMessage?.text || '';
  // console.log('msg');
  // console.log(text.split('\n').slice(1).join('\n'));
  // console.log('desk.trim()');
  // console.log(desk.trim());
  
  await addProduct(name.trim(),text.split('\n').slice(1).join('\n'))

  await sock.sendMessage(jid, {
    text: '✅ Produk berhasil ditambahkan'
  })
}
