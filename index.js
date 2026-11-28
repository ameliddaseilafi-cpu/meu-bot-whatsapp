const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const DONO = (process.env.DONO || '').replace(/\D/g, '');

const bot = new Client({
    authStrategy: new LocalAuth()
});

bot.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

bot.on('ready', () => {
    console.log('BOT CONECTADO!');
});

bot.on('message', async msg => {
    if (!DONO) return;

    if (msg.from.split('@')[0] !== DONO) return;

    if (msg.body === '!oi') {
        await msg.reply('🤖 Bot funcionando!');
    }
});

bot.initialize();
