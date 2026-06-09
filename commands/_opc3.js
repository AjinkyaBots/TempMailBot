/*CMD
  command: /opc3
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

var email = params
var pasteUrl = content.trim(); // paste.rs returns plain URL

Api.sendMessage({
  chat_id: user.telegramid,
  text:
    "<b>📥 Email Exported Successfully</b>\n"+
"<i>Tap the button below to open and read the email.</i>",
  parse_mode: "HTML",
  disable_web_page_preview: false,
  reply_markup: {
    inline_keyboard: [
     [{ text: "📄 Read Mail", web_app: {url: pasteUrl }}],
      [{ text: "🔙 Back", callback_data: "/chkinbox " + email }]
    ]
  }
});

