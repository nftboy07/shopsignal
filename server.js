// ShopSignal — Rack It Up 2026 (Crypto Relic, Local Business & Commerce)
// Zero-dependency Node server (Node 18+ safe). Seeded demo data, honestly
// labelled; the forecast/shock engine is real and feed-agnostic.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const PORT = process.env.PORT || 4180;
const PUBLIC_DIR = join(fileURLToPath(new URL(".", import.meta.url)), "public");
const STARTED_AT = Date.now();
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon" };

function series(start, drift, vol, seed) {
  const out = []; let v = start; let s = seed;
  for (let i = 0; i < 30; i++) {
    s = (s * 1103515245 + 12345) % 2147483648;
    const noise = ((s / 2147483648) - 0.5) * 2 * vol;
    v = Math.max(1, v * (1 + drift + noise));
    out.push(Math.round(v * 100) / 100);
  }
  return out;
}
const CATALOG = [
  { id: "onion", name: "Onion", unit: "kg", baseDemand: 18, margin: 0.28, perishDays: 14, wholesale: series(24, 0.012, 0.03, 11) },
  { id: "tomato", name: "Tomato", unit: "kg", baseDemand: 14, margin: 0.35, perishDays: 5, wholesale: series(28, 0.018, 0.05, 23) },
  { id: "potato", name: "Potato", unit: "kg", baseDemand: 16, margin: 0.25, perishDays: 21, wholesale: series(19, 0.002, 0.015, 37) },
  { id: "rice", name: "Rice (sona masoori)", unit: "kg", baseDemand: 22, margin: 0.15, perishDays: 180, wholesale: series(52, 0.001, 0.006, 41) },
  { id: "atta", name: "Atta", unit: "kg", baseDemand: 20, margin: 0.14, perishDays: 90, wholesale: series(38, 0.0015, 0.008, 53) },
  { id: "milk", name: "Milk", unit: "litre", baseDemand: 30, margin: 0.10, perishDays: 2, wholesale: series(52, 0.0005, 0.004, 67) },
  { id: "eggs", name: "Eggs", unit: "dozen", baseDemand: 12, margin: 0.22, perishDays: 10, wholesale: series(62, 0.006, 0.02, 71) },
  { id: "oil", name: "Sunflower oil", unit: "litre", baseDemand: 9, margin: 0.16, perishDays: 180, wholesale: series(118, 0.004, 0.012, 83) },
  { id: "sugar", name: "Sugar", unit: "kg", baseDemand: 11, margin: 0.13, perishDays: 365, wholesale: series(41, 0.001, 0.005, 97) },
  { id: "dal", name: "Toor dal", unit: "kg", baseDemand: 8, margin: 0.18, perishDays: 180, wholesale: series(128, -0.003, 0.01, 103) },
];
const LOCALITIES = { neighbourhood: 1.0, market: 1.35, highway: 0.8, school: 1.15, office: 0.9 };
const WEEKDAY = [1.18, 0.94, 0.96, 0.98, 1.02, 1.12, 1.25];

