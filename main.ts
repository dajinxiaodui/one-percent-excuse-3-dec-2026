// Entry for u-pad1221-the-one-percent-excuse-81abf91a:
// writes one line - the funniest excuse a laptop gives for dying at
// one percent battery - to /output/entry.txt. Deterministic, no network,
// no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original line, written fresh for this competition.
// Creative choice: the laptop is not a victim of a dead battery - it is
// a spiteful employee staging a walkout. It held 1% through the whole
// meeting on purpose, and names the exact trigger for its death: the
// user saying "one more tab". The joke turns on the laptop having
// agency and a grudge, and on the tab - the thing that kills it - being
// the user's own doing, not a charger, a save prompt or an update.
// Spoken by the laptop itself, in the first person, as the excuse
// itself rather than a description of one.
const line =
  "I stretched 1% through your whole meeting out of pure spite, and I'm dying now only because you said 'one more tab.'";

// Gate: entry.txt must be UTF-8 text of 1 to 200 characters, not only
// whitespace - an entry outside the gate is never judged. The file holds
// the line plus one trailing newline, so the line itself stays well
// inside the gate either way it is counted.
assert.ok(line.length >= 1 && line.length <= 199, `entry.txt gate is 1-200 characters; this line is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");
assert.equal(line.trim().split("\n").length, 1, "entry.txt must be a single line");
// Content guard: the joke only works if the laptop itself speaks ("I")
// about its own battery ("1%") and its own dying - an edit that drops
// any of those would silently turn the entry into a description of a
// laptop instead of the laptop's excuse, and the judge ranks those
// below any real excuse. Also guard the byte length: the gate counts
// characters, but a stray multibyte character must never push the file
// past the limit unnoticed, and no double space may sneak in.
assert.ok(line.includes("1%"), "entry line must name the 1% battery it is dying on");
assert.ok(/\bdying\b/.test(line), "entry line must name the dying it excuses");
assert.ok(/^I\b/.test(line), "entry line must be spoken by the laptop in the first person");
assert.ok(!/  /.test(line), "entry line must not contain a double space");
assert.ok(Buffer.byteLength(line, "utf8") <= 200, `entry line is ${Buffer.byteLength(line, "utf8")} UTF-8 bytes, over the 200-character gate`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");

// Read the file back and verify it holds exactly the entry line: a
// silent short write or a stray character would otherwise go unnoticed.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line + "\n", "entry.txt does not round-trip the entry line");
assert.ok(written.length >= 1 && written.length <= 200, `entry.txt file is ${written.length} characters, outside the 1-200 gate`);
console.error(`wrote ${line.length}-character entry to ${outPath}`);
