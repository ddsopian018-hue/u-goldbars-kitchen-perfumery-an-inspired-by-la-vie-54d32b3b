/* Kitchen Perfumery v2: bench protocol — weighed g/%, checkpoints, fixes, subs. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "BENCH PROTOCOL, inspired-by La Vie Est Belle (original, public notes). 10.00g concentrate (g/%): blackcurrant abs .60/6, pear .80/8 | iris butter 1.20/12, jasmine abs 1.00/10, orange-blossom abs .80/8 | praline 2.20/22, vanilla abs 1.80/18, patchouli .90/9, tonka abs .70/7 =100%. Test: ÷5=2.00g +8.00g perfumer's alcohol. On 0.01g scale: base first (viscous anchor), heart next (dissolves absolutes), top last (volatile); swirl 2min, rest 1h. Parfum 10+40g alcohol=50g/20% or EDP 7.5+42.5g=50g/15%. Macerate dark/cool, shake daily: D1 sharp pear-cassis, alcohol bite (normal); D7 iris powder, sweetness rounds—flat? +.10g pear; D14 praline-vanilla fused, dry patchouli—harsh? rest 7d. Fixes: too sweet +.20g iris/-.20g praline; flat top +.10g blackcurrant; harsh patchouli -.30g/+.30g vanilla. Subs: iris butter→iris accord; absolutes→10% dilutions (×10, cut alcohol equally); praline→ethyl maltol+benzoin. Safety: 24h patch test, obey IFRA limits, flammable, avoid eyes; label name/date/%.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text);
