import express from "express";

const app = express();
app.use(express.json());

app.post("/webhook", (req, res) => {
  console.log("🔥 Webhook received:", req.body);
  res.sendStatus(200);
});

app.listen(4000, () => {
  console.log("Webhook test server running on port 4000");
});