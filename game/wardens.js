// The twelve warden kinds of the perfume house. Each smells or
// sees differently, so the safe route changes with who is on shift.

export const WARDENS = [
  { kind: "Master Nose", name: "Petra Vane", nose: 1.0, eyes: 0.8,
    tell: "names the vial in 2.8s downwind, Season III" },
  { kind: "Basin Keeper", name: "Odile Roux", nose: 0.7, eyes: 0.9,
    tell: "watches the basins, counts wet footprints" },
  { kind: "Lavender Cutter", name: "Bram Hols", nose: 0.6, eyes: 1.0,
    tell: "cuts a hedge row each veer, cover shrinks" },
  { kind: "Cedar Tender", name: "Ines Marr", nose: 0.8, eyes: 0.7,
    tell: "smells cedar smoke and comes to look" },
  { kind: "Mint Girl", name: "Suki Tan", nose: 0.5, eyes: 1.1,
    tell: "fast patrol, short nose, sharp eyes" },
  { kind: "Orangerie Guard", name: "Tomas Rey", nose: 0.4, eyes: 1.2,
    tell: "glasshouse glare doubles his vision cone" },
  { kind: "Anise Blender", name: "Mara Quill", nose: 0.9, eyes: 0.6,
    tell: "anise decoys fool her half as long" },
  { kind: "Rain Watch", name: "Elif Sorn", nose: 0.6, eyes: 0.8,
    tell: "rain washes scent, she patrols the dry paths" },
  { kind: "Pepper Porter", name: "Jonas Pelt", nose: 0.3, eyes: 1.0,
    tell: "pepper-proof, carries the heavy lantern" },
  { kind: "Cistern Diver", name: "Ruth Vane", nose: 0.7, eyes: 0.7,
    tell: "Petra's sister, hears splashing two basins off" },
  { kind: "Jasmine Picker", name: "Ana Lior", nose: 0.8, eyes: 0.9,
    tell: "picks toward the strongest scent, slowly" },
  { kind: "Gate Nose", name: "Cato Brell", nose: 0.9, eyes: 1.0,
    tell: "stands at the exit, smells everyone who leaves" },
];

export function wardenForShift(gardenIndex, seasonIndex, slot) {
  const pick = (gardenIndex * 3 + seasonIndex * 5 + slot * 7) % WARDENS.length;
  return WARDENS[pick];
}

// The five wardens holding the cover garden, level 113: the Terrace
// of Nine Basins in Season III, with their live countdowns.
export const COVER_WARDENS = [
  { name: "Petra Vane", kind: "Master Nose", x: 0.66, y: 0.34,
    facing: 2.6, countdown: "names the vial in 2.8s" },
  { name: "Odile Roux", kind: "Basin Keeper", x: 0.30, y: 0.62,
    facing: 0.4, countdown: "counts wet prints in 5.0s" },
  { name: "Bram Hols", kind: "Lavender Cutter", x: 0.48, y: 0.22,
    facing: 1.4, countdown: "cuts your hedge in 6.0s" },
  { name: "Ines Marr", kind: "Cedar Tender", x: 0.82, y: 0.66,
    facing: 3.4, countdown: "smells cedar in 3.8s" },
  { name: "Cato Brell", kind: "Gate Nose", x: 0.92, y: 0.30,
    facing: 3.1, countdown: "smells the gate in 4.2s" },
];
