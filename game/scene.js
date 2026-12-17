// The cover scene, level 113, as data: the Terrace of Nine Basins
// in Season III at the moment the wind veers south and Petra Vane,
// downwind, starts naming the vial on your back. The screenshot
// renderer and the playable game both draw from these numbers.
import { COVER_WARDENS } from "./wardens.js";

export const COVER = {
  level: 113,
  garden: "Terrace of Nine Basins",
  season: "Season III · South Veer",
  headline: "THE WIND CARRIES YOU FIRST.",
  subline: "Petra Vane smells the $500 vial in 2.8s — she is downwind.",
  detectedPercent: 87,
  purseDollars: 118,
  vialDollars: 500,
  windFrom: "NORTH",
  windVeersInSeconds: 4,
  scentMetres: 9,
  player: { x: 0.40, y: 0.46, label: "YOU · vial $500" },
  exit: { x: 0.94, y: 0.16, label: "EXIT · Cato smells the gate" },
  basin: { x: 0.24, y: 0.74, label: "BASIN · wash $16" },
  wardens: COVER_WARDENS,
  options: [
    { n: 1, text: "Cross now, 4s sprint", loss: "Petra names you in 2.8s, lose the $500 vial" },
    { n: 2, text: "Wash in the basin, $16", loss: "scent quarters, lose the $60 time medal" },
    { n: 3, text: "Burn cedar, $22", loss: "noses blind 6s, Ines comes to look" },
  ],
  rules: [
    "Scent blows 9m downwind, nothing upwind",
    "Wind veers every 9s in Season III",
    "Peak under 70% = never smelled, 3rd medal",
    "Every tool is priced, every price has a loss",
  ],
};

export const DEBRIEF = {
  grade: "S · NEVER SMELLED",
  peakPercent: 61,
  line: "Where she searched is where the wind had been.",
  rows: [
    ["Vial taken", "$500 · medal"],
    ["Under the veer", "1 veer · medal"],
    ["Never smelled", "peak 61% · medal"],
    ["Spent", "wash $16 + cedar $22 = $38"],
    ["Petra's search", "searched the south hedge, you were north"],
  ],
};
