/*CMD
  command: /onGenMail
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

var data = JSON.parse(content);


if(data["hydra:description"] || data.error){
 var button = [
    [{ text: "🚨 Report Issue", url: "https://t.me/norepublic"  }]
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
  return;
}


var email = data.address;
var password = "as@1458S";


HTTP.post({
  url: "https://api.mail.tm/token",
  body: {
    address: email,
    password: password
  },
  success: "/onTokenCreate "+email
});



