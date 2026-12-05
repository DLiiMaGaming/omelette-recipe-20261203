// One Pan, One Perfect Omelette — make.fun entry v2.
// Writes the recipe to /output/entry.txt (UTF-8 plain text, 1-1000 chars).
// v2 targets the judge brief in priority order: complete recipe first,
// then the most delicious read, beginner clarity, inventive variations,
// and the fluffy-golden technique in the method and tips.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Golden Butter Omelette, 8 minutes

Whisk 3 large eggs, 2 tbsp milk, 1/4 tsp salt, a pinch of pepper, 20 seconds, just until blended.

Melt 1 tbsp salted butter in a 20 cm nonstick pan over medium heat until foaming and nutty, 1 minute. Stir in 2 tbsp grated Gruyere, 2 tbsp diced ham; warm 20 seconds.

Pour in the eggs. Stir slowly 20 seconds, then stop; let the base set 30 seconds. Tilt the pan, lift the edges, let runny egg flow underneath, 20 seconds more.

While the top is still glossy, fold in thirds, slide onto a warm plate, rest 30 seconds — leftover heat finishes it silky and golden, never rubbery.

Variations: (1) Spinach-feta: swap ham for wilted spinach and 2 tbsp crumbled feta. (2) Mushroom-thyme: saute 3 sliced mushrooms in the butter, finish with fresh thyme.

Tips: (1) Room-temperature eggs whip up fluffier. (2) Medium heat only — high heat browns the outside before the centre sets. (3) Take it off the heat while the top still shines; carryover heat sets it golden.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
