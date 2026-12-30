// A bus with a long memory delivers its verdict from the kerb it skipped.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const kerbsideConfession =
  "Sorry, I saw your wave at 7:42, your red umbrella, and your hopeful hop off the kerb, but I remember Tuesday, when you left a leaking bag of fish on seat 14 and I wore that smell through three school runs and a wedding party, so this was no accident.";

function destination(): string {
  return process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
}

// Keep the confession inside the gate: one sentence, 1-280 characters,
// and no dotted abbreviations that could be mistaken for extra endings.
function checkConfession(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`confession is ${text.length} characters, gate allows 1-280`);
  }
  const endings = text.match(/[.!?]/g) ?? [];
  if (endings.length !== 1 || !text.endsWith(".")) {
    throw new Error("confession must be exactly one sentence");
  }
}

checkConfession(kerbsideConfession);
const target = destination();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, kerbsideConfession, { encoding: "utf8", mode: 0o644 });
