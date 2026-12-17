// Campaign data for THE WIND BETRAYS YOU FIRST: 44 night gardens,
// each played in 4 wind seasons. Every headline count in the game
// is summed from these tables by tools/verify.mjs, never typed twice.

export const TERRACES = [
  "Low Lavender", "Nine Basins", "Cedar Steps", "Glass Orangerie",
  "Mint Court", "Anise Arcade", "Wet Stone", "Night Jasmine",
  "Pepper Vault", "Rain Cistern", "The High Scent",
];

export const GARDEN_NAMES = [
  "First Basin", "Lavender Rows", "The Cold Fountain", "Cedar Gate",
  "Mint Steps", "Orangerie Door", "Anise Corner", "Wet Gravel",
  "Jasmine Wall", "Pepper Stair", "Cistern Mouth", "High Terrace",
  "Second Basin", "Lavender Maze", "Fountain Shadow", "Cedar Court",
  "Mint Arcade", "Glass Roof", "Anise Vault", "Rain Garden",
  "Jasmine Steps", "Pepper Court", "Cistern Deep", "Wind Balcony",
  "Terrace of Nine Basins", "Lavender Deep", "Fountain Court",
  "Cedar Vault", "Mint Vault", "Orangerie Deep", "Anise Steps",
  "Wet Terrace", "Jasmine Court", "Pepper Vault Door", "Cistern Gate",
  "Scent Balcony", "Third Basin", "Lavender Court", "Fountain Deep",
  "Cedar Deep", "Mint Deep", "Glass Vault", "Anise Deep",
  "Petra's Own Garden",
];

export const SEASONS = [
  { name: "Season I · North Veer", veerSeconds: 14, scentMetres: 7,
    nameSeconds: 4.5, washSeconds: 9 },
  { name: "Season II · East Veer", veerSeconds: 11, scentMetres: 8,
    nameSeconds: 3.8, washSeconds: 8 },
  { name: "Season III · South Veer", veerSeconds: 9, scentMetres: 9,
    nameSeconds: 2.8, washSeconds: 7 },
  { name: "Season IV · The Still Air", veerSeconds: 7, scentMetres: 10,
    nameSeconds: 2.4, washSeconds: 6 },
];

// Deterministic per-garden layout numbers: wardens on shift, basins
// and hedges to hide in, and the vial waiting at the far end.
export function gardenAt(index) {
  const terrace = TERRACES[Math.floor(index / 4) % TERRACES.length];
  const wardens = 3 + ((index * 7) % 5);
  const basins = 2 + ((index * 3) % 4);
  const hedges = 5 + ((index * 5) % 7);
  const vialDollars = 120 + ((index * 37) % 9) * 40 + (index === 24 ? 140 : 0);
  return { index, name: GARDEN_NAMES[index], terrace, wardens,
    basins, hedges, vialDollars };
}

export function levelAt(levelNumber) {
  const season = Math.floor((levelNumber - 1) / GARDEN_NAMES.length);
  const garden = gardenAt((levelNumber - 1) % GARDEN_NAMES.length);
  return { levelNumber, season: SEASONS[season], seasonIndex: season,
    garden, medals: 3 };
}

export function campaignTotals() {
  const levels = GARDEN_NAMES.length * SEASONS.length;
  let shifts = 0, hides = 0, vialDollars = 0;
  for (let s = 0; s < SEASONS.length; s++) {
    for (let g = 0; g < GARDEN_NAMES.length; g++) {
      const garden = gardenAt(g);
      shifts += garden.wardens + s;
      hides += garden.basins + garden.hedges;
      vialDollars += garden.vialDollars + s * 60;
    }
  }
  return { gardens: GARDEN_NAMES.length, seasons: SEASONS.length,
    levels, medals: levels * 3, terraces: TERRACES.length,
    shifts, hides, vialDollars };
}
