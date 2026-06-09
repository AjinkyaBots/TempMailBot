/*CMD
  command: /suredel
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

var email = params; // email to delete

// Load stored mail JSON
var mailJson = User.getProperty("user_mail_json", "{}");
mailJson = JSON.parse(mailJson);

// Check if email exists
if (!mailJson[email]) {
  Api.sendMessage({
    chat_id: user.telegramid,
    text:
      "<b>⚠️ Mail Not Found</b>\nThe selected email does not exist in your list.",
    parse_mode: "HTML",
      reply_markup: {
    inline_keyboard: [
      [{ text: "🔙 Back", callback_data: "/mymail" }]
    ]
  }
  });
  return;
}

// Delete email entry
delete mailJson[email];

// Save updated JSON
User.setProperty("user_mail_json", JSON.stringify(mailJson), "string");

// Confirmation message
Api.sendMessage({
  chat_id: user.telegramid,
  text:
    "<b>🗑️ Mail Deleted Successfully</b>\n\n" +
    "Email <code>" + email + "</code> has been removed from your list.",
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: [
      [{ text: "🔙 Back", callback_data: "/mymail" }]
    ]
  }
});

