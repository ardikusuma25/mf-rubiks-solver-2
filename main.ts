// Rubik's cube solver entry for rubiks-cube-solver-01 (run 20261206) — revision.
// The solver ships as one Brotli-compressed source file (the contest's organisers allow compressed
// JavaScript that the entry decodes and runs); this loader decompresses solver.br and imports it.
// The solver itself: Herbert Kociemba's two-phase algorithm (from cubejs 1.3.2, MIT — see the source
// header inside solver.br), six views per cube, fixed node budgets only, so two runs agree byte for byte.
import { readFileSync } from 'node:fs';
import { brotliDecompressSync } from 'node:zlib';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const src = brotliDecompressSync(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'solver.br'))).toString('utf8');
await import('data:text/javascript;base64,' + Buffer.from(src, 'utf8').toString('base64'));
