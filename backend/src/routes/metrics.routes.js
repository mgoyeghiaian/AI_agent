const router = require("express").Router();
const { streamMetrics } = require("../controllers/metrics.controller");

router.get("/stream", streamMetrics);

module.exports = router;
