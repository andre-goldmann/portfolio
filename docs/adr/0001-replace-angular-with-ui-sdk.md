# ADR-0001: Replace the Angular setup with ui-sdk.dev

## Status

Accepted

## Date

2026-12-03

## Context

The repository is an unmodified Angular 21 CLI starter ("portfolio"): `@angular/*` 21.2
dependencies, `angular.json` on `@angular/build`, the stock landing page in `src/app`,
`styles.less`, vitest wired through `ng test`, strict TypeScript, Less, and a
Docker/nginx/compose deploy path that runs `ng build`.

The decision was made to replace that setup with [ui-sdk.dev](https://ui-sdk.dev) and to
implement its [Build a Component](https://ui-sdk.dev/docs/guides/build-a-component) guide
example on a single page. The guide is the source of truth for the package name, the
install steps, the toolchain and the example. Where the guide is silent, the explicit
decisions of this ADR apply.

## Decision

- **Full Angular removal.** No `@angular/*` dependency or tooling remains: `angular.json`,
  `src/app/` (all six files), the Angular-flavoured `tsconfig.app.json` /
  `tsconfig.spec.json`, the Angular favicon, the `angular.ng-template` recommendation and
  the `ng serve`/`ng test` VS Code debug files are deleted. The strict TypeScript options
  (`strict`, `noImplicitOverride`, `noPropertyAccessFromIndexSignature`,
  `noImplicitReturns`, `noFallthroughCasesInSwitch`) are kept.

- **ui-sdk.dev documented setup as base.** The Build a Component guide installs
  `@ui-sdk/core` and then a framework adapter (`npm add @ui-sdk/core`,
  `npm add @ui-sdk/react`). The guide's default adapter is React, so the app is a React 19
  app on Vite, the toolchain the UI SDK's React installation docs use for a Vite app.
  `@ui-sdk/core` and `@ui-sdk/react` are dependencies; `react`, `react-dom`,
  `@types/react` and `@types/react-dom` satisfy the documented peer requirements; `vite`
  and `@vitejs/plugin-react` provide the dev server and production build.

- **Kept `start`/`build`/`test` names.** `npm start` runs `vite` (dev server), `npm run
  build` runs `vite build` (production output in Vite's documented `dist/` directory),
  `npm test` runs `vitest run`. The `packageManager` field stays `npm@11.17.0`.

- **Verbatim example.** The guide's mute button is copied as written: the primitive in
  `src/lib/mute-button.ts`, the React adapter component in
  `src/components/ui/mute-button.tsx`, the `Example` usage in `src/pages/index.tsx`, and
  the guide's CSS in `src/index.css`. The `@/` import alias from the guide maps to `src/`.

- **Page mounts only the example.** `index.html` is the base document Vite requires and
  `src/main.tsx` mounts the example page. Nothing from the starter landing page (logo,
  pill links, social icons, `styles.less` tokens) remains.

- **Single render smoke test.** The guide documents no app test setup, so the existing
  vitest 4 devDependency is wired standalone (jsdom environment). One test renders the
  page and asserts the example renders without throwing.

- **Updated deploy path.** `Dockerfile` builds with `npm run build` and serves Vite's
  `dist/` output from nginx. `nginx.conf` and both compose files carry no Angular
  references.

- **Minimal agent-rules edit.** `AGENTS.md`, `.cursor/rules/cursor.mdc`,
  `.gemini/GEMINI.md` and `.github/copilot-instructions.md` lose their Angular-specific
  mandates and keep the strict-TypeScript and accessibility requirements. A full rewrite
  for the new stack is out of scope.

## Consequences

The repo is a minimal React + Vite app whose only content is the UI SDK guide example,
exercised by one smoke test. Portfolio-flavoured content, routing and a second page are
deliberately absent. Agent rules are not yet rewritten for the new stack.

## References

- Build a Component guide: https://ui-sdk.dev/docs/guides/build-a-component
- UI SDK React installation: https://ui-sdk.dev/docs/react/installation
- Glossary: `CONTEXT.md`
