/*CMD
  command: /onInboxFetched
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

var data = JSON.parse(content);
var email = params; // pass the email from /chkinbox call

var messages = data["hydra:member"];

if(!messages || messages.length == 0){
  // No messages
  var buttonEmpty = [
    [{ text: "🔄 Refresh", callback_data: "/chkinbox " + email }],
    [{ text: "🔙 Back", callback_data: "/onmail " + email }]
  ];

  Api.sendMessage({
    chat_id: user.telegramid,
    text:
      "<b>📥 Inbox for:</b> <code>" + email + "</code>\n" +
      "You have no messages yet.",
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: buttonEmpty }
  });
  return;
}

// Show up to 5 recent messages
var displayMessages = messages.slice(0,5);

var text = "<b>📥 Recent 5 mails received on:</b> <code>" + email + "</code>\n\n";

for(var i = 0; i < displayMessages.length; i++){
  var msg = displayMessages[i];

  // Escape HTML characters in subject & from
  var from = msg.from && msg.from.address ? msg.from.address.replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c];}) : "(unknown)";
  var subject = msg.subject ? msg.subject.replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c];}) : "(No Subject)";
  if(subject.length > 50) subject = subject.substring(0,50) + "...";

  // Message preview
  var messageText = msg.intro ? msg.intro.replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c];}) : "(No message)";
  if(messageText.length > 200) messageText = messageText.substring(0,200) + "...";

  // If message contains HTML tags, replace with notice
  if(/<[^>]+>/.test(msg.intro)){
    messageText = "(HTML content - download to view)";
  }

  // Number each message
  var msgNumber = i + 1;

  text += "<b>[" + msgNumber + "]</b> <blockquote><b>From:</b> " + from + "\n<b>Subject:</b> " + subject + "\n<b>Message:</b> " + messageText + "</blockquote>\n--------------------\n";
}

// Add instruction
text += "\nSelect the number below to download that mail:\n";

// Build inline buttons in **one row**
var buttonRow = [];
for(var i = 0; i < displayMessages.length; i++){
  buttonRow.push({ text: "" + (i+1), callback_data: "/rm3 " + email + " " + displayMessages[i].id });
}

// Add Refresh and Back buttons in new rows
var button = [
  buttonRow,
  [{ text: "🔄 Refresh", callback_data: "/chkinbox " + email }],
  [{ text: "🔙 Back", callback_data: "/onmail " + email }]
];

// Send message
Api.sendMessage({
  chat_id: user.telegramid,
  text: text,
  parse_mode: "HTML",
  reply_markup: { inline_keyboard: button }
});

