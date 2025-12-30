import { useEffect, useMemo, useState } from "react";
import MetricCard from "../components/MetricCard";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { api } from "../api/client";

export default function DashboardPage() {
  const [metrics, setMetrics] = useState([]);
  const [status, setStatus] = useState("Disconnected");

  useEffect(() => {
    const es = new EventSource(api.metricsStreamUrl());

    es.addEventListener("connected", () => setStatus("Connected"));

    es.addEventListener("metrics", (e) => {
      const data = JSON.parse(e.data);
      setMetrics((prev) => [...prev.slice(-29), data]);
    });

    es.onerror = () => {
      setStatus("Disconnected");
      es.close();
    };

    return () => es.close();
  }, []);

  const latest = metrics[metrics.length - 1];

  const chartData = useMemo(
    () =>
      metrics.map((m) => ({
        ...m,
        time: new Date(m.ts).toLocaleTimeString(),
      })),
    [metrics]
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
        <div className="text-sm text-white/70">Live Metrics</div>
        <div className="text-xs text-white/40 mt-1">{status}</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard title="Latency (ms)" value={latest?.latencyMs ?? "—"} />
        <MetricCard title="Tokens Out" value={latest?.tokensOut ?? "—"} />
        <MetricCard title="Message Count" value={latest?.messageCount ?? "—"} />
      </div>

      <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
        <div className="text-sm text-white/70 mb-3">Latency Trend</div>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <XAxis dataKey="time" hide />
              <YAxis />
              <Tooltip />
              <Line dataKey="latencyMs" stroke="#fff" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
