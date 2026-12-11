const $ = id => document.getElementById(id);
let catalog = [];
async function init() {
  const h = await (await fetch("health")).json();
  $("health").textContent = "Server: " + h.status + " · " + h.app;
  const c = await (await fetch("api/catalog")).json();
  catalog = c.items;
  $("item").innerHTML = catalog.map(i => `<option value="${i.id}">${i.name} — wholesale ₹${i.wholesaleNow}/${i.unit}</option>`).join("");
  $("locality").innerHTML = c.localities.map(l => `<option>${l}</option>`).join("");
  syncUnit(); run();
}
function syncUnit() { const i = catalog.find(x => x.id === $("item").value); if (i) $("unit").textContent = i.unit; }
$("item").addEventListener("change", syncUnit);
$("f").addEventListener("submit", e => { e.preventDefault(); run(); });
$("copy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText($("alert").value); $("copied").textContent = "Copied ✓"; }
  catch { $("alert").select(); document.execCommand("copy"); $("copied").textContent = "Copied ✓"; }
});
function chart(days, unit) {
  const max = Math.max(...days.map(d => d.demand));
  const bars = days.map((d, i) => {
    const h = Math.round(d.demand / max * 110);
    return `<g><rect x="${20 + i * 78}" y="${130 - h}" width="52" height="${h}" rx="6" fill="#22c55e"/>
      <text x="${46 + i * 78}" y="150" fill="#cbd5e1" text-anchor="middle" font-size="12">${d.weekday}</text>
      <text x="${46 + i * 78}" y="${120 - h}" fill="#e2e8f0" text-anchor="middle" font-size="12">${d.demand}</text></g>`;
  }).join("");
  return `<svg viewBox="0 0 580 165" width="100%" role="img" aria-label="7-day demand forecast in ${unit}">${bars}</svg>`;
}
async function run() {
  $("err").textContent = "";
  const body = { itemId: $("item").value, stock: Number($("stock").value),
    footfall: Number($("footfall").value), locality: $("locality").value };
  const r = await fetch("api/forecast", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const d = await r.json();
  if (!r.ok) { $("err").textContent = d.error || "Something went wrong"; return; }
  $("out").classList.remove("hidden");
  $("headline").innerHTML = `<div class="grid">
    <div class="stat"><b>${d.weekDemand} ${d.item.unit}</b><span>7-day demand forecast</span></div>
    <div class="stat"><b>${d.daysOfStock} days</b><span>stock lasts · out by ${d.stockoutDate}</span></div>
    <div class="stat"><b>${d.reorderQty} ${d.item.unit}</b><span>reorder by ${d.reorderDate}</span></div>
    <div class="stat"><b class="band-${d.shockBand}">${d.shockBand} ${d.shockScore}/100</b><span>price-shock risk · wholesale ₹${d.wholesaleNow}/${d.item.unit}</span></div>
    <div class="stat"><b>₹${d.marginGuardPrice}</b><span>margin-guard selling price /${d.item.unit}</span></div></div>`;
  $("chart").innerHTML = chart(d.days, d.item.unit);
  $("days").innerHTML = "<table><tr><th>Day</th><th>Date</th><th>Demand</th></tr>" +
    d.days.map(x => `<tr><td>${x.weekday}</td><td>${x.date}</td><td>${x.demand} ${d.item.unit}</td></tr>`).join("") + "</table>";
  $("signals").innerHTML = d.signals.map(s =>
    `<p>${s.name}: <b>${s.value}${s.unit}</b> → ${s.points} pts</p><div class="bar"><i style="width:${Math.min(100, s.points * 2.5)}%"></i></div>`).join("") +
    `<p class="note">${d.dataNote}</p>`;
  $("alert").value = d.alert;
}
init().catch(e => { $("err").textContent = "Could not reach server: " + e.message; });
