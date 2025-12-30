export default function AgentList({
  agents,
  selectedId,
  onSelect,
  onNew,
  onDelete,
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm text-white/70">Agents</div>
        <button
          onClick={onNew}
          type="button"
          className="px-3 py-2 rounded-xl bg-white text-black text-sm font-medium"
        >
          New
        </button>
      </div>

      <div className="space-y-2">
        {agents.map((a) => (
          <div
            key={a.id}
            className={`w-full rounded-xl border px-3 py-3 transition flex items-center justify-between gap-3
              ${selectedId === a.id
                ? "border-white/40 bg-white/5"
                : "border-white/10 hover:bg-white/5"
              }`}
          >
            <button
              onClick={() => onSelect(a)}
              type="button"
              className="text-left flex-1"
            >
              <div className="text-white/85 text-sm truncate">{a.name}</div>
              <div className="text-white/40 text-xs truncate">
                Fixed model
              </div>
            </button>

            <button
              onClick={() => onDelete(a.id)}
              type="button"
              className="text-xs px-3 py-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10"
            >
              Delete
            </button>
          </div>
        ))}

        {agents.length === 0 && (
          <div className="text-white/40 text-sm">No agents yet.</div>
        )}
      </div>
    </div>
  );
}
