// Twinlight Atelier — entrypoint (Node 22, standard library only).
// Hands the game in: copies game/ and screenshots/ from beside this file to
// /output (MAKEFUN_OUTPUT_DIR stands in for it outside the grader) and writes
// /output/dossier.json with buildDossier from the vendored make.fun library.
//
// Local run:  MAKEFUN_OUTPUT_DIR=out node main.ts
// Play:       open game/index.html in a desktop browser (no network needed).

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Preflight: fail loudly here, with the exact missing piece, rather than
// handing the grader a half-empty entry. The dossier caps below still have
// the final word on sizes and counts.
const required = ['game/index.html', 'game/style.css', 'game/src/main.js',
  'game/src/scenes.js', 'vendor/makefun-game.ts'];
const missing = required.filter((rel) => !existsSync(join(here, rel)));
const shotCount = existsSync(join(here, 'screenshots'))
  ? readdirSync(join(here, 'screenshots')).filter((n) => /\.(png|jpe?g)$/i.test(n)).length
  : 0;
if (missing.length > 0 || shotCount < 3 || shotCount > 4) {
  if (missing.length > 0) console.error(`main.ts: missing entry files: ${missing.join(', ')}`);
  if (shotCount < 3 || shotCount > 4) {
    console.error(`main.ts: screenshots/ holds ${shotCount} images; the entry needs 3 or 4`);
  }
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Caps the scorer applies: dossier text budget, at most 4 screenshots of
// 256 KiB each, and the game tree limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`Twinlight Atelier handed in: game/, screenshots/ and dossier.json written to ${out}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
