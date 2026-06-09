/*CMD
  command: /chkinbox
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

 if (request.data) {
    Api.deleteMessage({
    message_id: request.message.message_id
  });
}

var email = params;

// Get stored JSON
var mailJson = User.getProperty("user_mail_json", "{}");
mailJson = JSON.parse(mailJson);

// Check if email exists
if(!mailJson[email]){
  Api.sendMessage({
    chat_id: user.telegramid,
    text: "<b>❌ Email not found</b>\nIt may have been deleted.",
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [[{ text: "🔙 Back", callback_data: "/mymail" }]]
    }
  });
  return;
}

// Get token
var token = mailJson[email].token;

// Fetch inbox from mail.tm
HTTP.get({
  url: "https://api.mail.tm/messages",
  headers: {
    Authorization: "Bearer " + token
  },
  success: "/onInboxFetched "+ email
});

