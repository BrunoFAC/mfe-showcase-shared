# mfe-showcase-shared

The **platform remote** of the MFE Showcase. It exposes, through Module Federation:
- the design-system wrappers (`App*` components over Mantine);
- the fetch layer (TanStack Query, one hook per endpoint);
- the stores, i18n, navigation helpers and route/resource guards;
- the MSW mock helpers and the standalone mode of the feature remotes.

The host and both feature remotes consume it at runtime, so one deploy updates every consumer (ADR-003).
> **Demo security notice.** The role is chosen freely on the role selection screen. Authorization in this showcase is only demonstrated, in the client and in the MSW mock API; real enforcement of the rules belongs to the backend ([specification §29](https://github.com/BrunoFAC/mfe-showcase-platform/blob/main/docs/README.md#29-security)).
**Live demo:** <https://brunofac.github.io/mfe-showcase-host/> (no backend: the data comes from the MSW mock API in the browser).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshot-dark.png">
  <img alt="Product list of the live demo" src="docs/screenshot.png">
</picture>

## Architecture

```mermaid
flowchart LR
    browser((Browser)) --> host["host<br/>mfe-showcase-host"]
    host -- "Module Federation" --> shared["shared<br/>mfe-showcase-shared"]
    host -- "Module Federation" --> catalog["catalog<br/>mfe-showcase-catalog"]
    host -- "Module Federation" --> orders["orders<br/>mfe-showcase-orders"]
    catalog --> shared
    orders --> shared
    orders -. "RPC (mock API), never code" .-> catalog
```

Each app builds, tests and deploys on its own GitHub Pages site under `brunofac.github.io`, so the host loads the remotes from the same origin.
## Run locally

```bash
npm ci
npm run dev     # remote entry on http://localhost:3002 (no page of its own)
npm run check   # Biome + TypeScript + cspell
npm test        # Vitest
npm run build   # dist/ + dist/@mf-types for the consumers
```
Full stack (the five repositories side by side):

```bash
for repo in platform shared catalog orders host; do
  git clone https://github.com/BrunoFAC/mfe-showcase-$repo $repo
done
cd platform
npm ci
npm run install:all   # npm ci in shared, catalog, orders and host
npm run dev:all       # host http://localhost:3000 (catalog :3001, shared :3002, orders :3003)
```
## Repositories

| Repository | Role | Site |
|---|---|---|
| [mfe-showcase-host](https://github.com/BrunoFAC/mfe-showcase-host) | Pure host: session, routing, guards, menu | <https://brunofac.github.io/mfe-showcase-host/> (live demo) |
| [mfe-showcase-shared](https://github.com/BrunoFAC/mfe-showcase-shared) | Platform remote: components, fetch layer, stores, i18n | <https://brunofac.github.io/mfe-showcase-shared/> (remote entry) |
| [mfe-showcase-catalog](https://github.com/BrunoFAC/mfe-showcase-catalog) | Feature remote: products | <https://brunofac.github.io/mfe-showcase-catalog/> (remote entry) |
| [mfe-showcase-orders](https://github.com/BrunoFAC/mfe-showcase-orders) | Feature remote: orders | <https://brunofac.github.io/mfe-showcase-orders/> (remote entry) |
| [mfe-showcase-platform](https://github.com/BrunoFAC/mfe-showcase-platform) | Cross-repo tooling, E2E, full specification | — |

The full specification (architecture, conventions, ADRs, status) is [`docs/README.md` in mfe-showcase-platform](https://github.com/BrunoFAC/mfe-showcase-platform/blob/main/docs/README.md); section references in the code (`§12.5`) point to it.

## License

[MIT](LICENSE) © 2026 BrunoFAC