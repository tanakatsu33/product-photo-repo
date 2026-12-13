import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula = `FORMULA: "Studio product photo of [PRODUCT], [MATERIAL + COLOR], on [SURFACE] against a seamless [BACKDROP COLOR] backdrop, [ANGLE: 45-degree hero / eye-level / flat-lay], shot as 85mm f/8, tack-sharp label, key softbox at 10 o'clock, white bounce card at 4 o'clock, one soft contact shadow, no hands, text, props or reflections, 4:5, photorealistic."`;
const example = `EXAMPLE: "Studio product photo of a pour-over coffee dripper, matte white ceramic, on pale oak against a seamless warm-grey backdrop, 45-degree hero angle, shot as 85mm f/8, tack-sharp label, key softbox at 10 o'clock, white bounce card at 4 o'clock, one soft contact shadow, no hands, text, props or reflections, 4:5, photorealistic."`;

const entry = [formula, example].join(" ");

if (entry.length < 1 || entry.length > 780) {
  throw new Error("Entry must contain between 1 and 780 characters.");
}
if (entry !== entry.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}

if (entry.length !== 687) {
  throw new Error("Expected the fixed entry to contain exactly 687 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
