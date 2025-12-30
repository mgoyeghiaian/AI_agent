const { pool } = require("../config/db");
const { v4: uuidv4 } = require("uuid");

exports.getAllAgents = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT
        id,
        name,
        system_prompt AS systemPrompt,
        model,
        is_active AS isActive,
        created_at AS createdAt,
        updated_at AS updatedAt
      FROM agents
      WHERE is_deleted = 0
      ORDER BY created_at DESC
    `);

    return res.json(rows);
  } catch (err) {
    console.error("getAllAgents error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};


exports.getAgentById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(
      `SELECT id, name, system_prompt AS systemPrompt, model, is_active AS isActive, created_at AS createdAt, updated_at AS updatedAt
       FROM agents
       WHERE id = ?`,
      [id]
    );
    if (rows.length === 0) return res.status(404).json({ message: "Agent not found" });
    return res.json(rows[0]);
  } catch (err) {
    console.error("getAgentById error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.createAgent = async (req, res) => {
  try {
    const { name, systemPrompt, model } = req.body;

    if (!name || !systemPrompt) {
      return res.status(400).json({ message: "name and systemPrompt are required" });
    }

    const id = uuidv4();
    const safeModel = model || "HuggingFaceTB/SmolLM3-3B:hf-inference";

    await pool.query(
      `INSERT INTO agents (id, name, system_prompt, model)
       VALUES (?, ?, ?, ?)`,
      [id, name.trim(), systemPrompt, safeModel]
    );

    const [rows] = await pool.query(
      `SELECT id, name, system_prompt AS systemPrompt, model, is_active AS isActive, created_at AS createdAt, updated_at AS updatedAt
       FROM agents WHERE id = ?`,
      [id]
    );

    return res.status(201).json(rows[0]);
  } catch (err) {
    console.error("createAgent error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.updateAgent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, systemPrompt, model, isActive } = req.body;

    const [existing] = await pool.query(`SELECT id FROM agents WHERE id = ?`, [id]);
    if (existing.length === 0) return res.status(404).json({ message: "Agent not found" });

    await pool.query(
      `UPDATE agents
       SET
         name = COALESCE(?, name),
         system_prompt = COALESCE(?, system_prompt),
         model = COALESCE(?, model),
         is_active = COALESCE(?, is_active)
       WHERE id = ?`,
      [
        name !== undefined ? String(name).trim() : null,
        systemPrompt !== undefined ? systemPrompt : null,
        model !== undefined ? model : null,
        isActive !== undefined ? (isActive ? 1 : 0) : null,
        id,
      ]
    );

    const [rows] = await pool.query(
      `SELECT id, name, system_prompt AS systemPrompt, model, is_active AS isActive, created_at AS createdAt, updated_at AS updatedAt
       FROM agents WHERE id = ?`,
      [id]
    );

    return res.json(rows[0]);
  } catch (err) {
    console.error("updateAgent error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};
exports.softDeleteAgent = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      `UPDATE agents
       SET is_deleted = 1, deleted_at = NOW()
       WHERE id = ? AND is_deleted = 0`,
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Agent not found or already deleted" });
    }

    return res.json({ message: "Agent deleted", id });
  } catch (err) {
    console.error("softDeleteAgent error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};
