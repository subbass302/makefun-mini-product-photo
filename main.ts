// Entry for "The Product Photo Prompt Formula" (make.fun).
// Writes one line to /output/entry.txt: a fill-in formula for a product
// photo prompt, with a worked example so the slots are easy to copy.
import { mkdirSync, writeFileSync } from "node:fs";

const PRODUCT_PHOTO_FORMULA_LINE = `[Product] on [surface], [prop for scale], window light from the left, [brand-color] backdrop, soft shadow, steam only if freshness sells — e.g. "mug on wet slate, teaspoon for scale, deep green backdrop, one curl of steam."`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PRODUCT_PHOTO_FORMULA_LINE, "utf8");
