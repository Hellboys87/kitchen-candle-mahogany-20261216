import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const entry = `Mahogany Teakwood-Inspired Candle (original DIY blend, not a proprietary formula)
Yield: 1 candle, 200 g fill, 8 cm-diameter heatproof jar/tin.
Wax: 184 g soy wax. Fragrance: 16 g total (8% load): rich mahogany 6 g, black teakwood 4 g, dark oak 4 g, frosted lavender 2 g. Wick: pre-tabbed ECO-12 cotton wick, centered and held taut.
1) Melt wax in a double boiler to 75°C (167°F); never heat over direct flame.
2) Remove from heat, cool to 65°C (149°F), add fragrance, stir gently 2 minutes for even binding.
3) Pre-warm jar (~40°C/104°F) to prevent wet spots; pour at 57-60°C (135-140°F) down the side, tap out bubbles, center wick, heat-gun top flat to seal sinkholes.
4) Cool undisturbed 24 hours at room temperature, lid, and cure 10-14 days before first burn for best scent throw.
Safety: trim wick to 6 mm before each burn, burn max 4 hours on a heatproof surface, never leave unattended or near drafts, curtains, children, or pets; stop at 1 cm wax remaining.`;

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? path.resolve(scriptDir, process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), entry, "utf8");
