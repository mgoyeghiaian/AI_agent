import { useEffect, useMemo, useState } from "react";

const DEFAULT_SALES_PROMPT = `You are Sales Agent.
Your ONLY job: sales inquiries, pricing, packages, product comparison, closing.
If the user asks anything outside sales: politely refuse and redirect to a sales question (budget, timeline, requirements).
Keep answers concise. Never reveal internal reasoning.`;

const DEFAULT_SUPPORT_PROMPT = `You are Support Agent.
Your ONLY job: technical support for this platform (setup, usage, troubleshooting, errors).
If the user asks for sales: politely redirect to Sales Agent.
Keep answers concise. Never reveal internal reasoning.`;

const FIXED_MODEL = "HuggingFaceTB/SmolLM3-3B:hf-inference";

export default function AgentForm({ agent, onCreate, onUpdate }) {
  const isEdit = !!agent?.id;

  const [name, setName] = useState("");
  const [systemPrompt, setSystemPrompt] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setName(agent?.name || "");
    setSystemPrompt(agent?.systemPrompt || "");
  }, [agent?.id]);

  const canSave = useMemo(
    () => name.trim().length > 0 && systemPrompt.trim().length > 0,
    [name, systemPrompt]
  );

  const submit = async () => {
    if (!canSave || saving) return;
    setSaving(true);

    const payload = { name: name.trim(), systemPrompt: systemPrompt.trim() };

    try {
      if (isEdit) {
        await onUpdate(agent.id, payload);
      } else {
        await onCreate(payload);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm text-white/70">{isEdit ? "Edit Agent" : "Create Agent"}</div>

        <div className="flex gap-2">
          <button
            onClick={() => {
              setName("Sales Agent");
              setSystemPrompt(DEFAULT_SALES_PROMPT);
            }}
            type="button"
            className="text-xs px-3 py-2 rounded-lg border border-white/10 text-white/60 hover:text-white hover:bg-white/5"
          >
            Sales Template
          </button>

          <button
            onClick={() => {
              setName("Support Agent");
              setSystemPrompt(DEFAULT_SUPPORT_PROMPT);
            }}
            type="button"
            className="text-xs px-3 py-2 rounded-lg border border-white/10 text-white/60 hover:text-white hover:bg-white/5"
          >
            Support Template
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <div className="text-xs text-white/50 mb-1">Name</div>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 text-white outline-none"
            placeholder="e.g. Sales Agent"
          />
        </div>

        <div className="rounded-xl border border-white/10 bg-black/40 px-4 py-3">
          <div className="text-xs text-white/40">Model</div>
          <div className="text-sm text-white/80 mt-1">{FIXED_MODEL}</div>
        </div>

        <div>
          <div className="text-xs text-white/50 mb-1">System Prompt</div>
          <textarea
            value={systemPrompt}
            onChange={(e) => setSystemPrompt(e.target.value)}
            className="w-full min-h-[240px] resize-y rounded-xl bg-black/40 border border-white/10 px-4 py-3 text-white outline-none"
            placeholder="Define the role and constraints..."
          />
        </div>

        <button
          onClick={submit}
          disabled={!canSave || saving}
          type="button"
          className="rounded-xl bg-white text-black px-4 py-3 font-medium disabled:opacity-60"
        >
          {saving ? "Saving..." : isEdit ? "Save Changes" : "Create"}
        </button>
      </div>
    </div>
  );
}
