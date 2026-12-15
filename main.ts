// One Spreadsheet Formula That Saves an Hour
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "Clean, dedupe & sort a messy list in one spill (Excel 365)",
  "",
  "Paste in C2, data in A2:A100 (no dragging):",
  '=SORT(UNIQUE(FILTER(LOWER(TRIM(A2:A100)),TRIM(A2:A100)<>"")))',
  "",
  "A2:A7 in | C2 spills out:",
  '"  Ana@Mail.com " | ana@mail.com',
  "bob@mail.com | bob@mail.com",
  "ANA@mail.com | cara@mail.com",
  "(blank)",
  '" cara@mail.com"',
  '"bob@mail.com "',
  "",
  "When: cleaning a pasted/exported list (emails, SKUs) before import/mail-merge. Replaces helper columns, Remove Duplicates and re-sorting; self-updates as rows arrive.",
  "",
  "Checklist:",
  "- #SPILL!: clear below C2; never type in the spill.",
  "- Range: extend A2:A100 past the last row (blanks filtered); exclude header or it sorts in.",
  "- Numbers: TRIM+LOWER make text; 00123 keeps zeros but won't sum. Keep numeric columns out.",
  "- Empty: blank/space-only rows drop via TRIM(...)<>\"\", so gaps are fine.",
  "- #NAME?: needs Excel 365/2021+ (UNIQUE/FILTER/SORT); older Excel/Sheets won't run it as written.",
  "- Case: rows differing only by case/spaces merge; skip if case matters.",
];

const entry = lines.join("\n") + "\n";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
