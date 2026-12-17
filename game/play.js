// Playable top-down stealth: WASD/arrows move, Shift sprint (scent
// plume grows), C crouch in a hedge, 1 wash at a basin ($16),
// 2 cedar smoke ($22), R retry, T next level. Guards patrol with
// vision cones; your scent plume blows downwind and any warden
// inside it fills the detection meter toward naming the vial.
import { levelAt } from "./campaign.js";
import { COVER_WARDENS } from "./wardens.js";
import { TOOLS, WIND_POINTS, gradeFor, scentStrength, windVector }
  from "./wind.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const W = canvas.width, H = canvas.height;
let levelNumber = 113, state = null;
const keys = new Set();
addEventListener("keydown", (e) => { keys.add(e.key.toLowerCase());
  if (e.key === "r" || e.key === "R") start(levelNumber);
  if (e.key === "t" || e.key === "T") start(levelNumber % 176 + 1);
  if (e.key === "1") wash();
  if (e.key === "2") cedar();
});
addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));

function start(n) {
  levelNumber = n;
  const level = levelAt(n);
  state = { level, t: 0, windPoint: 0, veerIn: level.season.veerSeconds,
    player: { x: 90, y: H - 90 }, vial: false, peak: 0, detect: 0,
    purse: 118, spent: 0, washedUntil: -1, smokeUntil: -1,
    done: "", hedges: [], basins: [], wardens: [] };
  for (let i = 0; i < 9; i++) state.hedges.push({
    x: 140 + (i % 3) * 260 + (i * 37) % 60, y: 110 + Math.floor(i / 3) * 170,
    w: 150, h: 34 });
  for (let i = 0; i < 4; i++) state.basins.push({
    x: 180 + i * 220, y: i % 2 ? H - 110 : 120, r: 30 });
  COVER_WARDENS.forEach((w, i) => state.wardens.push({
    ...w, x: w.x * W, y: w.y * H, phase: i * 1.7,
    homeX: w.x * W, homeY: w.y * H }));
}
function nearBasin() {
  return state.basins.some((b) =>
    Math.hypot(b.x - state.player.x, b.y - state.player.y) < 56);
}
function wash() {
  if (!nearBasin() || state.purse < 16 || state.done) return;
  state.purse -= 16; state.spent += 16;
  state.washedUntil = state.t + 20; state.detect *= 0.4;
}
function cedar() {
  if (state.purse < 22 || state.done) return;
  state.purse -= 22; state.spent += 22;
  state.smokeUntil = state.t + 6;
}
function inHedge(p) {
  return state.hedges.some((h) => p.x > h.x && p.x < h.x + h.w &&
    p.y > h.y && p.y < h.y + h.h);
}
function step(dt) {
  if (state.done) return;
  state.t += dt; state.veerIn -= dt;
  if (state.veerIn <= 0) { state.windPoint = (state.windPoint + 2) % 8;
    state.veerIn = state.level.season.veerSeconds; }
  const sprint = keys.has("shift");
  const speed = sprint ? 215 : 130;
  const p = state.player;
  if (keys.has("a") || keys.has("arrowleft")) p.x -= speed * dt;
  if (keys.has("d") || keys.has("arrowright")) p.x += speed * dt;
  if (keys.has("w") || keys.has("arrowup")) p.y -= speed * dt;
  if (keys.has("s") || keys.has("arrowdown")) p.y += speed * dt;
  p.x = Math.max(24, Math.min(W - 24, p.x));
  p.y = Math.max(70, Math.min(H - 24, p.y));
  if (!state.vial && Math.hypot(p.x - (W - 90), p.y - 110) < 34)
    state.vial = true;
  const wind = windVector(state.windPoint);
  const washed = state.t < state.washedUntil;
  const smoked = state.t < state.smokeUntil;
  let threat = 0;
  for (const w of state.wardens) {
    w.x = w.homeX + Math.sin(state.t * 0.35 + w.phase) * 70;
    w.y = w.homeY + Math.cos(state.t * 0.27 + w.phase) * 34;
    const dx = (w.x - p.x) / 46, dy = (w.y - p.y) / 46;
    let s = scentStrength(dx, dy, wind, state.level.season.scentMetres,
      washed);
    if (smoked) s *= 0.15;
    if (sprint) s *= 1.35;
    const dist = Math.hypot(w.x - p.x, w.y - p.y);
    const seen = dist < 190 && !inHedge(p) ? (1 - dist / 190) * 0.5 : 0;
    threat = Math.max(threat, s, seen);
  }
  state.detect = Math.max(0, Math.min(100,
    state.detect + (threat > 0.12 ? threat * 26 : -9) * dt));
  state.peak = Math.max(state.peak, state.detect);
  if (state.detect >= 100) state.done = "CAUGHT · SHE HAS THE VIAL";
  if (state.vial && p.x < 70 && p.y > H - 80)
    state.done = gradeFor(state.peak, state.peak < 70 ? 3 : 2);
}
function draw() {
  ctx.fillStyle = "#14231c"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#1d3327";
  for (let i = 0; i < 12; i++) ctx.fillRect(0, i * 54, W, 26);
  const wind = windVector(state.windPoint);
  const p = state.player;
  ctx.fillStyle = "rgba(232,197,110,0.20)";
  ctx.beginPath(); ctx.moveTo(p.x, p.y);
  ctx.lineTo(p.x + wind.x * 410 - wind.y * 90, p.y + wind.y * 410 + wind.x * 90);
  ctx.lineTo(p.x + wind.x * 410 + wind.y * 90, p.y + wind.y * 410 - wind.x * 90);
  ctx.closePath(); ctx.fill();
  for (const h of state.hedges) { ctx.fillStyle = "#2e5d3a";
    ctx.fillRect(h.x, h.y, h.w, h.h); ctx.fillStyle = "#7fae6d";
    for (let i = 0; i < 8; i++) ctx.fillRect(h.x + i * 19, h.y + 4, 9, 9); }
  for (const b of state.basins) { ctx.fillStyle = "#7fb6c9";
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill();
    ctx.fillStyle = "#eaf6fb"; ctx.font = "bold 12px sans-serif";
    ctx.fillText("BASIN $16", b.x - 30, b.y + 4); }
  ctx.fillStyle = "#e8c56e"; ctx.fillRect(W - 108, 92, 36, 36);
  ctx.fillStyle = "#20180a"; ctx.font = "bold 13px sans-serif";
  ctx.fillText("VIAL", W - 104, 115);
  ctx.fillStyle = "#9fd8a8"; ctx.fillRect(28, H - 78, 58, 44);
  ctx.fillStyle = "#10231a"; ctx.fillText("EXIT", 40, H - 50);
  for (const w of state.wardens) {
    ctx.fillStyle = "rgba(240,120,90,0.25)";
    ctx.beginPath(); ctx.moveTo(w.x, w.y);
    ctx.arc(w.x, w.y, 150, w.facing - 0.5, w.facing + 0.5);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#e8e3d5"; ctx.beginPath();
    ctx.arc(w.x, w.y, 15, 0, 7); ctx.fill();
    ctx.fillStyle = "#5a2d20"; ctx.beginPath();
    ctx.arc(w.x, w.y - 4, 9, 0, 7); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "bold 12px sans-serif";
    ctx.fillText(w.name, w.x - 34, w.y - 24);
  }
  ctx.fillStyle = "#f4d35e"; ctx.beginPath();
  ctx.arc(p.x, p.y, 15, 0, 7); ctx.fill();
  ctx.fillStyle = "#20180a"; ctx.font = "bold 12px sans-serif";
  ctx.fillText(state.vial ? "YOU · VIAL" : "YOU", p.x - 24, p.y - 24);
  ctx.fillStyle = "#0d1712"; ctx.fillRect(0, 0, W, 52);
  ctx.fillStyle = "#f2ead8"; ctx.font = "bold 19px sans-serif";
  ctx.fillText("L" + levelNumber + " " + state.level.garden.name +
    " · " + state.level.season.name, 16, 32);
  ctx.font = "bold 16px sans-serif";
  ctx.fillText("WIND " + WIND_POINTS[state.windPoint] + " veers " +
    Math.ceil(state.veerIn) + "s · purse $" + state.purse, 560, 32);
  ctx.fillStyle = "#3a2c22"; ctx.fillRect(16, 58, 300, 16);
  ctx.fillStyle = state.detect > 70 ? "#e4572e" : "#e8c56e";
  ctx.fillRect(16, 58, 3 * state.detect, 16);
  ctx.fillStyle = "#fff"; ctx.font = "bold 12px sans-serif";
  ctx.fillText("SMELLED " + Math.round(state.detect) + "%", 20, 70);
  ctx.fillText("WASD move · Shift sprint · 1 wash $16 · 2 cedar $22 · " +
    "R retry · T next", 340, 70);
  if (state.done) { ctx.fillStyle = "rgba(10,16,12,0.82)";
    ctx.fillRect(220, 240, 584, 130); ctx.fillStyle = "#f4d35e";
    ctx.font = "bold 34px sans-serif"; ctx.fillText(state.done, 260, 300);
    ctx.fillStyle = "#fff"; ctx.font = "18px sans-serif";
    ctx.fillText("peak " + Math.round(state.peak) + "% · spent $" +
      state.spent + " · T next level", 300, 338); }
}
let last = performance.now();
function frame(now) {
  step(Math.min(0.05, (now - last) / 1000)); last = now; draw();
  requestAnimationFrame(frame);
}
start(113);
requestAnimationFrame(frame);
export { TOOLS };
