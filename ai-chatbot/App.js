import React, { useState } from "react";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([{ text: "Hi! Ask me anything 🤖", sender: "bot" }]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input) return;

    const userMessage = { text: input, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // GET YOUR OWN API KEY from OpenAI
    // Example fetch call (commented out)
    /*
    const response = await fetch("https://api.openai.com/v1/engines/text-davinci-003/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer YOUR_API_KEY"
      },
      body: JSON.stringify({
        prompt: input,
        max_tokens: 50
      })
    });
    const data = await response.json();
    const botMessage = { text: data.choices[0].text, sender: "bot" };
    */

    // TEMP BOT RESPONSE (for demo without API)
    const botMessage = { text: "This is a demo response. Replace with API call.", sender: "bot" };

    setMessages((prev) => [...prev, botMessage]);
  };

  return (
    <div className="container">
      <h1>AI Chatbot</h1>
      <div className="chatbox">
        {messages.map((msg, index) => (
          <div key={index} className={msg.sender}>
            {msg.text}
          </div>
        ))}
      </div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your message..."
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;
