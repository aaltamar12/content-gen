import express from "express";
import { generateContent, generateVariants } from "./services/contentGenerator";

const app = express();
app.use(express.json());

app.post("/generate", async (req, res) => {
  const result = await generateContent(req.body);
  res.json(result);
});

app.post("/generate/variants", async (req, res) => {
  const { count = 3, ...opts } = req.body;
  const variants = await generateVariants(opts, count);
  res.json({ variants });
});

app.listen(3000, () => console.log("Content generator on :3000"));
