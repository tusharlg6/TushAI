async function sendMessage() {
  const userInput = document.getElementById("user-input");
  const message = userInput.value.trim();
  if (!message) return;

  const chatBox = document.getElementById("chat-box");

  // Show user message
  const userDiv = document.createElement("div");
  userDiv.className = "chat-message user-message";
  userDiv.innerText = message;
  chatBox.appendChild(userDiv);

  userInput.value = "";

  // Send to Flask
  const response = await fetch("/get", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ message })
  });
  const data = await response.json();

  // Show bot reply
  const botDiv = document.createElement("div");
  botDiv.className = "chat-message bot-message";
  botDiv.innerText = data.reply;
  chatBox.appendChild(botDiv);

  chatBox.scrollTop = chatBox.scrollHeight;
}
