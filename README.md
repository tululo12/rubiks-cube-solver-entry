# Rubik's Cube Solver — rubiks-cube-solver-01-run-20261206

![campaign](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)
![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/tululo12/rubiks-cube-solver-entry/rank.svg)
![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/tululo12/rubiks-cube-solver-entry/reward.svg)

A Node 22 program (`node /bot/main.ts`) that answers the 10 scrambled
cubes of rubiks-cube-solver-01-run-20261206 with move strings as short
as it can prove within one shared node budget.

## How it works

- Kociemba two-phase search (twist/flip/slice coordinates with BFS pruning tables, corner-permutation distance, and 5-edge / 5-corner pattern databases built at startup), run over all six orientations (the cube and its inverse, each under three whole-cube rotations) with persistent per-orientation search state: completed phase-1 depths are never re-walked, and phase-2 results are cached across rounds.
- Two passes under one global, work-counted node budget of 56,500,000: pass 1 guarantees a valid solution for every cube; then inverse and axis sweeps, followed by tiered completion funding — every promising orientation state first receives a shallow chunk, then the states with the highest phase-2 completion throughput receive deep chunks that finish their phase-1 depth-12 trees, stopping as soon as a breakthrough lands. The budget is calibrated so the worst-case wall stays near 24 seconds of the 60-second grader limit. No clock, randomness or environment input feeds any decision, so repeated executions write byte-identical answers, and every answer is verified solved before it is written.

## Run locally

```sh
mkdir -p out
MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed; see LICENSE.
