[![make.fun · rubiks-cube-solver-01-run-20261206](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/ardikusuma25/mf-rubiks-solver-2/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/ardikusuma25/mf-rubiks-solver-2/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)

# Rubik's Cube solver

An entry for the make.fun contest *rubiks-cube-solver-01-run-20261206*.

The program reads ten scrambled 3x3x3 cubes (`/input/<id>/cube.txt`, Kociemba's
54-letter facelet order) and writes a solving move string for each one
(`/output/<id>/solution.txt`). Shorter solutions score more: a solved cube earns
200 + 800 x (par / moves)^2 points, where par is the scramble's length less two.

## How it works

Herbert Kociemba's two-phase algorithm (a port of cubejs 1.3.2, MIT — see LICENSE
and NOTICE), shipped as one Brotli-compressed source file (`solver.br`) that the
small loader in `main.ts` decompresses and runs; the contest's organisers allow
compressed JavaScript. The search tries six views of each cube (three axes,
forward and inverse), iterates on the total length in the style of min2phase,
and spends only fixed node budgets — never the wall clock — so two runs agree
byte for byte.
