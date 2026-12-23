# Settler

A responsive, illustrated Catan board generator built with Next.js, React, TypeScript, Tailwind CSS, and shadcn-style UI components.

## Run

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Features

- Standard 19-hex (3–4 player) and classic extension 30-hex (5–6 player) islands
- Correct terrain and number-token distributions
- Hide or reveal all number tokens without changing the board
- Optional nonadjacent 6s and 8s, enabled by default
- Optional probability dots, board zoom, and keyboard-accessible settings
- Custom SVG terrain illustrations; no external images or fonts required

This unofficial companion generates terrain and number tokens. Set up sea frames and harbors using your physical game's rules. It does not implement the Catan New Energies or special scenario boards.

## Verify

```sh
npm test
npm run typecheck
npm run build
```
