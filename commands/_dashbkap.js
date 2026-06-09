/*CMD
  command: /dashbkap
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

var button = [
    [{ text: "✉️ Generate Email ", callback_data: "/genmail"  },{ text: "📁 My Mails", callback_data: "/mymail"  }],
     [{ text: "📞 Support ", url: "https://t.me/norepublic"  }]
]
Api.sendMessage({
    chat_id: user.telegramid,
    text:
     "<b>📨 Welcome to TempMail Dashboard.</b>\n\nManage everything from here. Create a fresh temporary email, check your inbox, and stay fully anonymous while receiving any mails or OTPs inside Telegram.\n\n<i>Temp mails work instantly. Use the generated address on any website or app to receive messages here.</i>\n\n<b>✉️ Generate Email:</b>\n<i><u>Tap the button below to create your new temporary email address.</u></i>\n\n<b>📁 My Mails:</b> \n<i><u>View all your active temp emails and access their inbox anytime.</u></i>\n\n<u>Everything you need is just one tap away; start using your temp mail now.</u>",
    parse_mode: "HTML",
    reply_markup: {
        inline_keyboard: button
    },
    disable_web_page_preview: true
  })
  
