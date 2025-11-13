const socket = io("http://localhost:3000");

const msgInput = document.getElementById("message");
const chatBox = document.getElementById("chat-box");
const sendBtn = document.getElementById("send");

sendBtn.onclick = () => {
  const message = msgInput.value;
  if (message) {
    socket.emit("send-message", message);
    msgInput.value = "";
  }
};

socket.on("receive-message", (data) => {
  const p = document.createElement("p");
  p.textContent = data;
  chatBox.appendChild(p);
});
