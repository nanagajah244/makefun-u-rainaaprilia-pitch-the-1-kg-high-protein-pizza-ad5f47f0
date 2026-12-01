// Pitch the 1 kg High-Protein Pizza — make.fun entry.
// Writes one pitch (1-600 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "One kilo of pizza, 110 g of protein, zero diet-food sadness. Start with 300 g high-protein bread flour for a chewy, blistered crust, spread a garlicky tomato sauce, then load 150 g sliced chicken breast (46 g protein), 120 g bubbling low-fat mozzarella and 60 g cottage cheese folded into the sauce. Finish with red onion, chilli flakes and basil. Bake at 250°C for 12 minutes in your home oven until the edges char and the cheese blisters. A whole kilo, a proper pizza — it eats like a cheat meal and fuels like a gym meal.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, PITCH, "utf8");
