const getMessageText = require('../utils/messageParser')
const { isAdmin } = require('../utils/groupHelper')

const processedMessages = new Set()
const PREFIX = '!'

module.exports = async (sock, msg, type) => {
  if (type !== 'notify') return
  if (!msg.message) return
  if (msg.key.fromMe) return
  const messageId = msg.key.id
  const from = msg.key.remoteJid
  const sender = msg.key.participant

  if (processedMessages.has(messageId)) return

  processedMessages.add(messageId)
  setTimeout(() => processedMessages.delete(messageId), 60_000)

  const text = getMessageText(msg)
  if (!text) return
  if (!text.startsWith(PREFIX)) return

  const isGroup = from.endsWith('@g.us')
  if (!isGroup) return
  const args = text.slice(1).trim().split(/\s+/)
  const commandName = args.shift().toLowerCase()

  //   cek admin
  const admin = await isAdmin(sock, from, sender)

  try {
    const command = require(`../commands/${commandName}`)
    await command(sock, msg, args, admin)
  } catch (err) {
    // command tidak ditemukan
    await sock.sendMessage(from, {
      text: '❌ Command tidak dikenal. Ketik !help'
    })
  }
//   console.log({
//     from,
//     isGroup,
//     text
//   })
}
