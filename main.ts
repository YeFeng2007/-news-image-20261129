// "The World Today" — Sunday 29 November 2026.
// An entry for make.fun's "Sum up 29 November's world news in one image".
//
// The picture the judge grades is entry.png, stored in this folder.
// This script's whole job is to place a copy of it where the grader
// looks for it. It reaches out to no network and it draws nothing, so
// running it twice writes the same bytes both times.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const picture = new URL("./entry.png", import.meta.url).pathname;
const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destFile = `${destDir}/entry.png`;

if (!existsSync(picture)) {
  throw new Error(`entry.png not found beside main.ts: ${picture}`);
}

mkdirSync(destDir, { recursive: true });
copyFileSync(picture, destFile);
console.log(`wrote ${destFile}`);

// Check the copy is exact: read both files back, compare every byte,
// and print a fingerprint so a second run can be matched against it.
const before = readFileSync(picture);
const after = readFileSync(destFile);
if (before.length !== after.length || !before.equals(after)) {
  throw new Error("output does not match entry.png");
}

const fingerprint = createHash("sha256").update(after).digest("hex");
console.log(`copied ${after.length} bytes to ${destFile}`);
console.log(`sha256 ${fingerprint}`);
console.log("copy verified: output matches entry.png");
