require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

// Crear cliente con permisos
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// Evento: cuando el bot se conecta
client.once('ready', () => {
  console.log(`✅ Bot conectado como ${client.user.tag}`);
});

// Evento: cuando alguien escribe un mensaje
client.on('messageCreate', (message) => {
  if (message.author.bot) return;

  // Comando !ping
  if (message.content === '!ping') {
    message.reply('🏓 Pong!');
  }

  // Comando !hola
  if (message.content === '!hola') {
    message.channel.send(`👋 ¡Hola ${message.author.username}!`);
  }
});

// Conectar con el token
client.login(process.env.DISCORD_TOKEN);
