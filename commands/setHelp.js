const { updateSetting} = require('../services/productService')
module.exports = async (sock, msg, args, isAdmin) => {
  const jid = msg.key.remoteJid
  if (!isAdmin) {
    return sock.sendMessage(jid, { text: '❌ Admin only' })
  }

  const data = args.join(' ').split('|')
  if (data.length < 2) {
    return sock.sendMessage(jid, {
      text: '❗ Format:\n!setHelp commandName|\ndesk'
    })
  }

  const text = msg.message.extendedTextMessage?.text || '';

  const [command, desk] = data
  console.log('text');
  console.log(text);
  console.log('desk');
  console.log(desk);
  await updateSetting( command.trim(),text.split('\n').slice(1).join('\n'))

  await sock.sendMessage(jid, {
    text: `✅ Command ${command.trim()} berhasil diupdate`
  })
}
