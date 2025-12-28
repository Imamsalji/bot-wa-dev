module.exports = async (sock, msg, args, isAdmin) => {
  const jid = msg.key.remoteJid

  if (!jid.endsWith('@g.us')) {
    return sock.sendMessage(jid, {
      text: '❌ Command ini hanya untuk grup'
    })
  }

  if (!isAdmin) {
    return sock.sendMessage(jid, {
      text: '❌ Hanya admin yang bisa membuka grup'
    })
  }

  try {
    await sock.groupSettingUpdate(jid, 'not_announcement')

    await sock.sendMessage(jid, {
      text: '🔓 Grup dibuka\nSemua member bisa mengirim pesan'
    })
  } catch (err) {
    await sock.sendMessage(jid, {
      text: '❌ Gagal membuka grup'
    })
  }
}
