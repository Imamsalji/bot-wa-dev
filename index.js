const connectBot = require('./bot')
const messageHandler = require('./handlers/messageHandler')

async function start() {
  const sock = await connectBot()

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    const msg = messages[0]
    await messageHandler(sock, msg, type)
  })
}

start()
