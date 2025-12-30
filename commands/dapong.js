module.exports = async (sock, msg) => {
  const jid = msg.key.remoteJid

  const text = `
Dapong adalah anak dari Bapa Aboey, sebuah fakta yang tidak mengubah dunia, tapi cukup membingungkan ilmuwan keluarga hingga sekarang.
  `.trim()

  await sock.sendMessage(jid, { text })
}
