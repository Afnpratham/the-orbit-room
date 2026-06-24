# The Orbit Room

The complete digital ecosystem for **The Orbit Room** — a creative studio building
creatives, videos, and websites. This is a monorepo bundling the three connected
sites, each a standalone Vite + React + TypeScript app.

| App | Folder | Live | Description |
| --- | --- | --- | --- |
| **Orbit Room** | [`orbitroom/`](orbitroom) | https://orbitroom-henna.vercel.app | Main agency / brand site (cosmic-flower hero, work preview, contact). |
| **Project Room** | [`projectroom/`](projectroom) | https://projectroom-ashen.vercel.app | Portfolio / work showcase — websites, creatives, and video edits. |
| **Service Room** | [`serviceroom/`](serviceroom) | https://servicesroom.vercel.app | Services experience (black-hole background, "Services in Orbit"). |

## How they connect

- Orbit Room **"View Work"** → Project Room
- Orbit Room **"Services"** → Service Room
- Shared brand contact details live in each app's `src/config/site.ts`.

## Running an app locally

```bash
cd orbitroom        # or projectroom / serviceroom
npm install
npm run dev
```

## Build

```bash
npm run build       # tsc + vite build, output in dist/
```

## Notes

- Video and `.webm`/`.mov` assets are tracked with **Git LFS** (see `.gitattributes`).
- Each app deploys independently on Vercel; `.vercel/` link metadata is gitignored.
