/*CMD
  command: /start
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
    [{ text: "🔗 Join Channel", url: "https://t.me/asxdev"  },{ text: "🔗 Join Channel", url: "https://t.me/kids_coder"  }],
    [{ text: "✅ Joined", callback_data: "/joined"  }]
]
Api.sendMessage({
    chat_id: user.telegramid,
    text: "<b>📨 TempMail AS Bot</b>\n\n📄 Create instant <b>Temporary Emails</b> and receive <b>OTPs, Verification Mails, Messages</b> directly inside Telegram.\n\n<b>🕶️ Stay Anonymous:</b>\n<u>Keep your identity private with disposable emails for any signup or one-time use.</u>\n\n<b>➡️ Join our channels to start using this bot.</b>",
    parse_mode: "HTML",
    reply_markup: {
        inline_keyboard: button
    },
    disable_web_page_preview: true
  })
  
  
var newUser = User.getProperty("newUser");

if (!newUser) {
  User.setProperty("newUser", "Yes", "string");

  var admin = 7969640350
  var userName = user.first_name;
  var username = "@" + user.username;
  var userID = user.telegramid;
  var userLink = "<a href='tg://user?id=" + userID + "'>" + userName + "</a>";
  var status = Libs.ResourcesLib.anotherChatRes("status", "global");

  status.add(1);

  var adminText =
    "<b>🆕 New User Notification 🆕\n\n👩‍💻 Name : " +
    userName +
    "\n👉 Username : " +
    username +
    "\n🔗 User Link : " +
    userLink +
    "\n🆔 User ID :</b> <code>" +
    userID +
    "</code>\n\n<b>📊 Total Users :</b> <code>" +
    status.value() +
    "</code>";

  Api.sendMessage({
    chat_id: admin,
    text: adminText,
    parse_mode: "html"
  });
}
