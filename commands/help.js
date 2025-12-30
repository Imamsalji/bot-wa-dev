module.exports = async (sock, msg) => {
  const jid = msg.key.remoteJid

  const text = `
🤖 *BOT COMMAND*
Menampilkan Daftar Command!!!
!member -> Memanggil parra Nigga
!open  → Buka grup
!close → Tutup grup
!produk → Tampilkan Produk
!setProduk → Setting Produk <add,edit dan delete Produk>
  `.trim()

  await sock.sendMessage(jid, { text })
}