function stats(xs) {
  const n = xs.length, mean = xs.reduce((a, b) => a + b, 0) / n;
  const sd = Math.sqrt(xs.reduce((a, b) => a + (b - mean) ** 2, 0) / n);
  return { mean, sd, last: xs[n - 1] };
}
export function forecast(item, { stock, footfall, locality }) {
  const loc = LOCALITIES[locality] ?? 1.0;
  const scale = (footfall / 100) * loc;
  const w = item.wholesale, s30 = stats(w), s7 = stats(w.slice(-7)), sPrev7 = stats(w.slice(-14, -7));
  const trend7 = (s7.mean - sPrev7.mean) / sPrev7.mean;
  const vol = s30.sd / s30.mean;
  const momentum = (s30.last - w[w.length - 4]) / w[w.length - 4];
  const signals = [
    { name: "Wholesale trend (7d vs prior 7d)", value: +(trend7 * 100).toFixed(1), unit: "%", points: Math.max(0, Math.min(40, trend7 * 400)) },
    { name: "Price volatility (30d CV)", value: +(vol * 100).toFixed(1), unit: "%", points: Math.max(0, Math.min(30, vol * 300)) },
    { name: "3-day momentum", value: +(momentum * 100).toFixed(1), unit: "%", points: Math.max(0, Math.min(30, momentum * 500)) },
  ];
  const shockScore = Math.round(signals.reduce((a, x) => a + x.points, 0));
  const shockBand = shockScore >= 60 ? "HIGH" : shockScore >= 35 ? "MEDIUM" : "LOW";
  const elasticity = Math.max(0.85, Math.min(1.05, 1 - trend7 * 0.6));
  const today = new Date(); const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(today.getTime() + i * 86400000);
    const demand = item.baseDemand * scale * WEEKDAY[d.getDay()] * elasticity;
    days.push({ date: d.toISOString().slice(0, 10), weekday: ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d.getDay()], demand: Math.round(demand * 10) / 10 });
  }
  const weekDemand = days.reduce((a, d) => a + d.demand, 0);
  const dailyAvg = weekDemand / 7;
  const daysOfStock = dailyAvg > 0 ? stock / dailyAvg : 999;
  const reorderInDays = Math.max(0, Math.floor(daysOfStock - 1));
  const cover = Math.min(7, item.perishDays);
  const reorderQty = Math.max(0, Math.ceil(dailyAvg * cover - Math.max(0, stock - dailyAvg * reorderInDays)));
  const wholesaleNow = s30.last;
  const marginGuardPrice = Math.round(wholesaleNow * (1 + item.margin) * 2) / 2;
  const stockoutDate = new Date(today.getTime() + Math.ceil(daysOfStock) * 86400000).toISOString().slice(0, 10);
  const reorderDate = new Date(today.getTime() + reorderInDays * 86400000).toISOString().slice(0, 10);
  const alert = "ShopSignal: " + item.name + " — stock lasts ~" + daysOfStock.toFixed(1) + " days (out by " + stockoutDate + "). " +
    "Reorder " + reorderQty + " " + item.unit + " by " + reorderDate + ". Price-shock risk " + shockBand + " (" + shockScore + "/100), " +
    "wholesale ₹" + wholesaleNow + "/" + item.unit + ". Keep selling price ≥ ₹" + marginGuardPrice + "/" + item.unit + " to protect margin.";
  return { item: { id: item.id, name: item.name, unit: item.unit }, inputs: { stock, footfall, locality }, days,
    weekDemand: Math.round(weekDemand * 10) / 10, dailyAvg: Math.round(dailyAvg * 10) / 10,
    daysOfStock: Math.round(daysOfStock * 10) / 10, stockoutDate, reorderDate, reorderQty,
    wholesaleNow, wholesaleSeries: w, shockScore, shockBand,
    signals: signals.map(x => ({ ...x, points: Math.round(x.points) })),
    marginGuardPrice, alert, dataNote: "Seeded demo data — engine is live, feed is simulated." };
}

function sendJson(res, status, obj) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(obj));
}
async function readBody(req) {
  const chunks = []; for await (const c of req) chunks.push(c);
  if (!chunks.length) return null;
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8")); } catch { return null; }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, "http://" + req.headers.host);
  let path = url.pathname;
  if (path === "/rack") path = "/";
  else if (path.startsWith("/rack/")) path = path.slice(5);
  if (path === "/health") return sendJson(res, 200, { status: "ok", app: "shopsignal",
    uptime_s: Math.round((Date.now() - STARTED_AT) / 1000), time: new Date().toISOString() });
  if (path === "/api/catalog" && req.method === "GET")
    return sendJson(res, 200, { items: CATALOG.map(({ wholesale, ...r }) => ({ ...r, wholesaleNow: wholesale[wholesale.length - 1] })),
      localities: Object.keys(LOCALITIES), dataNote: "Seeded demo data." });
  if (path === "/api/forecast" && req.method === "POST") {
    const b = await readBody(req);
    const item = b && CATALOG.find(x => x.id === b.itemId);
    if (!item) return sendJson(res, 400, { error: "unknown itemId" });
    const stock = Number(b.stock), footfall = Number(b.footfall);
    if (!Number.isFinite(stock) || stock < 0 || !Number.isFinite(footfall) || footfall <= 0)
      return sendJson(res, 400, { error: "stock >= 0 and footfall > 0 required" });
    return sendJson(res, 200, forecast(item, { stock, footfall, locality: LOCALITIES[b.locality] ? b.locality : "neighbourhood" }));
  }
  if (path.startsWith("/api/")) return sendJson(res, 404, { error: "unknown API route" });
  const requested = path === "/" ? "/index.html" : path;
  const filePath = normalize(join(PUBLIC_DIR, requested));
  if (!filePath.startsWith(PUBLIC_DIR)) return sendJson(res, 403, { error: "forbidden" });
  try {
    const data = await readFile(filePath);
    res.writeHead(200, { "Content-Type": MIME[extname(filePath)] || "application/octet-stream" });
    res.end(data);
  } catch { sendJson(res, 404, { error: "not found" }); }
});
if (process.argv[1] === fileURLToPath(import.meta.url))
  server.listen(PORT, () => console.log("shopsignal listening on http://localhost:" + PORT));
export { CATALOG };
