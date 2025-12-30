import { useEffect, useMemo, useState } from "react";
import { api } from "../api/client";
import AgentSelector from "../components/AgentSelector";
import ConversationsList from "../components/ConversationsList";
import ChatWindow from "../components/ChatWindow";

export default function ChatPage() {
  const [agentsRaw, setAgentsRaw] = useState([]);
  const [selectedAgent, setSelectedAgent] = useState(null);

  const [conversationsRaw, setConversationsRaw] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);

  const [err, setErr] = useState("");

  const agents = useMemo(() => {
    if (Array.isArray(agentsRaw)) return agentsRaw;
    if (agentsRaw?.agents && Array.isArray(agentsRaw.agents)) return agentsRaw.agents;
    return [];
  }, [agentsRaw]);

  const conversations = useMemo(() => {
    if (Array.isArray(conversationsRaw)) return conversationsRaw;
    if (conversationsRaw?.conversations && Array.isArray(conversationsRaw.conversations))
      return conversationsRaw.conversations;
    return [];
  }, [conversationsRaw]);

  const applyTitleUpdate = (conversationId, title) => {
    const t = String(title || "").trim();
    if (!conversationId || !t) return;

    setConversationsRaw((prev) => {
      const list = Array.isArray(prev) ? prev : prev?.conversations || [];
      return list.map((c) => (c.id === conversationId ? { ...c, title: t } : c));
    });

    setSelectedConversation((prev) =>
      prev?.id === conversationId ? { ...prev, title: t } : prev
    );
  };

  const loadAgents = async () => {
    setErr("");
    try {
      const data = await api.getAgents();
      setAgentsRaw(data);
      const list = Array.isArray(data) ? data : data?.agents || [];
      setSelectedAgent(list[0] || null);
    } catch (e) {
      setErr(e.message);
    }
  };

  const loadConversations = async (agentId) => {
    setErr("");
    setConversationsRaw([]);
    setSelectedConversation(null);

    if (!agentId) return;

    try {
      const data = await api.getConversations(agentId);
      setConversationsRaw(data);
      const list = Array.isArray(data) ? data : data?.conversations || [];
      setSelectedConversation(list[0] || null);
    } catch (e) {
      setErr(e.message);
    }
  };

  const createNewConversation = async () => {
    if (!selectedAgent) return;
    setErr("");

    try {
      const conv = await api.createConversation({
        agentId: selectedAgent.id,
        title: "New chat",
      });

      setConversationsRaw((prev) => {
        const prevList = Array.isArray(prev) ? prev : prev?.conversations || [];
        return [conv, ...prevList];
      });

      setSelectedConversation(conv);
    } catch (e) {
      setErr(e.message);
    }
  };

  const deleteConversation = async (id) => {
    setErr("");
    try {
      await api.deleteConversation(id);

      setConversationsRaw((prev) => {
        const list = Array.isArray(prev) ? prev : prev?.conversations || [];
        return list.filter((x) => x.id !== id);
      });

      if (selectedConversation?.id === id) {
        setSelectedConversation(null);
      }
    } catch (e) {
      setErr(e.message);
    }
  };

  useEffect(() => {
    loadAgents();
  }, []);

  useEffect(() => {
    loadConversations(selectedAgent?.id);
  }, [selectedAgent?.id]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
        <div className="text-sm text-white/70 mb-3">Select Agent</div>
        {err && <div className="text-red-400 text-sm mb-3">{err}</div>}
        <AgentSelector
          agents={agents}
          selected={selectedAgent}
          onSelect={(a) => setSelectedAgent(a)}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4">
          <ConversationsList
            conversations={conversations}
            selectedId={selectedConversation?.id}
            onSelect={setSelectedConversation}
            onNew={createNewConversation}
            onDelete={deleteConversation}
          />
        </div>

        <div className="lg:col-span-8 h-[70vh]">
          <ChatWindow
            agent={selectedAgent}
            conversation={selectedConversation}
            onConversationTitle={(title) =>
              applyTitleUpdate(selectedConversation?.id, title)
            }
          />
        </div>
      </div>
    </div>
  );
}
