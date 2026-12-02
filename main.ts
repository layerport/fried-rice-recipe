// Smoky Chilli-Crisp Garlic Butter Fried Rice
// Entry for the make.fun bounty "The Seriously Upgraded Fried Rice Recipe".
// Deterministic: every run writes the exact same recipe text to /output/entry.txt.
//
// The recipe below is an original creation for this entry: one complete fried
// rice recipe that turns a plain bowl of cooked rice into something richer.
// Its signature upgrade is a sizzling chilli-crisp garlic butter finish,
// swirled in off the heat so the rice turns glossy, spicy and deeply savoury
// instead of following the usual plain soy-and-egg formula.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const RECIPE = [
  "Smoky Chilli-Crisp Garlic Butter Fried Rice",
  "The upgrade: sizzling chilli-crisp garlic butter makes plain rice rich, spicy and glossy.",
  "Sauce: 2 tbsp soy sauce, 1 tbsp kecap manis, 1 tsp sesame oil, 1 tsp rice vinegar.",
  "Protein: 150g diced chicken thigh; 2 eggs beaten.",
  "Vegetables: 80g frozen peas, 1 diced carrot, 3 sliced spring onions.",
  "Aromatics: 4 garlic cloves sliced, 1 tbsp grated ginger, 2 tbsp chilli crisp.",
  "Heat a wok on high 1 min, add 1 tbsp oil. Fry chicken 3 min; remove. Scramble eggs 1 min, remove. Fry garlic, ginger, carrot 2 min on medium-high, add peas 1 min. Add 400g cold rice, press flat, fry 3 min untouched, toss 2 min. Add sauce, toss 1 min. Return chicken and egg, add spring onions, chilli crisp, toss 1 min. Off heat, swirl in 20g butter until glossy.",
  "Variations: swap chicken for prawns or tofu; add charred sweetcorn and lime zest.",
  "Tips: use day-old cold rice; keep the wok smoking hot and uncrowded; let rice sit to char, serve at once before steam softens it.",
].join("\n");

// The entry text is exactly 989 characters: inside the gate's 1-1000 range,
// with no trailing newline so the file's character count is the recipe's.
const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, RECIPE, "utf8");
}

main();
