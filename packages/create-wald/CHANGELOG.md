# create-wald

## 0.1.21

### Patch Changes

- Updated dependencies [21a73f2]
- Updated dependencies [c41dc84]
- Updated dependencies [37100f7]
  - @waldjs/cli@0.15.0

## 0.1.20

### Patch Changes

- Updated dependencies:
  - @waldjs/cli@0.14.1

## 0.1.19

### Patch Changes

- Updated dependencies [1691e22]
  - @waldjs/cli@0.14.0

## 0.1.18

### Patch Changes

- Updated dependencies [bd31a9a]
- Updated dependencies [b1a6205]
- Updated dependencies [46b324f]
  - @waldjs/cli@0.13.1

## 0.1.17

### Patch Changes

- Updated dependencies [b0c0f4b]
- Updated dependencies [2c09353]
  - @waldjs/cli@0.13.0

## 0.1.16

### Patch Changes

- efcee5d: Improve npm package metadata: clearer descriptions, keywords, and `homepage` / `bugs` links, so the packages are easier to find on npm.
- Updated dependencies [efcee5d]
  - @waldjs/cli@0.12.1

## 0.1.15

### Patch Changes

- Updated dependencies [a3487a7]
  - @waldjs/cli@0.12.0

## 0.1.14

### Patch Changes

- Updated dependencies [1cf2d6c]
  - @waldjs/cli@0.11.0

## 0.1.13

### Patch Changes

- Updated dependencies [605374c]
  - @waldjs/cli@0.10.0

## 0.1.12

### Patch Changes

- Updated dependencies [a5e65ec]
- Updated dependencies [0c8a5f0]
  - @waldjs/cli@0.9.0

## 0.1.11

### Patch Changes

- Updated dependencies [0d040e4]
  - @waldjs/cli@0.8.0

## 0.1.10

### Patch Changes

- Updated dependencies [3d96752]
  - @waldjs/cli@0.7.1

## 0.1.9

### Patch Changes

- Updated dependencies [d225d82]
- Updated dependencies [6869670]
- Updated dependencies [8420dd7]
  - @waldjs/cli@0.7.0

## 0.1.8

### Patch Changes

- Updated dependencies [a90e3e9]
  - @waldjs/cli@0.6.0

## 0.1.7

### Patch Changes

- Updated dependencies [cf624f2]
  - @waldjs/cli@0.5.0

## 0.1.6

### Patch Changes

- Updated dependencies [47d0ed8]
- Updated dependencies [7883e62]
- Updated dependencies [ac374e0]
- Updated dependencies [ece732d]
  - @waldjs/cli@0.4.0

## 0.1.5

### Patch Changes

- Updated dependencies [1ee3bed]
  - @waldjs/cli@0.3.2

## 0.1.4

### Patch Changes

- Updated dependencies [752e105]
  - @waldjs/cli@0.3.1

## 0.1.3

### Patch Changes

- Updated dependencies [a64abf7]
  - @waldjs/cli@0.3.0

## 0.1.2

### Patch Changes

- 01a22b6: Fix `npm create wald@latest` crashing with ENOENT on a fresh install. The bin script assumed `@waldjs/cli`'s `wald` binary would always be symlinked into `create-wald`'s own `node_modules/.bin/`, which holds for pnpm's isolated layout but not for npm's flat hoisting — `npx create-wald` failed for every npm user. Now resolves `@waldjs/cli` via Node's own module resolution instead of guessing a directory layout.

## 0.1.1

### Patch Changes

- Updated dependencies [68defc0]
  - @waldjs/cli@0.2.0
