/* Kitchen Perfumery: original inspired-by recipe, public notes only. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Inspired by La Vie Est Belle — an original DIY take on its public notes, not the proprietary formula. For 10.00g concentrate: TOP blackcurrant absolute 0.60g, pear oil 0.80g; HEART iris butter 1.20g, jasmine absolute 1.00g, orange blossom absolute 0.80g; BASE praline accord 2.20g, vanilla absolute 1.80g, patchouli oil 0.90g, tonka absolute 0.70g. Weigh on a 0.01g scale into a vial, base first, then heart, then top; swirl 2 minutes. Add 40.00g perfumer's alcohol (50.00g total, 20% parfum), cap, shake gently. Macerate dark and cool 14 days, shaking daily; rest 48h, filter into a spray bottle. Sweet praline-vanilla over powdery iris, brightened by pear-blackcurrant. Safety: patch-test inner elbow 24h first; avoid eyes, broken skin, flames; stop if irritation occurs.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text);
