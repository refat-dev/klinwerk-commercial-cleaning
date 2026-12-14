/**
 * Klinwerk API (Express) + static server for the built site.
 *   POST /api/quote       quick quote bar on the home page
 *   POST /api/booking     full booking form
 *   POST /api/contact     contact form (honeypot)
 *   POST /api/newsletter  footer newsletter
 * Data is appended to a JSON file (DATA_FILE).
 */
import express from "express";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const PORT = Number(process.env.PORT || 4004);
const FILE = path.resolve(process.env.DATA_FILE || "./server/data/store.json");
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../dist");

app.disable("x-powered-by");
app.use(express.json({ limit: "30kb" }));

let queue = Promise.resolve();
const save = (bucket, record) => {
  const run = queue.then(async () => {
    let db = {};
    try { db = JSON.parse(await fs.readFile(FILE, "utf8")); } catch {}
    (db[bucket] ||= []).push({ ...record, createdAt: new Date().toISOString() });
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(db, null, 2));
  });
  queue = run.catch(() => {});
  return run;
};
const email = (v) => typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const str = (v, min = 1, max = 400) => (typeof v === "string" && v.trim().length >= min && v.trim().length <= max ? v.trim() : null);
const SERVICES = ["Office Cleaning", "Window & Glass", "Deep Sanitising", "Floor Care", "Post-Construction", "Residential"];
const ref = (p) => `${p}-${Date.now().toString(36).toUpperCase().slice(-6)}`;

app.post("/api/quote", async (req, res) => {
  const { email: e, service } = req.body || {};
  if (!email(e) || !SERVICES.includes(service)) return res.status(422).json({ error: "Please enter a valid email and choose a service." });
  await save("quotes", { email: e.trim(), service });
  res.status(201).json({ message: `Thanks! A ${service.toLowerCase()} quote is on its way to ${e.trim()}.` });
});

app.post("/api/booking", async (req, res) => {
  const b = req.body || {};
  const rec = { name: str(b.name, 2, 100), email: email(b.email) ? b.email.trim() : null, phone: str(b.phone, 7, 20), company: str(b.company, 0, 120) ?? "", service: SERVICES.includes(b.service) ? b.service : null, size: str(b.size, 1, 40), date: str(b.date, 10, 10), notes: str(b.notes, 0, 1500) ?? "" };
  const missing = ["name", "email", "phone", "service", "size", "date"].filter((k) => !rec[k]);
  if (!missing.length && Date.parse(rec.date) < Date.now() - 864e5) missing.push("date (must be in the future)");
  if (missing.length) return res.status(422).json({ error: `Please check: ${missing.join(", ")}` });
  const id = ref("KW");
  await save("bookings", { id, ...rec });
  res.status(201).json({ id, message: `Booking ${id} received. A site supervisor will call you within 4 business hours.` });
});

app.post("/api/contact", async (req, res) => {
  const b = req.body || {};
  if (b.website) return res.json({ message: "Thanks!" });
  const name = str(b.name, 2, 100), message = str(b.message, 10, 3000);
  if (!name || !email(b.email) || !message) return res.status(422).json({ error: "Name, valid email and a message (10+ characters) are required." });
  await save("messages", { name, email: b.email.trim(), subject: str(b.subject, 0, 120) ?? "", message });
  res.status(201).json({ message: `Thanks ${name.split(" ")[0]}, we'll reply within one business day.` });
});

app.post("/api/newsletter", async (req, res) => {
  if (!email(req.body?.email)) return res.status(422).json({ error: "Please enter a valid email." });
  await save("newsletter", { email: req.body.email.trim().toLowerCase() });
  res.status(201).json({ message: "Subscribed — welcome aboard!" });
});

app.use("/api", (_q, r) => r.status(404).json({ error: "Not found" }));
// Static multi-page site; "/about" → about.html; unknown routes → 404.html
app.use(express.static(dist, { extensions: ["html"], maxAge: "7d" }));
app.use((_q, res) => res.status(404).sendFile(path.join(dist, "404.html")));
app.listen(PORT, () => console.log(`Klinwerk running on http://localhost:${PORT}`));
