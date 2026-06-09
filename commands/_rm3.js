/*CMD
  command: /rm3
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

var paramsArr = params.split(" "); // params = "email msgid"
var email = paramsArr[0];
var msgId = paramsArr[1];

// Get stored JSON
var mailJson = User.getProperty("user_mail_json", "{}");
mailJson = JSON.parse(mailJson);

// Check if email exists
if(!mailJson[email]){
  Api.sendMessage({
    chat_id: user.telegramid,
    text: "<b>❌ Email not found</b>",
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [[{ text: "🔙 Back", callback_data: "/mymail" }]]
    }
  });
  return;
}

// Get token
var token = mailJson[email].token;

// Fetch the full mail
HTTP.get({
  url: "https://api.mail.tm/messages/" + msgId,
  headers: { Authorization: "Bearer " + token },
  success: "/onReadMailFetched " + email
});

