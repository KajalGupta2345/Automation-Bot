require('dotenv').config();
const { Client, GatewayIntentBits } = require("discord.js");
const { GoogleGenAI } = require('@google/genai');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

const ai = new GoogleGenAI({});

async function generateContent(prompt) {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt
    });
    return response.text;
}

async function generateImages(prompt) {

    const response = await ai.models.generateImages({
        model: "imagen-4.0-generate-001",
        contents: prompt

    });
    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            const buffer = Buffer.from(part.inlineData.data, "base64");
            return buffer;
        }
    }

}

    client.once("ready", () => {
        console.log("Bot is ready!");
    });

    client.on("messageCreate", async (message) => {
        // console.log(`message received: ${message.content}`);
        // message.reply("Hello! How can I assist you today?");
        // const attachments = message.attachments;    
        // attachments.forEach((attachment)=>{
        //     console.log(attachment.url); 
        // });
        const isBot = message.author.bot;
        if (isBot) return;
        const response = await generateContent(message.content);
        message.reply(response);

        // const responseImages = await generateImages(message.content);
        // console.log(responseImages);
    


    });

    client.login(process.env.DISCORD_BOT_TOKEN);