/*CMD
  command: /mymail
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

// Get stored JSON
var mailJson = User.getProperty("user_mail_json", "{}"); 
mailJson = JSON.parse(mailJson);

// Get all emails
var emails = Object.keys(mailJson);

// Build inline keyboard
var button = [];

if(emails.length > 0){
  for(var i = 0; i < emails.length; i++){
    button.push([
      { text: emails[i], callback_data: "/onmail " + emails[i] }
    ]);
  }

  var messageText =
    "<b>📬 Your Temp Mail List</b>\n\n" +
    "You have <b>" + emails.length + "</b> created temp mails.\n" +
    "Select the email you want to view details or open inbox.";
} else {
  var messageText =
    "<b>📬 Your Temp Mail List</b>\n\n" +
    "You don't have any temp mails yet.\n" +
    "Create a new one to get started!";
}

// Always add Back button
button.push([{ text: "🔙 Back", callback_data: "/dashbkap" }]);

// Send message
Api.sendMessage({
  chat_id: user.telegramid,
  text: messageText,
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: button
  }
});

