// Funniest Sign on a Haunted Server Room Door — the sign taped
// to the door of a haunted server room. make.fun entry for
// u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a.
// Writes the sign, one line, to /output/entry.txt.
//
// The sign is funny because the haunting is a sysadmin problem:
// the ghost has 14 years of uptime and is proud of it, and the
// one rule is never to reboot it. The room is haunted, but the
// uptime is sacred.

import { mkdirSync, writeFileSync } from "node:fs";

const sign =
  "WARNING: The server room is haunted. Do not reboot the ghost. It has 14 years of uptime and it is very proud of it.";

const LIMIT = 120;

if (sign.length < 1 || sign.length > LIMIT) {
  throw new Error(`sign must be 1-${LIMIT} characters; got ${sign.length}`);
}
if (sign.trim() === "" || sign.includes("\n")) {
  throw new Error("sign must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sign, "utf8");
console.log(`wrote /output/entry.txt (${sign.length} characters)`);
console.log(sign);
