const router = require("express").Router();
const agents = require("../controllers/agents.controller");

router.get("/", agents.getAllAgents);
router.get("/:id", agents.getAgentById);
router.post("/", agents.createAgent);
router.put("/:id", agents.updateAgent);
router.delete("/:id", agents.softDeleteAgent);

module.exports = router;
