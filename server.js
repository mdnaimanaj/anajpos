import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";
const entryFile = path.join(__dirname, "anajpos.html");

app.use((req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    return next();
  }
  res.sendFile(entryFile);
});

app.listen(PORT, HOST, () => {
  console.log(`SF POS listening on http://${HOST}:${PORT}`);
});
