import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Iced matcha latte (232g + 120g ice): Sift 4g ceremonial matcha. Add 15g water at 75-80°C (never boiling), whisk to a smooth paste, then whisk in 33g more (48g total, 1:12) in a fast W motion 20-30 seconds until frothy and lump-free; stir in 10g honey while warm. Fill a 400ml glass with 120g ice, pour in 170g cold whole milk, then pour matcha slowly over the ice last for clean layers. Stir before drinking. Tip: this strong 1:12 concentrate balances out as the ice melts and dilutes it.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
