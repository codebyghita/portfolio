"use client";
import { useState } from "react";

type Message = { role: string; text: string };
type Lang = "en" | "fr";

const CHAT_COPY = {
  en: {
    status: "AI Assistant · online",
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
      tooLong: "Please keep your message under 500 characters.",
      tooManyMessages:
        "Conversation limit reached—refresh the page to start a new chat.",
      server: "Server error—please try again in a moment.",
    },
  },
  fr: {
    status: "Assistant IA · en ligne",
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
      tooLong: "Veuillez limiter votre message à 500 caractères.",
      tooManyMessages:
        "Limite de conversation atteinte—actualisez la page pour recommencer.",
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
        if (res.status === 400) {
          const errData = await res.json().catch(() => ({}));
          if (errData.error === "MESSAGE_TOO_LONG") {
            throw new Error("MESSAGE_TOO_LONG");
          }
          if (errData.error === "TOO_MANY_MESSAGES") {
            throw new Error("TOO_MANY_MESSAGES");
          }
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
      } else if (
        error instanceof Error &&
        error.message === "MESSAGE_TOO_LONG"
      ) {
        errorText = t.errors.tooLong;
      } else if (
        error instanceof Error &&
        error.message === "TOO_MANY_MESSAGES"
      ) {
        errorText = t.errors.tooManyMessages;
      }

      setMessages([...newMessages, { role: "model", text: errorText }]);
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  }

  return (
    <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#27272A] bg-[#111114]">
      {/* Window header */}
      <div className="flex items-center justify-between border-b border-[#27272A] px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E11D48]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FBCFE8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27272A]" />
        </div>
        <span className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400">
          <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
          {t.status}
        </span>
      </div>

      {/* Messages area */}
      <div className="max-h-[280px] flex-1 space-y-3 overflow-y-auto p-4 sm:max-h-[320px] sm:p-5">
        <div className="w-fit max-w-[88%] rounded-2xl rounded-tl-sm border border-[#27272A] bg-[#18181B] px-3.5 py-2.5 text-sm leading-relaxed text-zinc-100">
          {t.welcome}
        </div>

        {messages.map((m, i) => (
          <div
            key={i}
            className={
              m.role === "user"
                ? "ml-auto w-fit max-w-[88%] rounded-2xl rounded-tr-sm bg-[#E11D48] px-3.5 py-2.5 text-sm leading-relaxed text-white"
                : "w-fit max-w-[88%] rounded-2xl rounded-tl-sm border border-[#27272A] bg-[#18181B] px-3.5 py-2.5 text-sm leading-relaxed text-zinc-100"
            }
          >
            {m.text}
          </div>
        ))}

        {loading && (
          <div className="w-fit rounded-2xl rounded-tl-sm border border-[#27272A] bg-[#18181B] px-3.5 py-2 font-mono text-xs text-[#FBCFE8]">
            {t.thinking}
          </div>
        )}
      </div>

      {/* Suggestions + input */}
      <div className="space-y-2.5 border-t border-[#27272A] bg-[#0D0D10] p-3.5 sm:p-4">
        <div className="flex flex-wrap gap-1.5">
          {t.suggestions.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendMessage(q)}
              disabled={loading}
              className="rounded-full border border-[#27272A] bg-[#18181B] px-3 py-1 text-xs text-zinc-300 transition-colors hover:border-[#FBCFE8]/60 hover:text-[#FBCFE8] disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            maxLength={500}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage(message);
            }}
            placeholder={t.placeholder}
            className="min-w-0 flex-1 rounded-xl border border-[#27272A] bg-[#09090B] px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#FBCFE8] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => sendMessage(message)}
            disabled={loading || message.trim() === ""}
            className="shrink-0 rounded-xl bg-[#E11D48] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#be123c] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {t.send}
          </button>
        </div>
      </div>
    </div>
  );
}
