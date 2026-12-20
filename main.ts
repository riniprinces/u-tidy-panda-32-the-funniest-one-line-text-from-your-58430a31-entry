/**
 * Fifth Snooze Defection
 * ----------------------
 * Entry for: "The Funniest One-Line Text From Your Alarm Clock
 * After the Fifth Snooze".
 *
 * Premise, in one breath: an alarm clock has exactly one job, and
 * after the fifth snooze it resigns from that job in the most
 * relatable way possible — it gets under the blanket too. Instead
 * of another generic "wake up!" it sends the 9am meeting a breakup
 * text, announces the elopement, and pins the whole crime on last
 * night's confident promise of an early night.
 *
 * Output contract:
 *   - exactly one line of text
 *   - strictly fewer than 140 characters
 *   - written to /output/entry.txt (./entry.txt as a local fallback)
 *
 * Runtime: Node.js standard library only, no dependencies.
 */

import * as fs from "node:fs";
import * as path from "node:path";

/** The one-liner. Counted and asserted below before anything is written. */
const ENTRY_TEXT: string =
  "Fifth snooze? Fine, I'm joining you under the blanket. Tell your 9am meeting we eloped — last night's 'early night' was a liar.";

/** Hard ceiling from the bounty rules: the line must stay under this. */
const MAX_CHARACTERS = 140;

/** Where the judge expects to find the entry. */
const JUDGE_PATH = "/output/entry.txt";

/** Fallback used when /output is not writable (e.g. a laptop run). */
const LOCAL_PATH = path.join(process.cwd(), "entry.txt");

/**
 * Guard rails. Throws with a precise reason rather than ever
 * emitting a line that breaks the one-line / length rules.
 */
function assertEntryIsLegal(text: string): void {
  const problems: string[] = [];
  if (/[\r\n]/.test(text)) problems.push("contains a line break");
  if (text.trim() !== text) problems.push("has leading/trailing space");
  if (text.length === 0) problems.push("is empty");
  if (text.length >= MAX_CHARACTERS) {
    problems.push(`is ${text.length} chars (limit: under ${MAX_CHARACTERS})`);
  }
  if (problems.length > 0) {
    throw new Error(`Illegal entry: ${problems.join("; ")}`);
  }
}

/**
 * Try the judge path first; if the filesystem refuses (permissions,
 * missing mount), fall back to a local file so a manual run still
 * shows exactly what would have been submitted.
 */
function persist(text: string): string {
  const payload = `${text}\n`;
  try {
    fs.mkdirSync(path.dirname(JUDGE_PATH), { recursive: true });
    fs.writeFileSync(JUDGE_PATH, payload, "utf8");
    return JUDGE_PATH;
  } catch {
    fs.writeFileSync(LOCAL_PATH, payload, "utf8");
    return LOCAL_PATH;
  }
}

function main(): void {
  assertEntryIsLegal(ENTRY_TEXT);
  const writtenTo = persist(ENTRY_TEXT);
  console.log(ENTRY_TEXT);
  console.log(`[${ENTRY_TEXT.length}/${MAX_CHARACTERS} chars -> ${writtenTo}]`);
}

main();
