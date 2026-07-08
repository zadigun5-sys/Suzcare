import React, { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

type Message = {
  sender: "bot" | "user";
  text: string;
};

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: "bot", text: "Hi! Ask me anything about sizing or commissions!" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages([
      ...messages,
      { sender: "user", text: input },
      {
        sender: "bot",
        text: "Thank you for your question! Our styling team will look into it.",
      },
    ]);
    setInput("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="w-80 h-[400px] bg-background border shadow-2xl flex flex-col mb-4 rounded-lg overflow-hidden">
          <div className="bg-primary text-primary-foreground px-4 py-3 flex justify-between items-center">
            <span className="text-xs uppercase font-medium tracking-wider">Suzcare Assistant</span>
            <button onClick={() => setIsOpen(false)}>
              <X size={18} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`px-3 py-1.5 rounded-md ${
                    m.sender === "user" ? "bg-primary text-primary-foreground" : "bg-secondary"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="p-2 border-t flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 h-8 px-2 border rounded text-sm bg-transparent"
            />
            <button type="submit" className="px-3 bg-primary text-primary-foreground rounded text-xs">
              <Send size={14} />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-primary text-primary-foreground shadow-xl flex items-center justify-center rounded-full hover:scale-105 transition-transform"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
}
