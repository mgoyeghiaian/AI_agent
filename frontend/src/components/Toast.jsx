export default function Toast({ type = "info", text, onClose }) {
  if (!text) return null;

  const styles =
    type === "success"
      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-200"
      : type === "error"
        ? "border-red-500/20 bg-red-500/10 text-red-200"
        : "border-white/10 bg-white/5 text-white/80";

  return (
    <div className={`rounded-xl border px-4 py-3 text-sm flex items-center justify-between ${styles}`}>
      <div>{text}</div>
      <button
        type="button"
        onClick={onClose}
        className="text-white/60 hover:text-white ml-4"
      >
        ✕
      </button>
    </div>
  );
}
