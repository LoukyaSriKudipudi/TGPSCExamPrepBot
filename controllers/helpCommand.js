const bot = require("../../loukyasribot/utils/telegramBot");
const Chat = require("../../loukyasribot/models/chats");

bot.command("help", async (ctx) => {
  const chatId = ctx.chat.id;
  const topicId = ctx.message.message_thread_id;

  const helpMessage = `
🤖 *Available Commands*:

/startfacts  
_Enable fact and quizzes broadcasts in this chat_

/stopfacts  
_Disable fact and quizzes broadcasts in this chat_

/settopic
_Set topic for fact and quizzes broadcasts_

/developer  
_Show developer information_

/help  
_Show this help message._
`;

  await bot.telegram.sendMessage(chatId, helpMessage, {
    ...(topicId ? { message_thread_id: topicId } : {}),
    parse_mode: "Markdown",
  });
});
