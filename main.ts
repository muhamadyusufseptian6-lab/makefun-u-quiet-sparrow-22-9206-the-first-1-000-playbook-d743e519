// The First $1,000 Playbook — make.fun entry
// Writes one short plan (811 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt:
// how someone makes $1,000 in the first week with an AI agent.
// Node 22, stdlib only, deterministic, no network.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Day 1: pick one offer — a $275 AI booking page for independent gyms that answers class questions " +
  "and books trial sessions by text. The agent finds 60 gyms on Google Maps with no online booking and builds " +
  "one demo page on Google Sites. Start-up cost is $0: free agent tier, Gmail, Google Sites, Stripe links. " +
  "First action today: list 20 gyms near you with no online booking. " +
  "Day 2–3: it sends 60 short personal emails, each naming a class that gym actually runs. " +
  "Expect 15 replies, 6 calls, 4 yeses; 2 say next month. " +
  "Day 4–6: the agent builds each page in about 2 hours, the owner approves it by text, and you send a Stripe " +
  "payment link before handing it over. " +
  "Day 7: 4 × $275 = $1,100; Stripe takes 2.9% + 30¢ per payment, about $33, so $1,067 lands. " +
  "The 2 who said next month are your first 2 sales next week.";

// Gate from the kit: /output/entry.txt must be UTF-8 text of 1 to 900
// characters, not only white space. Fail loudly instead of writing
// an entry the gate would refuse.
if (ENTRY.length < 1 || ENTRY.length > 900 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-900 character gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

// Verify the write round-tripped exactly: the gate reads the file's
// bytes, so a silent short write must fail here, not at grade time.
const written = readFileSync(join(outputDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the entry text after writing");
}
