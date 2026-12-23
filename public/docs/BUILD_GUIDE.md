# Build & Deployment Guide

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Architecture Notes
- **Data Layer:** `src/data/reportData.ts` holds 100% of the structured report content.
- **3D Engine:** `src/components/three/BusAssemblyScene.tsx` renders the procedural modular 3D bus and synchronizes camera + physical assembly operations with scroll/stage state.
- **Downloadable Docs:** Copies of `PRD.md`, `TRD.md`, `CONTENT_AUDIT.md`, and `BUILD_GUIDE.md` are also exposed in `public/docs/` for in-app download from the footer.
