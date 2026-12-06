# Brief: MAVRO homepage hero (anidoodle)

Everything the user said is quoted; everything else is mine and marked **[mine]** so it can be vetoed in a line.

| | |
|---|---|
| Kind | "Looping machine": a drawn machine looping beside the headline, replacing the three.js platform scene |
| Medium | Drawn, **Isometric cutaway** (user's pick): flat planes on a true 2:1 grid, three tones per material, no contour lines, crisp edges |
| Subject | "Miniature plant on a loop" (user's pick): an isometric cutaway of a small works. One order tote rides a conveyor through order desk → production → warehouse → dispatch → ledger; every station is wired to one central data core |
| The one idea | **[mine]** One order, carried through every department on one shared record. The headline it backs: "One ERP for manufacturers & distributors." |
| Focal subject / accent | **[mine]** The order tote, in MAVRO blue `#0a48fd`; the data core is the only other brand mark (its three tier plates echo the site's Base / Portals / Premium colours) |
| Light | **[mine]** Daylight from the upper left; cast shadows fall lower right as single flat shapes; no gradients (the style's rule) |
| Shape | **[mine]** 1344 × 1200 (the hero slot is 1.12 : 1 at every desktop size; 642 × 573 at 1440 wide), drawn at 2× for sharpness |
| Background | **[mine]** Transparent: the hero has its own gradient and grid, so the art brings no ground of its own beyond the plant's slab and its shadow |
| Length | **[mine]** One seamless loop of 10 s at 30 fps (300 frames): the tote's full circuit |
| Motion | **[mine]** Only what a real plant does: the conveyor runs, the tote travels and pauses at each station, the station acts (slip printed, press strikes, box packed, truck loaded, ledger stamped), data pulses run along the cables to the core. Something moves every second. Reduced motion shows frame 0, built as a finished picture |
| Sound | **[mine]** Silent (a hero beside a headline) |
| Narration / characters | None **[mine]** (no people: they would need a full figure canon at a size where it cannot read) |
| Delivery | **[mine]** Drawn live in a `<canvas>` on the page from the same pure `draw(frame)` source (transparent, sharp at any pixel density, a few kB instead of a video); frame 0 as the static fallback and for reduced motion |
| Claims | None in the art: no figures, no logos, no text beyond tiny illustrative marks |

## Replaced 2026-12-06: the whole works (`heroFactory.ts`)

The user: "i want a better hero section...it should represent a complete factory, the current one is very small...and i
dont like it". The miniature plant above was replaced by a whole factory site in the same isometric medium: the gate
(cabin, weighbridge, boom barrier), the raw-material yard (two silos, stock, a chimney), the production hall (sawtooth
roof, CNC cells, a press, assembly benches, an AGV, a gantry dropping a part into each blue crate on the conveyor), the
warehouse (pallet racks, a forklift, docks with trucks backed in), a QC lab, the office (rooftop solar, windows that
light when data lands), a car park and a road with trucks in both directions. Thin cyan data lines run from every
building to the office: one record for the whole plant. 12 s loop, 360 frames, 1600 × 1150, frame 0 the poster.
Three layouts were scored (B, large on the right and running off the window's edge, 46, kept; a panorama under a
centred headline 40; full bleed behind the words 33); the user chose B.
