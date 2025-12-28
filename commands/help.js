module.exports = async (sock, msg) => {
  const jid = msg.key.remoteJid

  const text = `
🤖 *BOT COMMAND*
!help
Menampilkan daftar command
!member -> Memanggil parra Nigga
!open  → Buka grup
!close → Tutup grup
  `.trim()

  await sock.sendMessage(jid, { text })
}
