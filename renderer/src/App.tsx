import React, { useState } from "react";
import "./style.css";

async function fetchGemini(prompt: string): Promise<string> {
  try {
    const overlay = (window as any).overlay;

    if (overlay?.send) {
      const result = await overlay.send(prompt);
      return typeof result === "string" ? result : JSON.stringify(result);
    }

    return "Canal overlay não disponível.";
  } catch (err) {
    console.error("Erro ao chamar o Gemini:", err);
    return "Erro ao falar com o Gemini.";
  }
}

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isBubble, setIsBubble] = useState(false);

  async function send() {
    const user = { role: "user", text: input };
    setMessages(m => [...m, user]);
    setInput("");

    const res = await fetchGemini(input);

    setMessages(m => [...m, { role: "ai", text: res }]);
  }

  function toggleBubble() {
    setIsBubble(v => !v);
    const overlay = (window as any).overlay;
    overlay?.toggleBubble?.();
  }

  if (isBubble) {
    return (
      <div className="bubble" onClick={toggleBubble}>
        <div className="bubble-face" />
      </div>
    );
  }

  return (
    <div className="hud">
      <div className="header">
        <span>JARVIS</span>
        <button className="minimize-btn" onClick={toggleBubble}>
          ⭕
        </button>
      </div>

      <div className="chat">
        {messages.map((m, i) => (
          <div key={i} className={m.role}>{m.text}</div>
        ))}
      </div>

      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === "Enter" && send()}
        placeholder="Ask..."
      />
    </div>
  );
}
