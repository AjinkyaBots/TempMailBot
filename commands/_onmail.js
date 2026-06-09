/*CMD
  command: /onmail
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

// Get email from params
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

// Get token for this email
var token = mailJson[email].token;

// Build inline keyboard
var button = [
  [
    { text: "📥 Inbox", callback_data: "/chkinbox " + email }
  ,
  
    { text: "🗑 Delete", callback_data: "/delmail " + email }
  ],
  [
    { text: "🔙 Back", callback_data: "/mymail" }
  ]
];

// Send message
Api.sendMessage({
  chat_id: user.telegramid,
  text:
    "<b>📧 Temp Mail Details</b>\n\n" +
    "<u>Email Address:</u>\n<code>" + email + "</code>",
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: button
  }
});

