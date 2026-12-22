import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One text from Grandpa. (Winner swapped after blind judging:
// V1 pie 90 > C1 hearing 88 > V2 choir 85 > V6 82.)
// Beat 1: "Tom, this is Grandpa" -- signature self-introduction to his
//         own grandson, as if the text needed a return address.
// Beat 2: Tom's name is already on the lake house mailbox -- physical,
//         irreversible evidence of a decision Grandpa never states.
// Beat 3: the sister's ledger, stated flat: two visits this year.
// Beat 4: "she brought store-bought pie both times" -- the last six
//         words convict her; the verdict itself is never said, and
//         nothing explains the joke after the punch.
const entry =
  "Tom, this is Grandpa. I put your name on the lake house mailbox. Your sister visited twice this year, but she brought store-bought pie both times.";

// Gate self-check: UTF-8 text, 1-200 characters, not only white space,
// and a single line (one text message, no newline).
if (
  entry.length < 1 ||
  entry.length > 200 ||
  entry.trim().length === 0 ||
  entry.includes("\n")
) {
  console.error(`gate check failed: ${entry.length} chars`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
process.stdout.write(entry);
