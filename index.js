require('dotenv').config()
const TelegramBot = require('node-telegram-bot-api');

const token = process.env.TELEGRAM_BOT_API
const wealthApi = process.env.WEALTH_API

const bot = new TelegramBot(token, { polling: true })

bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, "Shahar nomini yuboring")
})

bot.on("message", async (msg) => {
    const chatId = msg.chat.id
    const city = msg.text

    if (city == "/start") return
    try {
        const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${wealthApi}&units=metric&lang=uz`
        const res = await fetch(apiURL)
        const data = await   res.json();
        if (data.cod == "404") {
            bot.sendMessage(chatId, " ❌ Jalap Togri Yoz ")
            return
        }
        const cityName = data.name
        const temp = Math.round(data.main.temp)
        const desc = data.weather[0].description
        const windSpeed = data.wind.speed

        const weatherInfo = `📍 *${cityName}* shahrida ob-havo:\n\n` +
            `🌡 Harorat: ${temp}°C\n` +
            `☁️ Holat: ${desc}\n` +
            `💨 Shamol tezligi: ${windSpeed} m/s`;
        bot.sendMessage(chatId, weatherInfo, { parse_mode: "Markdown" })

    } catch (error) {
        console.error("Xatolik:", error)
        bot.sendMessage(chatId, "Xatolik naxxuy ")
    }
})
