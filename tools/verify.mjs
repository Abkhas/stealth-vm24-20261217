// Verifies every printed count against the campaign data and runs
// the headless bot over all 176 levels. Run: node tools/verify.mjs
import { campaignTotals, levelAt } from "../game/campaign.js";
import { COVER } from "../game/scene.js";
import { TOOLS, scentStrength, windVector } from "../game/wind.js";
import { WARDENS } from "../game/wardens.js";
import { solveCampaign } from "../game/bot.js";

let failures = 0;
function check(name, ok, detail) {
  console.log((ok ? "PASS " : "FAIL ") + name + " " + detail);
  if (!ok) failures++;
}
const totals = campaignTotals();
check("levels", totals.levels === 176, totals.gardens + "x" +
  totals.seasons + "=" + totals.levels);
check("medals", totals.medals === 528, String(totals.medals));
check("terraces", totals.terraces === 11, String(totals.terraces));
check("warden-kinds", WARDENS.length === 12, String(WARDENS.length));
check("tools-priced", TOOLS.length === 6 &&
  TOOLS.every((t) => t.price > 0 && t.loss.length > 8),
  TOOLS.map((t) => t.name + " $" + t.price).join(", "));
const cover = levelAt(COVER.level);
check("cover-level", cover.garden.name === COVER.garden &&
  cover.season.name === COVER.season,
  "L" + COVER.level + " " + cover.garden.name);
check("cover-vial", COVER.vialDollars === 500, "$" + COVER.vialDollars);
const south = windVector(4);
check("scent-downwind", scentStrength(0, 5, south, 9, false) > 0.3,
  scentStrength(0, 5, south, 9, false).toFixed(2));
check("scent-upwind-zero", scentStrength(0, -5, south, 9, false) === 0,
  "upwind smells nothing");
check("wash-quarters", Math.abs(scentStrength(0, 5, south, 9, true) -
  scentStrength(0, 5, south, 9, false) / 4) < 1e-9, "washed = quarter");
const bot = solveCampaign();
check("bot-unseen", bot.unseen === bot.levels,
  bot.unseen + "/" + bot.levels + " unseen");
check("bot-peak", bot.worstPeak < 70, "worst peak " + bot.worstPeak + "%");
console.log("TOTALS " + JSON.stringify({ ...totals,
  botUnseen: bot.unseen, botWorstPeak: bot.worstPeak,
  botSpent: bot.spent }));
if (failures) process.exit(1);
console.log("ALL CHECKS PASS");
