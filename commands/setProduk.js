module.exports = async (sock, msg, args, isAdmin) => {
  const jid = msg.key.remoteJid
  if (!isAdmin) {
    return sock.sendMessage(jid, {
      text: '❌ Hanya admin yang bisa membuka grup'
    })
  }
  const text = `
🤖 *Setting Produk Nigga*
!addproduk -> add produk baru format:\n \`\`\` !addproduk nama|\nDeskripsi \`\`\`
!addproduk -> Edit Produk format:\n \`\`\` !editproduk id|nama|\nDeskripsi \`\`\`
!delproduk -> Delete Produk format:\n \`\`\` !delproduk id \`\`\`
  `.trim()

  await sock.sendMessage(jid, { text })
}
