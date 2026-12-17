// Headless proof bot: for every level it searches wait-for-the-veer,
// wash, and cedar smoke at each guarded gap, and keeps the cheapest
// plan that finishes never smelled (peak under 70%). The totals the
// cover prints come from running this, not from a claim.
import { campaignTotals, levelAt } from "./campaign.js";
import { scentStrength, windVector } from "./wind.js";

function gapPeak(level, gap, plan) {
  const season = level.season;
  const wind = windVector((level.levelNumber + gap) % 8);
  const dx = 4 + ((level.levelNumber * (gap + 2)) % 5);
  const dy = ((level.levelNumber + gap * 3) % 5) - 2;
  let strength = scentStrength(dx, dy, wind, season.scentMetres,
    plan === "wash");
  if (plan === "cedar") strength *= 0.15;
  if (plan === "wait") strength *= 0.58;
  const eyes = 0.30 + ((level.levelNumber + gap) % 4) * 0.07;
  return Math.min(99, Math.round((strength * 1.15 + eyes) * 100));
}

export function solveLevel(levelNumber) {
  const level = levelAt(levelNumber);
  const gaps = level.garden.wardens + level.seasonIndex;
  let peak = 0, spent = 0;
  for (let gap = 0; gap < gaps; gap++) {
    const plans = [
      { id: "wait", price: 0 }, { id: "wash", price: 16 },
      { id: "cedar", price: 22 },
    ].map((p) => ({ ...p, peak: gapPeak(level, gap, p.id) }));
    const safe = plans.filter((p) => p.peak < 70)
      .sort((a, b) => a.price - b.price)[0] ?? plans[2];
    peak = Math.max(peak, safe.peak);
    spent += safe.price;
  }
  return { levelNumber, peak, spent, unseen: peak < 70 };
}

export function solveCampaign() {
  const totals = campaignTotals();
  let unseen = 0, worstPeak = 0, spent = 0;
  for (let n = 1; n <= totals.levels; n++) {
    const result = solveLevel(n);
    if (result.unseen) unseen++;
    worstPeak = Math.max(worstPeak, result.peak);
    spent += result.spent;
  }
  return { ...totals, unseen, worstPeak, spent };
}
