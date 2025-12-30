const { pool } = require("../config/db");
const { v4: uuidv4 } = require("uuid");

exports.createConversation = async (req, res) => {
  try {
    const { agentId, title } = req.body;
    if (!agentId) return res.status(400).json({ message: "agentId is required" });

    const [a] = await pool.query(`SELECT id FROM agents WHERE id = ?`, [agentId]);
    if (a.length === 0) return res.status(404).json({ message: "Agent not found" });

    const id = uuidv4();

    await pool.query(
      `INSERT INTO conversations (id, agent_id, title) VALUES (?, ?, ?)`,
      [id, agentId, title || null]
    );

    const [rows] = await pool.query(
      `SELECT id, agent_id AS agentId, title, created_at AS createdAt
       FROM conversations WHERE id = ?`,
      [id]
    );

    return res.status(201).json(rows[0]);
  } catch (err) {
    console.error("createConversation error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.getConversations = async (req, res) => {
  try {
    const { agentId } = req.query;
    const includeDeleted = String(req.query.includeDeleted || "0") === "1";

    const params = [];
    const whereParts = [];

    if (agentId) {
      whereParts.push("agent_id = ?");
      params.push(agentId);
    }

    if (!includeDeleted) {
      whereParts.push("is_deleted = 0");
    }

    const where = whereParts.length ? `WHERE ${whereParts.join(" AND ")}` : "";

    const [rows] = await pool.query(
      `SELECT id, agent_id AS agentId, title, created_at AS createdAt, is_deleted AS isDeleted, deleted_at AS deletedAt
       FROM conversations
       ${where}
       ORDER BY created_at DESC`,
      params
    );

    return res.json(rows);
  } catch (err) {
    console.error("getConversations error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.getConversationMessages = async (req, res) => {
  try {
    const { id } = req.params;

    const [c] = await pool.query(`SELECT id FROM conversations WHERE id = ?`, [id]);
    if (c.length === 0) return res.status(404).json({ message: "Conversation not found" });

    const [rows] = await pool.query(
      `SELECT id, conversation_id AS conversationId, role, content,
              tokens_in AS tokensIn, tokens_out AS tokensOut, latency_ms AS latencyMs,
              created_at AS createdAt
       FROM messages
       WHERE conversation_id = ?
       ORDER BY created_at ASC`,
      [id]
    );

    return res.json(rows);
  } catch (err) {
    console.error("getConversationMessages error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.softDeleteConversation = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      `UPDATE conversations
       SET is_deleted = 1, deleted_at = NOW()
       WHERE id = ? AND is_deleted = 0`,
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Conversation not found (or already deleted)" });
    }

    return res.json({ message: "Conversation soft-deleted", id });
  } catch (err) {
    console.error("softDeleteConversation error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.updateConversationTitle = async (req, res) => {
  try {
    const { id } = req.params;
    const { title } = req.body;

    const clean = String(title || "").trim();
    if (!clean) return res.status(400).json({ message: "title is required" });

    const [result] = await pool.query(
      `UPDATE conversations SET title = ? WHERE id = ?`,
      [clean.slice(0, 80), id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Conversation not found" });
    }

    return res.json({ id, title: clean.slice(0, 80) });
  } catch (err) {
    console.error("updateConversationTitle error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

