export default function AgentSelector({ agents, selected, onSelect }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {agents.map((a) => (
        <button
          key={a.id}
          onClick={() => onSelect(a)}
          className={`px-4 py-2 rounded-xl border text-sm transition
            ${selected?.id === a.id
              ? "bg-white text-black border-white"
              : "border-white/10 text-white/70 hover:bg-white/5"
            }`}
        >
          {a.name}
        </button>
      ))}
    </div>
  );
}
