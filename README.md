# THE ROYAL DECK — Immersive 3D Portfolio

A cinematic portfolio for Rivan Dsilva with an interactive King card, 3D Three.js ambient scene, floating metallic geometry, orbital medallions, animated project illustrations, and a logo cloud of technologies.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder and open it in VS Code.
3. Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

4. Open the localhost URL printed by Vite (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
npm run preview
```

## Included assets
- `public/images/king-art.webp` — illustrated portrait used on the King card.
- `public/images/rivan-photo.webp` — real portrait revealed when the King card is flipped.
- `public/files/Rivan_Dsilva_Resume.pdf` — resume download.

## Before publishing
Replace the generic LinkedIn and GitHub URLs in `index.html` with your profile URLs. The email link is currently `rivandsilva@gmail.com`.

Technology logos are loaded from Devicon CDN and require an internet connection. Google Fonts also load online. Three.js is declared in `package.json` and the import map points to jsDelivr; an internet connection is required for that CDN import map as well.


V5 additions: monumental 3D atrium columns, multi-ring portal, royal queen and rook chess pieces, canvas-textured playing-card fan, astrolabe, hourglass, chessboard floor, neural constellation, keyboard shortcuts (E = energy pulse, O = orbit toggle), and a custom-styled functional mailto contact form.

My portfolio is hosted
