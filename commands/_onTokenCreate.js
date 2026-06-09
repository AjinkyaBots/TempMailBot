/*CMD
  command: /onTokenCreate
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

var tokenData = JSON.parse(content);

// Check for errors
if(tokenData.error || !tokenData.token){
var button = [
    [{ text: "🚨 Report Issue", url: "https://t.me/asxdevbot"  }]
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

// Get email & token
var email = params;
var token = tokenData.token;

// Get existing mail JSON property
var mailJson = User.getProperty("user_mail_json", "{}"); // default empty JSON
mailJson = JSON.parse(mailJson);

// Add / Update this email and token
mailJson[email] = {
  token: token
};

// Save updated JSON back to user prop
User.setProperty("user_mail_json", JSON.stringify(mailJson), "string");

// UI Buttons
var button = [
  [{ text: "📄 Open Inbox", callback_data: "/chkinbox "+ email }],
  [{ text: "🔙 Back", callback_data: "/dashbkap" }]
];

// Send success message
Api.sendMessage({
  chat_id: user.telegramid,
  text:
    "<b>✅ Your Temp Mail Created Successfully.</b>\n\n" +
    "<u>📧 Email:</u>\n<code>"+email+"</code>",
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: button
  }
});

