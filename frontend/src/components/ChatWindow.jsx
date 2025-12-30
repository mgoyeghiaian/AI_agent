import { useEffect, useRef, useState } from "react";
import { api } from "../api/client";

function parseAssistantContent(raw) {
  const s = String(raw || "");
  const thinkMatch = s.match(/<think>([\s\S]*?)<\/think>/i);
  const thinking = thinkMatch ? thinkMatch[1].trim() : "";
  const reply = s.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
  return { thinking, reply };
}

export default function ChatWindow({
  agent,
  conversation,
  onConversationTitle,
}) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState("");

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const load = async () => {
      setErr("");
      setMessages([]);

      if (!conversation?.id) return;

      setLoadingHistory(true);
      try {
        const history = await api.getMessages(conversation.id);

        const mapped = history.map((m) => {
          if (m.role === "assistant") {
            const { thinking, reply } = parseAssistantContent(m.content);
            return {
              id: m.id,
              role: "assistant",
              thinking,
              content: reply,
              latency: m.latencyMs ?? null,
            };
          }

          return {
            id: m.id,
            role: "user",
            thinking: "",
            content: m.content,
            latency: null,
          };
        });

        setMessages(mapped);
      } catch (e) {
        setErr(e.message);
      } finally {
        setLoadingHistory(false);
      }
    };

    load();
  }, [conversation?.id]);

  const send = async () => {
    const text = input.trim();
    if (!text || !conversation?.id || sending) return;

    setErr("");
    setInput("");
    setSending(true);

    const userMsg = {
      id: crypto.randomUUID(),
      role: "user",
      thinking: "",
      content: text,
      latency: null,
    };

    const tempId = crypto.randomUUID();
    const assistantTemp = {
      id: tempId,
      role: "assistant",
      thinking: "Thinking...",
      content: "",
      latency: null,
    };

    setMessages((prev) => [...prev, userMsg, assistantTemp]);

    try {
      const data = await api.chat(conversation.id, text);

      setMessages((prev) =>
        prev.map((m) =>
          m.id === tempId
            ? {
              ...m,
              thinking: data.thinking || "",
              content: data.reply || "",
              latency: data.metrics?.latencyMs ?? null,
            }
            : m
        )
      );

      if (data?.updatedTitle) {
        onConversationTitle?.(data.updatedTitle);
      }
    } catch (e) {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === tempId
            ? { ...m, thinking: "", content: `Error: ${e.message}`, latency: null }
            : m
        )
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex flex-col h-full rounded-2xl border border-white/10 bg-black/30">
      <div className="px-4 py-3 border-b border-white/10">
        <div className="text-white/80 text-sm">
          {agent ? `Chat — ${agent.name}` : "Chat"}
        </div>
        {conversation?.id && (
          <div className="text-white/30 text-xs truncate">
            Conversation: {conversation.id}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-auto p-4 space-y-3">
        {loadingHistory && (
          <div className="text-white/40 text-sm">Loading history...</div>
        )}
        {err && <div className="text-red-400 text-sm">{err}</div>}

        {messages.map((m) => {
          const isUser = m.role === "user";
          return (
            <div
              key={m.id}
              className={`max-w-[80%] rounded-2xl px-4 py-3 border ${isUser
                  ? "ml-auto bg-white text-black border-white/10"
                  : "mr-auto bg-zinc-950 text-white border-white/10"
                }`}
            >
              {!isUser && m.thinking && (
                <div className="text-gray-400 text-sm italic whitespace-pre-wrap">
                  {m.thinking}
                </div>
              )}

              {m.content && <div className="mt-2 whitespace-pre-wrap">{m.content}</div>}

              {!isUser && m.latency != null && (
                <div className="mt-2 text-xs text-white/40">
                  latency: {m.latency}ms
                </div>
              )}
            </div>
          );
        })}

        <div ref={bottomRef} />
      </div>

      <div className="p-3 border-t border-white/10 flex gap-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          disabled={!conversation?.id || sending}
          placeholder={conversation?.id ? "Type a message..." : "Select a conversation"}
          className="flex-1 resize-none rounded-xl bg-black/40 border border-white/10 px-4 py-3 text-white outline-none disabled:opacity-60"
          rows={2}
        />
        <button
          onClick={send}
          disabled={!conversation?.id || sending}
          className="rounded-xl bg-white text-black px-4 py-3 font-medium disabled:opacity-60"
          type="button"
        >
          {sending ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
}
