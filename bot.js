const TelegramBot = require("node-telegram-bot-api");
const yts = require("yt-search");

const TOKEN = "7964379250:AAECKcNdQ_ucWb7BVPyeoA8Q6wMBUiLkkMU";

const bot = new TelegramBot(TOKEN, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    "🎵 Welcome to Song Bot!\n\nUse:\n/song <song name>\n\nExample:\n/song tum hi ho"
  );
});

bot.onText(/\/song (.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const query = match[1];

  bot.sendMessage(chatId, `🔍 Searching for: *${query}*`, {
    parse_mode: "Markdown"
  });

  try {
    const result = await yts(query);

    if (!result.videos.length) {
      return bot.sendMessage(chatId, "❌ No song found.");
    }

    const video = result.videos[0];

    const text =
`🎶 *${video.title}*
⏱ Duration: ${video.timestamp}
👁 Views: ${video.views}

▶️ Watch / Listen:
${video.url}`;

    bot.sendMessage(chatId, text, { parse_mode: "Markdown" });

  } catch (err) {
    console.error(err);
    bot.sendMessage(chatId, "❌ Error searching song.");
  }
});

console.log("🎵 Song Bot running safely...");
