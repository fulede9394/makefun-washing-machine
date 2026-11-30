// The Funniest Thing Your Washing Machine Would Say
// A one-line first-person joke from the drum: the lint trap keeps secrets.
import * as fs from "node:fs";
import * as path from "node:path";

const entryConfig = {
  // The machine's confession: smug, specific to the lint trap, one sharp turn.
  joke: "The lint trap knows things about you that your therapist never will.",
  minChars: 1,
  maxChars: 280,
  fileName: "entry.txt",
};

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return path.join(process.cwd(), "output");
}

function validate(text: string): void {
  // Guard: the gate rejects whitespace-only text, so the letter check matters.
  const trimmed = text.trim();
  if (trimmed.length < entryConfig.minChars) {
    throw new Error("entry is empty");
  }
  if (text.length > entryConfig.maxChars) {
    throw new Error(`entry is ${text.length} chars, over the ${entryConfig.maxChars} cap`);
  }
  if (!/[a-z]/i.test(text)) {
    throw new Error("entry has no letters");
  }
}

function emitEntry(): string {
  validate(entryConfig.joke);
  const dir = resolveOutputDir();
  fs.mkdirSync(dir, { recursive: true });
  const target = path.join(dir, entryConfig.fileName);
  fs.writeFileSync(target, entryConfig.joke, "utf8");
  return target;
}

const writtenTo = emitEntry();
console.log(`wrote ${entryConfig.joke.length} chars to ${writtenTo}`);
