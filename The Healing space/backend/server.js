const express = require("express");
const path = require("node:path");
const { randomUUID } = require("node:crypto");
const { initializeStore, saveInquiry, saveSubscriber } = require("./storage");

const app = express();
const PORT = Number(process.env.PORT || 3001);
const HOST = process.env.HOST || "0.0.0.0";
const MAX_BODY = "16kb";
const configuredOrigins = [process.env.FRONTEND_ORIGIN, process.env.FRONTEND_ORIGINS]
  .filter(Boolean)
  .flatMap((origins) => origins.split(","));
const frontendOrigins = new Set(
  (configuredOrigins.length ? configuredOrigins : ["http://localhost:5173", "http://127.0.0.1:5173"])
    .map((origin) => origin.trim())
    .filter(Boolean)
);
const formats = ["in-person", "video"];
const availabilityWindows = ["morning", "afternoon", "evening"];

app.disable("x-powered-by");
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");

  const origin = req.headers.origin;
  if (!origin) return next();
  const forwardedProtocol = String(req.headers["x-forwarded-proto"] || "").split(",")[0].trim();
  const protocol = forwardedProtocol || (req.socket.encrypted ? "https" : "http");
  const requestOrigin = `${protocol}://${req.headers.host}`;
  if (origin !== requestOrigin && !frontendOrigins.has(origin)) {
    return res.status(403).json({ error: "This site is not allowed to call the API." });
  }

  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Max-Age", "600");
  res.setHeader("Vary", "Origin");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});
app.use(express.json({ limit: MAX_BODY }));

function cleanText(value, maxLength) {
  return String(value ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, maxLength);
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;
}

app.get("/api/health", (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.json({ ok: true, service: "The Healing Space", storage: "local-json" });
});

app.get("/api/availability", (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.json({
    formats: [
      { id: "in-person", label: "In-person sanctuary" },
      { id: "video", label: "Secure video session" }
    ],
    windows: [
      { id: "morning", label: "Morning", hours: "8 am–12 pm" },
      { id: "afternoon", label: "Afternoon", hours: "12–5 pm" },
      { id: "evening", label: "Evening", hours: "5–7 pm" }
    ],
    note: "These are preferred windows for an inquiry, not live appointment availability."
  });
});

app.post("/api/inquiries", async (req, res) => {
  const body = req.body || {};
  const name = cleanText(body.name, 100);
  const email = cleanText(body.email, 254).toLowerCase();
  const phone = cleanText(body.phone, 40);
  const format = cleanText(body.format, 24);
  const availability = Array.isArray(body.availability)
    ? [...new Set(body.availability.map((item) => cleanText(item, 20)))].filter((item) => availabilityWindows.includes(item))
    : [];
  const note = cleanText(body.note, 1200);

  if (name.length < 2) return res.status(400).json({ error: "Please enter your name." });
  if (!validEmail(email)) return res.status(400).json({ error: "Please enter a valid email address." });
  if (!formats.includes(format)) return res.status(400).json({ error: "Please choose a session format." });
  if (availability.length === 0) return res.status(400).json({ error: "Please choose at least one preferred time window." });
  if (body.consent !== true) return res.status(400).json({ error: "Please confirm the practice information before sending." });

  const inquiry = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    name,
    email,
    phone,
    format,
    availability,
    note
  };
  await saveInquiry(inquiry);
  res.status(201).json({ ok: true, id: inquiry.id, message: "Your inquiry has been received." });
});

app.post("/api/newsletter", async (req, res) => {
  const email = cleanText(req.body?.email, 254).toLowerCase();
  if (!validEmail(email)) return res.status(400).json({ error: "Please enter a valid email address." });
  const saved = await saveSubscriber(email);
  if (!saved) return res.json({ ok: true, alreadySubscribed: true, message: "You’re already on the list." });
  res.status(201).json({ ok: true, message: "You’re on the list. Thank you." });
});

app.use("/api", (req, res) => res.status(404).json({ error: "API route not found." }));

const frontendBuild = path.join(__dirname, "..", "frontend", "dist");
app.use(express.static(frontendBuild, {
  setHeaders(res, filePath) {
    res.setHeader("Content-Security-Policy", "default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data:; connect-src 'self' https:; base-uri 'self'; form-action 'self'; frame-ancestors 'none'");
    if (/\.(?:js|css)$/.test(filePath)) res.setHeader("Cache-Control", "no-cache");
  }
}));
app.get(/.*/, (req, res, next) => {
  if (req.method !== "GET" || req.path.startsWith("/api/")) return next();
  res.sendFile(path.join(frontendBuild, "index.html"), (error) => {
    if (error && !res.headersSent) res.status(404).send("Frontend not built. Run npm run build.");
  });
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.type === "entity.too.large") return res.status(413).json({ error: "Request is too large." });
  if (error.type === "entity.parse.failed") return res.status(400).json({ error: "Please send valid JSON." });
  console.error("Request error:", error.message);
  res.status(500).json({ error: "Something went wrong. Please try again." });
});

async function startServer() {
  await initializeStore();
  app.listen(PORT, HOST, () => {
    console.log(`The Healing Space backend is ready at http://${HOST}:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Could not start The Healing Space backend:", error.message);
  process.exitCode = 1;
});
