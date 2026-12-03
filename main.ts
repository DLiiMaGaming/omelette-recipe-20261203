import { mkdirSync, writeFileSync } from "node:fs";

// One Pan, One Perfect Omelette — make.fun bounty entry, written fresh in this session.
// A complete omelette for one: exact amounts, timed steps with heat levels,
// two inventive variations that work in an ordinary pan, and three tips that
// keep it fluffy and golden instead of rubbery. Entry text: 925 characters,
// inside the competition's 1–1000 character gate.
const RECIPE = `One Pan, One Perfect Omelette
3 large eggs · 1 tbsp cold water · ¼ tsp salt · pinch of black pepper · 1 tbsp butter · 30g cheddar · 2 tbsp diced ham · 1 tbsp chives
Whisk eggs, water, salt and pepper 20 seconds until just blended. Melt butter in a 20 cm non-stick pan over medium heat until foaming and nutty, 1 minute. Pour in eggs; stir slowly 20 seconds, then leave 30 seconds to set. Scatter cheddar, ham and chives over one half; fold, slide onto a warm plate, rest 30 seconds.
Variations: (1) Kimchi & mozzarella — swap ham and cheddar for 2 tbsp chopped kimchi and 30g mozzarella: spicy, gooey. (2) Smoky potato & paprika — swap filling for 3 tbsp diced leftover fried potato and ¼ tsp smoked paprika.
Tips: (1) Cold water turns to steam and lifts the eggs fluffy. (2) Medium heat only — high heat browns and toughens. (3) Slide it out while the top is still glossy and golden; it finishes on the plate, never rubbery.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
