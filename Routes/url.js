const express = require("express");
const { handleGenerateShortURL } = require("../controllers/url");
const { handleAnalytics } = require("../controllers/url");
const router = express.Router();

router.post("/", handleGenerateShortURL);
router.get('/analytics/:shortID',handleAnalytics)
module.exports = router;
