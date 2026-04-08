const { Client, GatewayIntentBits } = require('discord.js');
const { token, channelId } = require('./config');
const fetchResponse = require('./handler');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
});

client.once('clientReady', () => {
    console.log(`${client.user.username} is online !`);
});

/**
 * Handles incoming messages.
 * Ignores bots and messages outside the configured channel.
 * Forwards user message to the backend and replies with the response.
 */
client.on('messageCreate', async (message) => {
    if (message.author.bot) return;
    if (message.channel.id !== channelId) return;

    await message.channel.sendTyping();

    try {
        const reply = await fetchResponse(message.content, message.author.id);
        await message.reply(reply);
    } catch (err) {
        console.error(err);
        await message.reply("Désolé, je suis indisponible pour l'instant.");
    }
});

client.login(token);