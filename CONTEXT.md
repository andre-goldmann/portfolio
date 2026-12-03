# CONTEXT.md

Glossary for this repository. The settled decisions live in
[docs/adr/0001-replace-angular-with-ui-sdk.md](docs/adr/0001-replace-angular-with-ui-sdk.md).

## Glossary

- **Angular setup** — the previous toolchain that was fully removed: `@angular/*` 21.2
  dependencies, `angular.json`, the starter landing page in `src/app/`, `styles.less`,
  Less, `ng serve`/`ng build`/`ng test`, and the Angular-flavoured tsconfig project
  references. No trace of it remains in the repo.

- **ui-sdk.dev** — UI SDK (https://ui-sdk.dev), a library of accessible UI behaviors with
  framework adapters. This app depends on `@ui-sdk/core` (behaviors and
  `definePrimitive`) and `@ui-sdk/react` (the React adapter).

- **The guide** — https://ui-sdk.dev/docs/guides/build-a-component, "Build a Component".
  The source of truth for the install steps, the toolchain choices and the example. Where
  the guide speaks, it wins over repo conventions; where it is silent, the ADR's explicit
  decisions apply.

- **The example** — the guide's mute button, copied verbatim: the `muteButton` primitive
  in `src/lib/mute-button.ts`, the React adapter component in
  `src/components/ui/mute-button.tsx`, the `Example` usage in `src/pages/index.tsx`, and
  the guide's CSS in `src/index.css`. Pressing the button toggles `muted` and the root
  part renders `aria-pressed` accordingly.

- **The page** — the only page of the app: `index.html` plus `src/main.tsx`, which mounts
  `src/pages/index.tsx`. Its content is the example and nothing else; the starter landing
  page has no remnant here.

- **Smoke test** — `src/pages/index.test.tsx`, the single automated test that `npm test`
  runs. It renders the page in jsdom and asserts the example renders without throwing
  (and that the button's pressed state toggles).

- **Deploy path** — the Docker/nginx/compose deployment: `Dockerfile` runs `npm run
  build` and copies Vite's `dist/` output into nginx, configured by `nginx.conf`;
  `docker-compose.yml` builds that image, `docker-compose.proxy.yml` runs the external
  nginx proxy manager.

- **Agent rules files** — the four files that steer coding agents: `AGENTS.md`,
  `.cursor/rules/cursor.mdc`, `.gemini/GEMINI.md` and
  `.github/copilot-instructions.md`. Their Angular-specific mandates were struck; the
  strict-TypeScript rules and the accessibility requirements (AXE checks pass, WCAG AA
  minimums) are retained.
