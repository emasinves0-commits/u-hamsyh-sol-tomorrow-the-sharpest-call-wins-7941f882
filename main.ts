// SOL Tomorrow: The Sharpest Call Wins — one short price call for 5 Dec 2026.
//
// The call is built from Thursday's liquidation flush: SOL fell from the
// 1 Dec high of $74.25 to a $62.35 low, an $11.90 leg that liquidated about
// $50.8M of long positions. A 61.8% retrace of that leg is $7.35, which
// puts the relief target at $62.35 + $7.35 = $69.70. With RSI at 29.8 and
// thin Saturday books, short covering is the driver; a break of the $62.35
// flush low would prove the call wrong.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const flushHigh = 74.25;
const flushLow = 62.35;
const leg = flushHigh - flushLow; // 11.90
const retrace = Math.round(leg * 0.618 * 100) / 100; // 7.35
const target = flushLow + retrace; // 69.70

const entry =
  `SOL $${target.toFixed(2)} tomorrow (5 Dec): Thursday flushed ` +
  `$${flushHigh.toFixed(2)}→$${flushLow.toFixed(2)}, liquidating $50.8M of longs; ` +
  `61.8% of that $${leg.toFixed(2)} leg is $${retrace.toFixed(2)}, so ` +
  `$${flushLow.toFixed(2)}+$${retrace.toFixed(2)}=$${target.toFixed(2)} as shorts cover ` +
  `into thin Saturday books with RSI at 29.8. Wrong if $${flushLow.toFixed(2)} breaks.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${entry.length} chars)`);
