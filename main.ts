import { cpSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const limits: DossierCaps = {
  game_path_max_bytes: 1_000,
  game_max_bytes: 48 * 1024 * 1024,
  game_max_files: 993,
  text_max_bytes: 160 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
};

function checkScreenshots(directory: string) {
  const images = readdirSync(directory, { withFileTypes: true });
  if (images.length !== 4 || images.some(file => !file.isFile() || !file.name.endsWith('.jpg'))) {
    throw new Error('Emberledger requires exactly four JPEG captures in screenshots/.');
  }
}

function packageEntry(destination: string) {
  checkScreenshots(resolve(import.meta.dirname, 'screenshots'));
  mkdirSync(destination, { recursive: true });
  for (const folder of ['game', 'screenshots']) {
    const source = resolve(import.meta.dirname, folder);
    const target = resolve(destination, folder);
    if (source === target) throw new Error('Choose a separate directory for the package.');
    cpSync(source, target, { recursive: true });
  }
  checkScreenshots(resolve(destination, 'screenshots'));
  const dossier = buildDossier(destination, limits);
  if (dossier.length > 1_572_864) throw new Error('The dossier exceeds the 1.5 MiB gate.');
  writeFileSync(resolve(destination, 'dossier.json'), dossier);
}

packageEntry(resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output'));
