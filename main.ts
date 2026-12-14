// Twin Lanterns — Spot the Difference: hand-in program (Node 22, standard library only).
//
// The game itself is the static page under game/ (game/index.html opens in a
// desktop browser and plays fully offline: paired procedural scenes,
// six scenes, timed rounds, hints, combos and graded
// level clears, no network requests). This program hands the entry in: it copies
// game/ and screenshots/ next to this file into /output and writes
// /output/dossier.json with the vendored make.fun dossier library.
//
// Local check outside the grader container:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (!existsSync(join(here, 'game', 'index.html'))) {
  console.error('main.ts: game/index.html is missing (the playable page lives there)');
  process.exit(1);
}

// Screenshots are part of the entry (first by name is the cover); warn early
// with a readable line instead of letting the dossier refusal surprise us.
if (!existsSync(join(here, 'screenshots'))) {
  console.error('main.ts: screenshots/ is missing (3-4 PNG/JPEG renders, <=256 KiB each)');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Caps from the kit's gate reference: at most 4 screenshots of 256 KiB each,
// a bounded game/ tree, and a dossier text budget.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('main.ts: dossier.json written to ' + out);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('main.ts: no dossier.json written: ' + err.message);
  process.exitCode = 1;
}
