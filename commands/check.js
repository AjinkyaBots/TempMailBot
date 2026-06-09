/*CMD
  command: check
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

var user = options.result.status;

if (user == "member" || user == "administrator" || user == "creator") {
 Bot.runCommand("/dashbkap");
} else if (user == "left") {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "⚠️ Join our channels to start using this bot.",
    show_alert: true
  });
}

