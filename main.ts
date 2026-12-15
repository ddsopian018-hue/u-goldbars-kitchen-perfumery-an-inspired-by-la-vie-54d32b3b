/* Kitchen perfumery bench card.
   This entry is a single weighed protocol: it prints nothing to the
   terminal and instead materialises the recipe as entry.txt inside
   whatever directory the grader hands us through MAKEFUN_OUTPUT_DIR.
   Keeping the whole protocol in one literal makes the output byte
   stable across runs, which is what a bench sheet wants: the same
   grams, the same checkpoints, the same fixes, every single time. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* The recipe itself, weighed for a 10.00g concentrate. Percentages
   sit beside every gram figure so the batch scales by simple
   multiplication, and the alcohol maths for both parfum and EDP
   strengths is spelled out inline for a kitchen scale. */
const recipe =
  "BENCH PROTOCOL, inspired-by La Vie Est Belle (original, public notes). 10.00g concentrate (g/%): blackcurrant abs .60/6, pear .80/8 | iris butter 1.20/12, jasmine abs 1.00/10, orange-blossom abs .80/8 | praline 2.20/22, vanilla abs 1.80/18, patchouli .90/9, tonka abs .70/7 =100%. Test: ÷5=2.00g +8.00g perfumer's alcohol. On 0.01g scale: base first (viscous anchor), heart next (dissolves absolutes), top last (volatile); swirl 2min, rest 1h. Parfum 10+40g alcohol=50g/20% or EDP 7.5+42.5g=50g/15%. Macerate dark/cool, shake daily: D1 sharp pear-cassis, alcohol bite (normal); D7 iris powder, sweetness rounds—flat? +.10g pear; D14 praline-vanilla fused, dry patchouli—harsh? rest 7d. Fixes: too sweet +.20g iris/-.20g praline; flat top +.10g blackcurrant; harsh patchouli -.30g/+.30g vanilla. Subs: iris butter→iris accord; absolutes→10% dilutions (×10, cut alcohol equally); praline→ethyl maltol+benzoin. Safety: 24h patch test, obey IFRA limits, flammable, avoid eyes; label name/date/%.";

/* Resolve the destination the way the kit expects: honour the
   environment variable when present, otherwise fall back to the
   conventional /output mount used by the grading sandbox. */
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

/* Create the folder if the grader gave us a fresh path that does
   not exist yet, then drop the bench card in as entry.txt. */
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), recipe);
/* Bench note: weigh, swirl, rest, macerate — patience is an ingredient. */
