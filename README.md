# G2MEX

Landing site for G2MEX. Not set up yet: the app is created in phase 4 (see ROADMAP.md).

## Where things live

- `BRIEF.md`, `ROADMAP.md`: decisions and phases (Persian).
- `COPY.md`: approved copy per section. `TODO: real data` marks sample content.
- `DESIGN.md`: design system, the source of truth for UI (tokens in its frontmatter). `.impeccable/design.json`: motion, breakpoints and component snippets for Impeccable.
- `LANDING-PLAYBOOK.md`: the routine this landing follows.
- `brand/`: logo SVGs (Dotted G mark, outlined wordmark, lockups) and `favicon.svg`. `brand/fonts/`: Mona Sans variable TTF + OFL licence.
- `design/`: standalone design sheets. `design/previous/` keeps material from earlier attempts for reference only.

## Run

```bash
pnpm install
pnpm dev --port 3010
```

Open http://localhost:3010 (also `app` in `.claude/launch.json`). `pnpm build` and `pnpm lint` must pass before a section is called done.

- `src/app/globals.css`: design tokens as Tailwind v4 theme variables, plus layout tokens and type utilities (`display-xl`, `display-l`, `figure`, `label`, `wrap`).
- `src/lib/motion.ts`: GSAP setup and motion tokens. `src/components/providers/SmoothScroll.tsx`: Lenis synced with ScrollTrigger (off under reduced motion).
- `src/app/fonts/`: Mona Sans variable, loaded with `next/font/local`. JetBrains Mono comes from `next/font/google`.

## Design sheets

The design sheets in `design/` are plain HTML. To view them with the logo files:

```bash
python3 -m http.server 4180 --bind 127.0.0.1 --directory .
```

Then open http://localhost:4180/design/logo.html (also wired as `design-sheets` in `.claude/launch.json`).

## Deploy

TBD (phase 9).

## Deploy (Dokploy)

- Live: https://app.g2mex.com (Cloudflare in front, still `noindex` until launch; see `src/lib/site.ts`).
- Dokploy: project **g2mex**, app **landing**, build type Dockerfile (`Dockerfile`, Next.js standalone on Node 22, port 3000).
- Source: `ssh://git@ssh.github.com:443/arash-hk/g2mex-frontend.git`, branch `main`, read-only deploy key "g2mex-frontend deploy key".
- Redeploy: push to `main`, then deploy from Dokploy (or add Dokploy's webhook to the GitHub repo to deploy on every push).
- Environment: `CONTACT_WEBHOOK_URL` (the contact form returns 503 until it is set), optional `SITE_URL`.

