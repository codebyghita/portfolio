"use client";
import { useState } from "react";

type Message = { role: string; text: string };
type Lang = "en" | "fr";

const CHAT_COPY = {
  en: {
    status: "Ghita's AI Assistant · online",
    welcome:
      "Hi! Ask me anything about Ghita Essafi—her projects, her stack, or her availability.",
    suggestions: [
      "Who is Ghita?",
      "What are her best projects?",
      "Is she open to work?",
    ],
    placeholder: "Type a message...",
    send: "Send",
    thinking: "thinking...",
    errors: {
      offline: "No internet connection—check your network and try again.",
      timeout: "Connection is too slow right now—please try again.",
      network: "Connection error—could not reach the server. Try again.",
      rateLimit: "Too many requests—wait a few seconds and try again.",
      server: "Server error—please try again in a moment.",
    },
  },
  fr: {
    status: "Assistant IA de Ghita · en ligne",
    welcome:
      "Bonjour ! Posez-moi vos questions sur Ghita Essafi : ses projets, ses compétences ou sa disponibilité.",
    suggestions: [
      "Qui est Ghita ?",
      "Quels sont ses meilleurs projets ?",
      "Est-elle disponible pour un poste ?",
    ],
    placeholder: "Écrivez un message...",
    send: "Envoyer",
    thinking: "réflexion...",
    errors: {
      offline: "Pas de connexion internet—vérifiez votre réseau et réessayez.",
      timeout: "La connexion est trop lente pour le moment—veuillez réessayer.",
      network: "Problème de connexion—impossible de joindre le serveur.",
      rateLimit: "Trop de requêtes—attendez quelques secondes et réessayez.",
      server: "Erreur du serveur—veuillez réessayer dans un instant.",
    },
  },
};

export default function Chat({ lang = "en" }: { lang?: Lang }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const t = CHAT_COPY[lang];

  async function sendMessage(textToSend: string) {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setLoading(true);
    const newMessages = [...messages, { role: "user", text: trimmed }];
    setMessages(newMessages);
    setMessage("");

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setMessages([...newMessages, { role: "model", text: t.errors.offline }]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
        signal: controller.signal,
      });

      if (!res.ok) {
        if (res.status === 429) {
          throw new Error("RATE_LIMIT");
        }
        if (res.status === 503) {
          throw new Error("NETWORK_ERROR");
        }
        throw new Error("SERVER_ERROR");
      }

      const data = await res.json();
      setMessages([...newMessages, { role: "model", text: data.reply }]);
    } catch (error) {
      let errorText = t.errors.server;

      if (error instanceof DOMException && error.name === "AbortError") {
        errorText = t.errors.timeout;
      } else if (
        error instanceof TypeError ||
        (error instanceof Error && error.message === "NETWORK_ERROR")
      ) {
        errorText = t.errors.network;
      } else if (error instanceof Error && error.message === "RATE_LIMIT") {
        errorText = t.errors.rateLimit;
      }

      setMessages([...newMessages, { role: "model", text: errorText }]);
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-pink-300/20 bg-[#16121A]/90 shadow-[0_0_40px_rgba(244,114,182,0.08)]">
      {/* Window header */}
      <div className="flex items-center justify-between border-b border-pink-300/15 px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#E11D48]" />
          <span className="h-3 w-3 rounded-full bg-[#F472B6]" />
          <span className="h-3 w-3 rounded-full bg-[#FBCFE8]" />
        </div>
        <span className="inline-flex items-center gap-2 text-xs font-medium text-pink-200/80">
          <span className="h-2 w-2 rounded-full bg-[#34D399]" />
          {t.status}
        </span>
      </div>

      {/* Messages area */}
      <div className="max-h-[380px] space-y-4 overflow-y-auto p-6">
        <div className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm border border-pink-300/15 bg-[#1F1926] px-4 py-3 text-sm leading-relaxed text-pink-50">
          {t.welcome}
        </div>

        {messages.map((m, i) => (
          <div
            key={i}
            className={
              m.role === "user"
                ? "ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-sm bg-gradient-to-r from-[#E11D48] to-[#F472B6] px-4 py-3 text-sm leading-relaxed text-white shadow-sm"
                : "w-fit max-w-[85%] rounded-2xl rounded-tl-sm border border-pink-300/15 bg-[#1F1926] px-4 py-3 text-sm leading-relaxed text-pink-50"
            }
          >
            {m.text}
          </div>
        ))}

        {loading && (
          <div className="w-fit rounded-2xl rounded-tl-sm border border-pink-300/15 bg-[#1F1926] px-4 py-3 text-xs text-pink-200/70">
            {t.thinking}
          </div>
        )}
      </div>

      {/* Suggestions + input */}
      <div className="space-y-3 border-t border-pink-300/15 bg-[#120E16]/60 p-4 sm:p-5">
        <div className="flex flex-wrap gap-2">
          {t.suggestions.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendMessage(q)}
              disabled={loading}
              className="rounded-full border border-pink-300/20 bg-[#1F1926] px-3.5 py-1.5 text-xs text-pink-200/90 transition-all duration-150 hover:border-[#F472B6] hover:bg-pink-500/10 hover:text-white disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage(message);
            }}
            placeholder={t.placeholder}
            className="flex-1 rounded-2xl border border-pink-300/20 bg-[#0B0B0F] px-4 py-2.5 text-sm text-white placeholder:text-zinc-400 transition-colors duration-150 focus:border-[#F472B6] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => sendMessage(message)}
            disabled={loading || message.trim() === ""}
            className="rounded-2xl bg-gradient-to-r from-[#E11D48] to-[#F472B6] px-5 py-2.5 text-sm font-medium text-white transition-opacity duration-150 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {t.send}
          </button>
        </div>
      </div>
    </div>
  );
}
