import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Iced matcha latte (232g + 120g ice): Sift 4g ceremonial matcha. Add 15g water at 75-80°C (never boiling), whisk to a smooth paste, then whisk in 33g more (48g total, 1:12) in a fast W motion 20-30 seconds until frothy and lump-free; stir in 10g honey while warm. Fill a 400ml glass with 120g ice, pour in 170g cold whole milk, then pour matcha slowly over the ice last for clean layers. Stir before drinking. Tip: this strong 1:12 concentrate balances out as the ice melts and dilutes it.";

// Guard: the declared 232g total must equal the sum of its components
// (4g matcha + 48g water + 10g honey + 170g milk), and the entry text
// must be non-empty with no stray leading/trailing whitespace.
const declaredTotalG = 232;
const componentSumG = [4, 48, 10, 170].reduce((sum, g) => sum + g, 0);
if (componentSumG !== declaredTotalG) {
  throw new Error(
    `recipe total mismatch: components sum to ${componentSumG}g, declared ${declaredTotalG}g`,
  );
}
if (entry.length === 0 || entry.trim() !== entry) {
  throw new Error("entry text must be non-empty without surrounding whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (outputDir.trim().length === 0) {
  throw new Error("MAKEFUN_OUTPUT_DIR must not be blank");
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
