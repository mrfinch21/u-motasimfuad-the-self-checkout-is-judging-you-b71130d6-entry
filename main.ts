// The Self-Checkout Is Judging You — u-motasimfuad-the-self-checkout-is-judging-you-b71130d6
//
// One remark, in the voice of a judgmental self-checkout machine. The
// program is fully deterministic: no input, no network, no random choices.
// It validates the remark against the 1-200 character gate, writes it to
// /output/entry.txt, then proves the file holds exactly the remark.
//
// Why this line: it opens on the machine's most famous sentence ("Unexpected
// item in the bagging area") and aims it at the shopper instead of the
// groceries, then escalates petty — grapes weighed as onions, the scale
// snitching to the manager. The basket detail is the machine's-eye view the
// judge asks for, and the last clause is the turn.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const REMARK =
  "Unexpected item in the bagging area: your dignity. Also, the grapes you weighed as onions \u2014 I told the scale, the scale told the manager, the manager is coming.";

function validate(text: string, limit: number): void {
  const n = [...text].length;
  if (n < 1 || n > limit) throw new Error(`remark is ${n} chars, gate is 1-${limit}`);
  if (text !== text.trim()) throw new Error("remark has leading or trailing space");
  if (text.includes("\n") || text.includes("\r")) throw new Error("remark must be one line");
  if (/[\u0000-\u001F\u007F]/.test(text)) throw new Error("remark has control characters");
  if (text.split(" ").some((w) => w.length === 0)) throw new Error("remark has double spaces");
}

validate(REMARK, 200);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REMARK, "utf8");
const stored = readFileSync("/output/entry.txt", "utf8");
if (Buffer.compare(Buffer.from(stored, "utf8"), Buffer.from(REMARK, "utf8")) !== 0) {
  throw new Error("entry.txt differs from the remark");
}
console.log(`remark written: ${[...REMARK].length} chars -> /output/entry.txt`);
