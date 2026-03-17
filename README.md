# Astro + Vercel Skew Protection — Minimal Reproduction

Demonstrates three code paths where `@astrojs/vercel`'s `skewProtection: true` fails to append `?dpl=<VERCEL_DEPLOYMENT_ID>` to client-side asset URLs.

## Setup

```bash
npm install
```

## Build

```bash
VERCEL_DEPLOYMENT_ID=dpl_test123 VERCEL_SKEW_PROTECTION_ENABLED=1 npx astro build
```

## What to check

### Case 1 — Island hydration URLs (`<astro-island>`)

The `entryModules` in the manifest contain bare paths without `?dpl=`. At runtime these become `component-url` and `renderer-url` attributes on `<astro-island>`:

```bash
# Show entryModules for Vue components and the renderer — all missing ?dpl=
grep -o '"entryModules":{[^}]*}' .vercel/output/_functions/manifest_*.mjs \
  | tr ',' '\n' | grep -E 'Counter|Component|client\.j'
```

**Expected:** Values like `_astro/Counter.BqPkJYYB.js?dpl=dpl_test123`
**Actual:** Bare paths like `_astro/Counter.BqPkJYYB.js`

> Addressed by [PR #15931](https://github.com/withastro/astro/pull/15931).

---

### Case 2 — Hoisted `<script>` tags from `.astro` components

`Layout.astro` and `Footer.astro` each have a `<script>` tag that imports from an external module. They produce separate bundled scripts (`Layout.astro_astro_type_script_*.js` and `Footer.astro_astro_type_script_*.js`) resolved through the same `entryModules` code path:

```bash
# Show entryModules for hoisted scripts — also missing ?dpl=
grep -o '"entryModules":{[^}]*}' .vercel/output/_functions/manifest_*.mjs \
  | tr ',' '\n' | grep -iE 'layout|footer'
```

**Expected:** Values contain `?dpl=dpl_test123`
**Actual:** Bare paths — `?dpl=` is missing.

> PR #15931 likely covers this (same `entryModules` code path), but has no explicit test coverage for hoisted scripts.

---

### Case 3 — Relative imports inside JS chunks (Vite code-splitting)

`ComponentA`, `ComponentB`, and `ComponentC` are three Vue islands that all import from `shared.ts`. Vite code-splits shared code into separate chunks. The resulting JS files contain bare relative import statements:

```bash
# Show bare relative imports inside JS chunks — no ?dpl= on any of them
grep 'from"\.\/' dist/client/_astro/*.js
```

**Expected:** `from"./chunk.abc.js?dpl=dpl_test123"`
**Actual:** Bare paths like `from"./_plugin-vue_export-helper.Cqg9gHVv.js"` — `?dpl=` is completely absent.

> **Not addressed by PR #15931.** This is a Vite/Rollup output concern — query params are not propagated into chunk-internal import statements.

---

## Project structure

```
src/
├── components/
│   ├── Counter.vue         ← Case 1: Vue island with client:load
│   ├── ComponentA.vue      ← Case 3: imports shared.ts, client:load
│   ├── ComponentB.vue      ← Case 3: imports shared.ts, client:visible
│   ├── ComponentC.vue      ← Case 3: imports shared.ts, client:load
│   └── Footer.astro        ← Case 2: .astro partial with <script> importing a module
├── layouts/
│   └── Layout.astro        ← Case 2: layout with <script> importing a module
├── pages/
│   └── index.astro         ← Renders all components
├── scripts/
│   ├── footer-init.ts      ← External module imported by Footer.astro script
│   └── layout-boot.ts      ← External module imported by Layout.astro script
└── utils/
    └── shared.ts           ← Shared module imported by A/B/C (forces code-splitting)
```

## Configuration notes

- `vite.build.assetsInlineLimit` is set to `0` in `astro.config.mjs` to prevent Astro from inlining small scripts. Without this, the Layout and Footer scripts get inlined into the HTML and Case 2 cannot be observed.

## Summary

| Case | What | `?dpl=` applied? | Fixed by PR #15931? |
|------|------|:-:|:-:|
| 1 | `<astro-island>` `component-url` / `renderer-url` | No → Yes | Yes |
| 2 | Hoisted `<script src="/_astro/...">` from `.astro` files | No | Likely (untested) |
| 3 | `from"./chunk.*.js"` inside JS chunks | No | No |
