/*CMD
  command: /delmail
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
    [{ text: "Yes, Delete.", callback_data: "/suredel "+ params  }],
     [{ text: "🔙 Back", callback_data: "/onmail "+params  }]
]
Api.sendMessage({
    chat_id: user.telegramid,
    text:
     "<b>⁉️ Are you sure you want to delete email:</b> <u>"+params+"</u>",
    parse_mode: "HTML",
    reply_markup: {
        inline_keyboard: button
    },
    disable_web_page_preview: true
  })
  
