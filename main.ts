import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Shot TypeScript Prompt Formula — FIX-1: the formula now turns the
// agent hostile against its own code (step 3) instead of ending on a
// generic checklist. The agent must name the bug it most likely wrote,
// write the test that catches it, and paste the flaw as part of the
// proof — a pass with zero flaws found is a failed review.
const ENTRY = `You are a senior TypeScript engineer. Ship [APP] on [STACK] in one pass — [FEATURES].

1. Strict types only: no \`any\`, no \`as\`, no \`// @ts-ignore\`, no \`// @ts-expect-error\`, no \`!\`. \`strict: true\` stays on. Every function typed; every error a typed Result, never a silent catch.
2. Failing test first — paste its failing output — then the smallest code that passes it. No feature without a test; never edit a test to pass.
3. Then turn hostile: re-read your code as the reviewer who wants it to fail. Name the bug you most likely wrote, write the test that catches it, fix it. Zero flaws found means the review failed — look harder.
4. If a requirement is unclear, pick the simplest reading, build it, list the assumption — never stop to ask.

Proof before done — paste all three: \`npm test\`, \`npx tsc --noEmit\`, \`npm run lint\`, plus the flaw found in step 3. Any failure: fix the code, never weaken the check, re-run. No proof, no ship.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
