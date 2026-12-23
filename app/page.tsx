"use client";
import { useState } from "react";

type Message = { role: string; text: string };

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  async function handleSend() {
    setLoading(true);
    const newMessages = [...messages, { role: "user", text: message }];
    setMessages(newMessages);
    setMessage("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });
      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      setMessages([...newMessages, { role: "model", text: data.reply }]);
    } catch (error) {
      console.log(error);
      return Response.json({error:String(error)}, {status:500});
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <input
        className="border border-gray-400 px-2 py-1"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button
        className="border border-gray-400 px-2 py-1"
        onClick={handleSend}
        disabled={loading || message === ""}
      >
        Send
      </button>

      {messages.map((m, i) => (
        <p key={i}>{m.role}: {m.text}</p>
      ))}
      {loading && <p>thinking...</p>}
    </div>
  );
}