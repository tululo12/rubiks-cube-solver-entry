# Rubik's Cube Solver — rubiks-cube-solver-01-run-20261206

![campaign](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)
![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/tululo12/rubiks-cube-solver-entry/rank.svg)
![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/tululo12/rubiks-cube-solver-entry/reward.svg)

A Node 22 program (`node /bot/main.ts`) that answers the 10 scrambled
cubes of rubiks-cube-solver-01-run-20261206 with move strings as short
as it can prove within one shared node budget.

## How it works

- Kociemba two-phase search (twist/flip/slice coordinates with
  BFS pruning tables, corner-permutation distance, and 5-edge /
  5-corner pattern databases built at startup), run first on the
  inverse cube — whose two-phase breakthroughs are far cheaper —
  then on the cube itself, in rounds prioritized by each cube's
  gap to its lower bound.
- Two passes under one global, work-counted node budget of
  46,000,000: pass 1 guarantees a valid solution for every cube;
  later rounds spend the rest where the gap is largest. The
  budget is calibrated so the worst-case wall stays near 20
  seconds of the 60-second grader limit. No clock, randomness
  or environment input feeds any decision, so repeated
  executions write byte-identical answers, and every answer is
  verified solved before it is written.

## Run locally

```sh
mkdir -p out
MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed; see LICENSE.
