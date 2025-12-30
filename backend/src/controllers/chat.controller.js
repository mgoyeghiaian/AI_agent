const { pool } = require("../config/db");
const { v4: uuidv4 } = require("uuid");
const { InferenceClient } = require("@huggingface/inference");

const hf = new InferenceClient(process.env.HF_TOKEN);

async function generateConversationTitle(model, userText) {
  try {
    const prompt = `Create an AI style chat title.
Rules:
- 3 to 6 words
- Title Case
- No punctuation
- No quotes
- Do NOT include reasoning
- Output ONLY the title text

User message:
${userText}`;

    const r = await hf.chatCompletion({
      model,
      messages: [
        { role: "system", content: "You output only a short title. Never output reasoning." },
        { role: "user", content: prompt },
      ],
      max_tokens: 18,
      temperature: 0.2,
    });

    const raw = String(r?.choices?.[0]?.message?.content || "").trim();

    const cleaned = raw
      .replace(/<think>[\s\S]*?<\/think>/gi, "")
      .replace(/^think\s+/i, "")
      .replace(/^thinking\s+/i, "")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (!cleaned) return null;

    return cleaned.length > 50 ? cleaned.slice(0, 50).trim() : cleaned;
  } catch {
    return null;
  }
}




exports.chatInConversation = async (req, res) => {
  const start = Date.now();

  try {
    const { conversationId } = req.params;
    const { message } = req.body;

    if (!message || !String(message).trim()) {
      return res.status(400).json({ message: "message is required" });
    }

    const [convRows] = await pool.query(
      `SELECT c.id, c.agent_id AS agentId,
              a.system_prompt AS systemPrompt,
              a.model AS model
       FROM conversations c
       JOIN agents a ON a.id = c.agent_id
       WHERE c.id = ?`,
      [conversationId]
    );

    if (convRows.length === 0) {
      return res.status(404).json({ message: "Conversation not found" });
    }

    const { agentId, systemPrompt } = convRows[0];

    const selectedModel =
      process.env.HF_MODEL || "HuggingFaceTB/SmolLM3-3B:hf-inference";

    const HISTORY_LIMIT = 20;
    const [historyRows] = await pool.query(
      `SELECT role, content
       FROM messages
       WHERE conversation_id = ?
       ORDER BY created_at ASC
       LIMIT ?`,
      [conversationId, HISTORY_LIMIT]
    );

    const userText = String(message).trim();
    const userMsgId = uuidv4();

    await pool.query(
      `INSERT INTO messages (id, conversation_id, role, content)
       VALUES (?, ?, 'user', ?)`,
      [userMsgId, conversationId, userText]
    );

    let updatedTitle = null;

    if (historyRows.length === 0) {
      const title = await generateConversationTitle(selectedModel, userText);

      if (title) {
        updatedTitle = title;

        await pool.query(
          `UPDATE conversations
       SET title = ?
       WHERE id = ?`,
          [title, conversationId]
        );
      }
    }


    const llmMessages = [
      { role: "system", content: systemPrompt },
      ...historyRows.map((m) => ({ role: m.role, content: m.content })),
      { role: "user", content: userText },
    ];

    const timeoutMs = Number(process.env.LLM_TIMEOUT_MS || 20000);
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), timeoutMs);

    let response;
    try {
      response = await hf.chatCompletion(
        {
          model: selectedModel,
          messages: llmMessages,
          max_tokens: 512,
          temperature: 0.7,
        },
        { signal: controller.signal }
      );
    } catch (e) {
      const msg = String(e?.message || "").toLowerCase();

      console.log("HF ERROR BODY:", e?.httpResponse?.body);

      if (msg.includes("abort")) {
        return res.status(504).json({ message: "LLM timeout. Try again." });
      }
      if (e?.status === 429) {
        return res.status(429).json({ message: "Rate limited. Try again soon." });
      }
      if (e?.status === 503) {
        return res.status(503).json({ message: "Model busy/loading. Retry." });
      }
      if (e?.status === 401 || e?.status === 403) {
        return res.status(e.status).json({
          message:
            "Hugging Face auth/permissions error. Ensure token has Inference Providers permission.",
        });
      }

      console.error("HF error:", e);
      return res.status(502).json({ message: "LLM request failed." });
    } finally {
      clearTimeout(t);
    }

    const raw = response?.choices?.[0]?.message?.content?.trim() || "";

    const thinkMatch = raw.match(/<think>([\s\S]*?)<\/think>/i);
    const thinking = thinkMatch ? thinkMatch[1].trim() : "";

    const reply = raw.replace(/<think>[\s\S]*?<\/think>/gi, "").trim() || "…";

    const latencyMs = Date.now() - start;

    const tokensIn = null;
    const tokensOut = null;

    const assistantMsgId = uuidv4();
    await pool.query(
      `INSERT INTO messages (id, conversation_id, role, content, tokens_in, tokens_out, latency_ms)
       VALUES (?, ?, 'assistant', ?, ?, ?, ?)`,
      [assistantMsgId, conversationId, raw, tokensIn, tokensOut, latencyMs]
    );

    return res.json({
      agentId,
      conversationId,
      model: selectedModel,
      thinking,
      reply,
      updatedTitle,
      metrics: { latencyMs, tokensIn, tokensOut },
    });


  } catch (err) {
    console.error("chatInConversation error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};
