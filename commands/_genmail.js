/*CMD
  command: /genmail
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

function randomID(length){
  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  var result = "";
  for (var i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Load stored mail JSON
var mailJson = User.getProperty("user_mail_json", "{}");
mailJson = JSON.parse(mailJson);

// Count created mails
var mailCount = Object.keys(mailJson).length;

// Check limit
if (mailCount >= 5) {
  
    
  if (request.data) {
    Api.deleteMessage({
    message_id: request.message.message_id
  });
}

  Api.sendMessage({
    chat_id: user.telegramid,
    text:
      "<b>⚠️ Mail Limit Reached</b>\n\n" +
      "You have already created <b>5 temp mails</b>.\n" +
      "Delete any existing mail to create a new one.",
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [[{ text: "🗑 Delete Mail", callback_data: "/mymail" }], [{ text: "🔙 Back", callback_data: "/dashbkap" }]]
    }
  });
  return; // stop further execution
}

if (!content) {

    HTTP.get({
    url: "https://api.mail.tm/domains",
    success: "/genmail"
  });
  return
}

let data = JSON.parse(content);

let domain = data["hydra:member"][0].domain;

var email = randomID(9) + "-asdev@"+domain+"";
var password = "as@1458S";

HTTP.post({
  url: "https://api.mail.tm/accounts",
  body: {
    address: email,
    password: password
  },
  success: "/onGenMail"
});

