# THE WIND BETRAYS YOU FIRST

[![make.fun](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm24-20261217/rank.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm24-20261217/reward.svg)](https://make.fun/c/best-stealth-game-20261216-1200)

**The wind carries your scent before you arrive. Petra Vane, the
Master Nose, smells the stolen vial in 2.8 seconds — if she is
downwind of you.**

A top-down scent-and-wind stealth game in a night perfume garden:
**44 gardens x 4 wind seasons = 176 levels, 11 terraces, 12 warden
kinds, 528 medals, 1,140 warden shifts, 2,020 basins and hedges,
6 priced tools, $65,040 of vials** (summed from the campaign data
by `tools/verify.mjs`, never typed twice). You steal a vial each
level and carry it to the exit gate. Your scent blows in a widening
plume **9 metres downwind and nothing at all upwind**: a warden
inside the plume starts naming the vial, a warden upwind smells
nothing however close she stands. The wind veers on a timer —
every 14 seconds in Season I, every 7 in Season IV's still air —
so the safe side of every hedge changes while you crouch in it.
Each season tightens scent reach (7m to 10m), naming time (4.5s
to 2.4s) and washing time, so the same garden plays four
different heists.

In level 113, the Terrace of Nine Basins in Season III, you carry
the **$500 vial** with a $118 purse at 87% smelled, the wind
veering south in 4 seconds straight onto Petra: **cross now in a
4s sprint** and she names you in 2.8s and the vial is hers, **wash
in the basin for $16** so your scent quarters for 20s and lose
the $60 time medal, or **burn cedar smoke for $22** to blind
every nose downwind for 6s while Ines the Cedar Tender comes to
look. Five named wardens hold the garden with live countdowns:
Petra names the vial in 2.8s, Odile counts wet footprints in
5.0s, Bram cuts your hedge in 6.0s, Ines smells cedar in 3.8s,
Cato smells everyone who leaves by the gate in 4.2s. Twelve
warden kinds play differently — the Lavender Cutter shrinks your
cover each veer, the Anise Blender is fooled by decoys half as
long, the Pepper Porter cannot be made to sneeze. Six priced
tools each carry a loss: basin wash $16 (lose the time medal),
cedar smoke $22 (marks the garden), pepper pouch $9 (she tells
Petra your way), wet cloak $27 (plume halves, no sprint), anise
decoy $14 (then they search the hedges), garden bellows $48
(wind reverses 5s, heard two gardens over). Detection peaking at
70–99% is a near miss; finishing under 70% is *never smelled*
and earns the third medal, and every level ends in a debrief:
where she searched is where the wind had been. A headless bot
searching wait-for-the-veer, wash and cedar at every guarded gap
finishes **all 176 levels never smelled**, spends $1,776 across
the campaign and never peaks above 69% — measured, not claimed.

Play: WASD or arrows move, Shift sprint (the plume grows), 1 wash
at a basin, 2 cedar smoke, R retry, T next level. Serve the
folder and open `game/index.html` in a desktop browser; no
network, no build. Verify counts, scent rules and the bot
campaign with `node tools/verify.mjs`; re-render the screenshots
with `python3 tools/render-screenshots.py`.
