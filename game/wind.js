// The wind and scent rules: the one system every other file obeys.
// Your scent travels downwind in a widening plume. A warden inside
// the plume smells the stolen vial and starts naming it; a warden
// upwind of you smells nothing at all, however close she stands.

export const WIND_POINTS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

export function windVector(pointIndex) {
  const angle = (pointIndex * Math.PI) / 4 - Math.PI / 2;
  return { x: Math.cos(angle), y: Math.sin(angle) };
}

// How strongly a warden at (dx, dy) from you smells you: 0 upwind,
// rising with alignment to the wind and falling with distance.
// A washed thief (scent 0.25) is smelled at a quarter strength.
export function scentStrength(dx, dy, wind, scentMetres, washed) {
  const dist = Math.hypot(dx, dy);
  if (dist < 0.001 || dist > scentMetres) return 0;
  const align = (dx * wind.x + dy * wind.y) / dist;
  if (align < 0.35) return 0;
  const reach = 1 - dist / scentMetres;
  return align * reach * (washed ? 0.25 : 1);
}

// Seconds until a warden who smells you at this strength names the
// vial out loud. Petra, the Master Nose, names it fastest.
export function secondsToName(strength, season, isPetra) {
  if (strength <= 0) return Infinity;
  const base = isPetra ? season.nameSeconds : season.nameSeconds + 1.7;
  return base / Math.max(strength, 0.08) * 0.55;
}

export const TOOLS = [
  { id: "wash", name: "Basin wash", price: 16, key: "1",
    gain: "scent falls to a quarter for 20s",
    loss: "lose the $60 time medal, wet footprints 10s" },
  { id: "cedar", name: "Cedar smoke", price: 22, key: "2",
    gain: "smoke blinds every nose downwind 6s",
    loss: "smoke marks the garden you lit it in" },
  { id: "pepper", name: "Pepper pouch", price: 9, key: "3",
    gain: "nearest warden sneezes, naming resets",
    loss: "she tells Petra which way you ran" },
  { id: "cloak", name: "Wet cloak", price: 27, key: "4",
    gain: "scent plume halves for the whole garden",
    loss: "you move at crouch speed, no sprint" },
  { id: "anise", name: "Anise decoy", price: 14, key: "5",
    gain: "a stronger false scent blooms 8m away",
    loss: "wardens search the decoy, then the hedges" },
  { id: "bellows", name: "Garden bellows", price: 48, key: "6",
    gain: "wind reverses for 5s, plume blows back",
    loss: "the bellows wheeze is heard two gardens over" },
];

export const MEDALS = [
  { name: "Vial taken", rule: "reach the exit carrying the vial" },
  { name: "Under the veer", rule: "finish before the wind veers twice" },
  { name: "Never smelled", rule: "detection peak stays under 70%" },
];

export function gradeFor(peakPercent, medals) {
  if (peakPercent < 70 && medals === 3) return "S · NEVER SMELLED";
  if (peakPercent < 85) return "A · A BREATH OF YOU";
  if (peakPercent < 100) return "B · NAMED, NOT CAUGHT";
  return "CAUGHT · SHE HAS THE VIAL";
}
