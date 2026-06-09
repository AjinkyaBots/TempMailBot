/*CMD
  command: /onReadMailFetched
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


var email = params

var data = JSON.parse(content);

// BUILD RAW TEXT CONTENT
var from = data.from && data.from.address ? data.from.address : "(Unknown)";
var subject = data.subject || "(No Subject)";

// Get full message body
var body = "";

// Prefer HTML if available
if (data.text) {
  body = data.text
} else if (data.html && data.html.length > 0) {
  body = data.html.join("\n\n");
} else {
  body = "(No Content)";
}

// Build full TXT content
var finalText =
  "From: " + from + "\n" +
  "Subject: " + subject + "\n" +
  "----------------------------------------\n\n" +
  body;

HTTP.post({
  url: "https://paste.rs",
  headers: { "Content-Type": "text/plain" },
  body: body,
  success: "/opc3 " + email,
});

