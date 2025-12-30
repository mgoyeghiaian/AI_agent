const { pool } = require("../config/db");

exports.streamMetrics = (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders();

  res.write(`event: connected\ndata: {}\n\n`);

  const interval = setInterval(async () => {
    try {
      const [[{ total }]] = await pool.query(
        "SELECT COUNT(*) AS total FROM messages"
      );

      const [latRows] = await pool.query(
        `SELECT latency_ms AS latencyMs
         FROM messages
         WHERE role = 'assistant' AND latency_ms IS NOT NULL
         ORDER BY created_at DESC
         LIMIT 20`
      );

      const latencyMs =
        latRows.length > 0
          ? Math.round(latRows.reduce((s, r) => s + Number(r.latencyMs || 0), 0) / latRows.length)
          : null;

      const [tokRows] = await pool.query(
        `SELECT tokens_out AS tokensOut
         FROM messages
         WHERE role = 'assistant'
         ORDER BY created_at DESC
         LIMIT 20`
      );

      let tokensOut = null;
      const vals = tokRows.map((r) => r.tokensOut).filter((v) => v !== null && v !== undefined);

      if (vals.length > 0) {
        tokensOut = vals.reduce((s, v) => s + Number(v || 0), 0);
      } else {
        const [lenRows] = await pool.query(
          `SELECT CHAR_LENGTH(content) AS len
           FROM messages
           WHERE role = 'assistant'
           ORDER BY created_at DESC
           LIMIT 20`
        );
        const totalLen = lenRows.reduce((s, r) => s + Number(r.len || 0), 0);
        tokensOut = Math.round(totalLen / 4);
      }

      const payload = {
        ts: Date.now(),
        messageCount: total,
        latencyMs,
        tokensOut,
      };

      res.write(`event: metrics\ndata: ${JSON.stringify(payload)}\n\n`);
    } catch (err) {
      console.error("Error streaming metrics:", err);
    }
  }, 2000);

  req.on("close", () => {
    clearInterval(interval);
    res.end();
  });
};
