// AngkaNusa — hand-in program (Node 22, standard library only).
//
// The site is plain static files under app/ (index.html plus its own
// CSS and ES modules, no build step, nothing loaded over the network).
// This program hands the site in: it copies app/ and screenshots/
// from this repository into the output directory and writes
// dossier.json there with the vendored make.fun library, exactly as
// the gate expects it. vendor/makefun-frontend.ts is the kit's copy,
// left unchanged, because the scorer rebuilds the dossier with its
// own copy and compares the two byte for byte.
//
// Run locally to check the hand-in before submitting:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });

const shotsDir = join(here, 'screenshots');
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps, from the kit's RULES.txt: at most 4 screenshots
// and 256 KiB each, at most 993 files and 16 MiB in app/, and a dossier
// text capped at 160 KiB.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
