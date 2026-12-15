// Bitcoin Next Friday — make.fun entry hand-in program.
// Node.js 22+ standard library only. Run: node main.ts
// Writes the prediction verbatim to <output>/prediction.txt and a small
// dossier-style JSON summary to <output>/dossier.json. Output directory is
// MAKEFUN_OUTPUT_DIR if set, otherwise ./output beside this file.
// Deterministic: no clock, no randomness, no network.
import { mkdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PREDICTION =
  '$42,850 — BTC just lost $45,000 with $646M in liquidations, trades far below its 50-day and 200-day averages, and a strong dollar plus thin pre-holiday liquidity leaves no bid to defend the $43,600 low.';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'output');
mkdirSync(outDir, { recursive: true });

writeFileSync(join(outDir, 'prediction.txt'), PREDICTION + '\n', 'utf8');

const dossier = {
  bounty: 'Bitcoin Next Friday: One Number, One Reason',
  bountyUrl:
    'https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c',
  prediction: PREDICTION,
  predictedPriceUsd: 42850,
  sha256: createHash('sha256').update(PREDICTION, 'utf8').digest('hex'),
};
writeFileSync(join(outDir, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n', 'utf8');

console.log(PREDICTION);
console.log(`Wrote ${join(outDir, 'prediction.txt')} and ${join(outDir, 'dossier.json')}`);
