export default function MetricCard({ title, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
      <div className="text-xs text-white/50">{title}</div>
      <div className="text-2xl text-white mt-2">{value}</div>
    </div>
  );
}
