# chisa.fyi — ChisaAlter Personal Homepage

A warm archival paper × risograph vermilion personal homepage for **ChisaAlter** (`https://chisa.fyi`), built with **Next.js (App Router + TypeScript)** and deployed on **Cloudflare Workers Static Assets**.

## Highlights
- **3D Differential Holographic Foil Portrait**: Pixel-computed spot-foil alpha mask highlights crimson starlight, hair ribbon, and metallic details while keeping porcelain skin crystal clear; supports toggling between `HOLO FOIL` and `RISO INK`.
- **Living Risograph Background**: 60fps registration crosshair canvas, warm cursor spotlight, margin vernier coordinates, and spring-damped pendulum lanyard pass.
- **Kinetic Editorial Typography**: English default with instant `EN / 中文` toggle, FLIP gliding tab indicator, rolling index project rows, and scramble-decode monospace micro-interactions.
- **Canonical Edge Routing**: Cloudflare Worker serves static assets with `www.chisa.fyi` → `https://chisa.fyi` HTTP `301` redirect.

## Quick Customization
Edit all profile info, `NOW` status, public projects, toolbox stack, and bilingual copy in one file:
- `src/data/site.ts`

## Development & Deployment
```bash
npm install
npm run dev       # Local Next.js dev server
npm run build     # Static export to ./out
npm run preview   # Build & preview locally on Cloudflare Workers runtime
npm run deploy    # Build & deploy to Cloudflare Workers
```
