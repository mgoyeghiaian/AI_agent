const router = require("express").Router();
const c = require("../controllers/conversations.controller");

router.post("/", c.createConversation);
router.get("/", c.getConversations);
router.get("/:id/messages", c.getConversationMessages);
router.patch("/:id/title", c.updateConversationTitle);
router.delete("/:id", c.softDeleteConversation);


module.exports = router;
