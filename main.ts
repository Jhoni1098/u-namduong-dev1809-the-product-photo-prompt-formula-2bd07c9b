// Product Photo Prompt Formula — draft reasoning
//
// Gate: 1-780 chars; task: under 120 words, template + one filled example.
// Judge order: (1) is template+example, (2) locks lighting/background/
// angle/lens/style as slots, (3) reusable by 1-2 word swaps, (4) example
// resolves into a shootable scene, (5) paste-ready and compact.
//
// Draft A (rejected): "Beautiful professional photo of [product] on a nice
// background with good lighting, high quality, 8k." — no locked decisions,
// every seller guesses; "8k" is not a photographic choice.
//
// Draft B (rejected): long prose listing softboxes, reflectors, colour
// temperature, tripod height, retouching steps for a perfume bottle.
// Specific, but ~160 words and welded to glass/reflective products, so
// swapping in a mug or shoe means rewriting half of it.
//
// Draft C (chosen, to tighten after first run): labelled slots in fixed
// order — product, angle, background, surface, lighting, lens, style —
// each with 2-3 concrete options so filling is choosing, not inventing.
// Fixed guards (true colours, soft shadow, no text/hands/clutter) stay
// outside the slots because every listing needs them. Example mirrors
// the template slot-for-slot on a matte ceramic mug, proving reuse and
// showing the angle/lighting actually compose into one scene.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revision after first run: 810 chars broke the 780 gate. Cut filler
// ("large", "weaker", "sharp front-to-back" -> "deep focus") and spent
// the savings on composition ("fills 80% of frame"), a decision sellers
// otherwise guess. Example shortened in parallel so it still mirrors
// the template slot-for-slot.
const ENTRY = [
  "FORMULA: Studio e-commerce photo of [product: material + colour], centred, fills 80% of frame, label to camera, [angle: 45° three-quarter / straight-on / top-down], on [background: seamless white / pastel sweep], [surface: none / oak / marble], [lighting: softbox key left, fill right, rim behind], [lens: 85mm, f/8, deep focus], [style: clean minimal / warm lifestyle], [crop: square 1:1 / 4:5], true colours, soft shadow, controlled reflections, no text, hands, clutter or distortion.",
  "EXAMPLE: Matte sage ceramic mug, centred, fills 80% of frame, 45° three-quarter, seamless warm-white sweep, pale oak surface, softbox key left, fill right, rim behind, 85mm, f/8, deep focus, clean minimal style, square 1:1, true colours, soft shadow, no text, hands, clutter or distortion.",
].join("\n");

const words = ENTRY.trim().split(/\s+/).length;
const chars = [...ENTRY].length;
if (words >= 120) throw new Error(`over word limit: ${words} >= 120`);
if (chars < 1 || chars > 780) throw new Error(`outside gate: ${chars} chars`);
for (const slot of ["angle:", "background:", "lighting:", "lens:", "style:", "EXAMPLE:"]) {
  if (!ENTRY.includes(slot)) throw new Error(`missing slot ${slot}`);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY + "\n", "utf8");
const back = readFileSync(out, "utf8");
if (back !== ENTRY + "\n") throw new Error("read-back mismatch");
console.log(`words=${words} chars=${chars} bytes=${Buffer.byteLength(ENTRY)}`);
console.log(back);
