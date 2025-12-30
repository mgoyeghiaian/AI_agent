function cleanTitle(title) {
  const raw = String(title || "").trim();
  if (!raw) return "";

  let t = raw;

  t = t.replace(/<think>[\s\S]*?<\/think>/gi, "");

  t = t.replace(/^think\s+/i, "");
  t = t.replace(/^thinking\s+/i, "");

  t = t.split(/\r?\n/)[0];

  t = t.replace(/\s+/g, " ").trim();

  return t;
}

export default function ConversationsList({
  conversations,
  selectedId,
  onSelect,
  onNew,
  onDelete,
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm text-white/70">Conversations</div>
        <button
          onClick={onNew}
          type="button"
          className="px-3 py-2 rounded-xl bg-white text-black text-sm font-medium"
        >
          New
        </button>
      </div>

      <div className="space-y-2">
        {conversations.map((c) => {
          const title = cleanTitle(c.title) || "New chat";

          return (
            <div
              key={c.id}
              className={`w-full rounded-xl border px-3 py-3 transition flex items-start justify-between gap-3
                ${selectedId === c.id
                  ? "border-white/40 bg-white/5"
                  : "border-white/10 hover:bg-white/5"
                }`}
            >
              <button
                onClick={() => onSelect(c)}
                type="button"
                className="text-left flex-1"
              >
                <div className="text-sm text-white/85 truncate">
                  {title}
                </div>
                <div className="text-xs text-white/40">
                  {new Date(c.createdAt).toLocaleString()}
                </div>
              </button>

              <button
                onClick={() => onDelete(c.id)}
                type="button"
                className="text-xs px-3 py-2 rounded-lg border border-white/10 text-white/60 hover:text-white hover:bg-white/5"
              >
                Delete
              </button>
            </div>
          );
        })}

        {conversations.length === 0 && (
          <div className="text-white/40 text-sm">No conversations yet.</div>
        )}
      </div>
    </div>
  );
}
