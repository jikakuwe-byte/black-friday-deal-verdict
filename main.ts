// Deal Verdict — the hand-in program for black-friday-deal-finder-01 (Node 22,
// standard library only). The site itself is plain static files in app/ next to
// this file, with 3 or 4 screenshots of it running in screenshots/. This program
// hands them in: it copies app/ and screenshots/ beside this file into /output
// and writes /output/dossier.json, the summary the judge reads (the screenshots,
// the first load's files and bytes, and the site's source), using the vendored
// make.fun library. Leave vendor/makefun-frontend.ts as it is: the scorer
// rebuilds the dossier with its own copy and the two must match byte for byte.
//
// Run it outside the grader's container with MAKEFUN_OUTPUT_DIR standing in
// for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The caps match the scorer's gate: at most 4 screenshots, each at most
// 256 KiB; app/ at most 993 files and directories and 16 MiB in all; the
// dossier text at most 160 KiB. Our site is far inside all of them.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
