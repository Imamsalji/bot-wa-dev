module.exports = async (sock, msg) => {
  const jid = msg.key.remoteJid

  const metadata = await sock.groupMetadata(jid)

//   const members = metadata.participants
//     .map((m, i) => `${i + 1}. @${m.id.split('@')[0]}`)
//     .join('\n')

  await sock.sendMessage(jid, {
    text: `👥 Avanger Assemble!!!! Call Nigga `,
    mentions: metadata.participants.map(m => m.id)
  })
}
