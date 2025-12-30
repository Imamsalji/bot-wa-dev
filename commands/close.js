const { getSettingByName } = require('../services/productService')
module.exports = async (sock, msg, args, isAdmin) => {
  const jid = msg.key.remoteJid
  const command = await getSettingByName('close')

  if (!jid.endsWith('@g.us')) {
    return sock.sendMessage(jid, {
      text: '❌ Command ini hanya untuk grup'
    })
  }

  if (!isAdmin) {
    return sock.sendMessage(jid, {
      text: '❌ Hanya admin yang bisa menutup grup'
    })
  }

  try {
    await sock.groupSettingUpdate(jid, 'announcement')

    await sock.sendMessage(jid, {
      text: '🔒 Grup ditutup\n' + command.desk
    })
  } catch (err) {
    await sock.sendMessage(jid, {
      text: '❌ Gagal menutup grup'
    })
  }
}
