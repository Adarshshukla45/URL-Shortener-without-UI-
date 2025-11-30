const shortid = require("shortid");
const URL = require("../Models/url");

async function handleGenerateShortURL(req, res) {
  console.log("🔥 Controller HIT");

  const body = req.body;

  if (!body.url) {
    return res.status(400).json({ error: "URL is required" });
  }

  const shortID = shortid();

  await URL.create({
    shortID: shortID,
    redirectURL: body.url,
    visitHistory: []
  });

  return res.json({ id: shortID });
}

async function handleAnalytics(req, res) {
  const shortID = req.params.shortID;

  const result = await URL.findOne({ shortID });

  if (!result) {
    return res.status(404).json({ error: "Short URL not found" });
  }

  return res.json({
    totalClicks: result.visitHistory.length,
    analytics: result.visitHistory
  });
}




module.exports = { handleGenerateShortURL,handleAnalytics };
