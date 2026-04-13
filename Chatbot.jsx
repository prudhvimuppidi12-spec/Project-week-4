import { useState } from "react";
import "./Chatbot.css";

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi 👋 How can I help you?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input) return;

    const newMessages = [...messages, { text: input, sender: "user" }];
    setMessages(newMessages);

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: input })
      });

      const data = await res.json();

      setMessages([...newMessages, { text: data.reply, sender: "bot" }]);

    } catch (err) {
      setMessages([...newMessages, { text: "Error connecting to AI 😢", sender: "bot" }]);
    }

    setInput("");
  };

  return (
    <>
      {/* 💬 Floating Button */}
      <button className="chat-toggle" onClick={() => setOpen(!open)}>
        💬
      </button>

      {/* 💬 Chat Window */}
      {open && (
        <div className="chatbox">
          <div className="chat-header">Chat Support</div>

          <div className="chat-body">
            {messages.map((msg, i) => (
              <p key={i} className={msg.sender}>
                {msg.text}
              </p>
            ))}
          </div>

          <div className="chat-footer">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type message..."
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;