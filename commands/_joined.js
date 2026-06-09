/*CMD
  command: /joined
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

let channel = "@asxdev";  // Use single channel

let id = user.telegramid;

Api.getChatMember({
  chat_id: channel,
  user_id: id,
  on_result: "check"
});

