const { getSettingByName } = require('../services/productService')

module.exports = async (sock, msg) => {
  const jid = msg.key.remoteJid
  const command = await getSettingByName('member')

  const metadata = await sock.groupMetadata(jid)

//   const members = metadata.participants
//     .map((m, i) => `${i + 1}. @${m.id.split('@')[0]}`)
//     .join('\n')

  await sock.sendMessage(jid, {
    text: command.desk,
    mentions: metadata.participants.map(m => m.id)
  })
}
