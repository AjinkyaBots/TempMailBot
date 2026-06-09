/*CMD
  command: !
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var button = [
    [{ text: "🚨 Report Issue", url: "https://t.me/NoRepublic"  }]
]
Api.sendMessage({
    chat_id: user.telegramid,
    text:
      "<b>⚠️ Error!</b>\n\n<u>Maybe some technical issue has occurred in the bot. Please report an issue to the bot owner.</u>",
    parse_mode: "HTML",
    reply_markup: {
        inline_keyboard: button
    },
    disable_web_page_preview: true
  })
