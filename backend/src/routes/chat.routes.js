const express = require("express");
const router = express.Router();

const { chatInConversation } = require("../controllers/chat.controller");

router.post("/conversations/:conversationId", chatInConversation);

module.exports = router;
