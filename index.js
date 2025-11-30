const express = require("express");
const urlRoute = require("./Routes/url");
const { connecttomongoDB } = require("./connect");
const URL=require('./Models/url')
const app = express();
const PORT = 8000;

app.use(express.json());

// TEST ROUTE
app.post("/ping", (req, res) => {
  console.log("PING HIT");
  res.send("pong");
});

// MAIN URL ROUTE
app.use("/url", urlRoute);

app.get("/:shortID", async (req, res) => {
  const shortID = req.params.shortID;

  const entry = await URL.findOneAndUpdate(
    { shortID },
    {
      $push: {
        visitHistory: { timestamp: Date.now() },
      },
    },
    { new: true }
  );

  if (!entry) return res.status(404).send("URL not found");

  res.redirect(entry.redirectURL);
});



connecttomongoDB("mongodb://127.0.0.1:27017/short-url")
  .then(() => console.log("MONGODB connected"))
  .catch(err => console.log("DB ERROR:", err));

app.listen(PORT, () =>
  console.log(`Server started at port ${PORT}`)
);
