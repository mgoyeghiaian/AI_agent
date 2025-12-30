import { useEffect, useMemo, useState } from "react";
import { api } from "../api/client";
import AgentList from "../components/AgentList";
import AgentForm from "../components/AgentForm";
import Toast from "../components/Toast";

export default function AgentsPage() {
  const [agentsRaw, setAgentsRaw] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  const [toast, setToast] = useState({ type: "info", text: "" });

  const agents = useMemo(() => {
    if (Array.isArray(agentsRaw)) return agentsRaw;
    if (agentsRaw?.agents && Array.isArray(agentsRaw.agents)) return agentsRaw.agents;
    return [];
  }, [agentsRaw]);

  const selectedAgent = agents.find((a) => a.id === selectedId) || null;

  const show = (type, text) => {
    setToast({ type, text });
    window.clearTimeout(window.__toastTimer);
    window.__toastTimer = window.setTimeout(() => setToast({ type: "info", text: "" }), 2500);
  };

  const loadAgents = async () => {
    try {
      const data = await api.getAgents();
      setAgentsRaw(data);
      const list = Array.isArray(data) ? data : data?.agents || [];
      if (!selectedId && list.length) setSelectedId(list[0].id);
    } catch (e) {
      show("error", e.message);
    }
  };

  useEffect(() => {
    loadAgents();
  }, []);

  const handleNew = () => setSelectedId(null);

  const handleCreate = async ({ name, systemPrompt, provider, model }) => {
    try {
      const created = await api.createAgent({ name, systemPrompt, provider, model });

      setAgentsRaw((prev) => {
        const list = Array.isArray(prev) ? prev : prev?.agents || [];
        return [created, ...list];
      });

      setSelectedId(created.id);
      show("success", "Agent created");
    } catch (e) {
      show("error", e.message);
    }
  };

  const handleUpdate = async (id, { name, systemPrompt, provider, model }) => {
    try {
      const updated = await api.updateAgent(id, { name, systemPrompt, provider, model });

      setAgentsRaw((prev) => {
        const list = Array.isArray(prev) ? prev : prev?.agents || [];
        return list.map((a) => (a.id === id ? { ...a, ...updated } : a));
      });

      show("success", "Agent updated");
    } catch (e) {
      show("error", e.message);
    }
  };

  const deleteAgent = async (id) => {
    if (!confirm("Delete this agent?")) return;

    try {
      await api.deleteAgent(id);

      setAgentsRaw((prev) => {
        const list = Array.isArray(prev) ? prev : prev?.agents || [];
        return list.filter((a) => a.id !== id);
      });

      if (selectedId === id) setSelectedId(null);
      show("success", "Agent deleted");
    } catch (e) {
      show("error", e.message);
    }
  };

  return (
    <div className="space-y-4">
      <Toast
        type={toast.type}
        text={toast.text}
        onClose={() => setToast({ type: "info", text: "" })}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4">
          <AgentList
            agents={agents}
            selectedId={selectedId}
            onSelect={(a) => setSelectedId(a.id)}
            onNew={handleNew}
            onDelete={deleteAgent}
          />
        </div>

        <div className="lg:col-span-8">
          <AgentForm
            key={selectedAgent?.id || "new"}
            agent={selectedAgent}
            onCreate={handleCreate}
            onUpdate={handleUpdate}
          />
        </div>
      </div>
    </div>
  );
}
