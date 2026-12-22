# Tasks

Open tasks, highest priority first. Delete a task when it's done.

- [ ] **Merge the motion presets**: `app/motion/presets.ts` exports `motionPresets`, `layoutTransitions` and `fadeTransitions` separately. Merge them into a single exported variable and update the imports. Delete the commented-out `smooth` and `snappy` variants, which are unlikely to be added.

- [ ] Study Options API migration to React Ari or CSS-based solutions in branch 'options-to-menu-trigger'

- [ ] **Design Overhaul**: explore new design paradigms for the app.
    - [ ] Tidy up `designer` skill. It needs to read from a `design.md` containing my design preferences.
    - [ ] **Remove manual addition paradigm**: update UI to reflect the paradigm change of incomes and uses always being automatically added (no '+' or 'use' buttons, etc.).
        - [ ] Update data models accordingly.

- [ ] **Add a real migration strategy for the in-browser database**: `data/database/entry.ts` creates the tables only if `distribus` is missing, and only from migration `0000_rich_vision.sql`. Future schema changes won't be applied to existing browsers. Replace with versioned migrations that run on startup.

- [ ] **Recheck the remaining security advisory**: `pnpm audit` still shows 1 moderate `minimatch` finding via `@react-router/fs-routes` (build-time only). Forcing `minimatch` 11 breaks `fs-routes` (`makeRe` is gone), so wait for a React Router release that fixes it. The fix needs `minimatch` 11 or later; `@react-router/fs-routes` 8.5.1 (the latest, React Router 8) depends on `minimatch ^10.2.5`, so upgrading to React Router 8 alone does NOT clear GitHub alert #118. Wait for an `fs-routes` release that depends on `minimatch` 11 or later. Practical risk is very low (build-time only, on your own route file names); dismissing the alert on GitHub as "tolerable risk" is also an option.

- [ ] **Remove the `esbuild` override when upgrading to `drizzle-kit` 1.0**: `package.json` has `pnpm.overrides` forcing `@esbuild-kit/core-utils>esbuild` to `^0.25.0` (clears an `esbuild` advisory that `drizzle-kit` 0.31.x pulls in through the deprecated `@esbuild-kit/esm-loader`). When `drizzle-kit` 1.0 is stable, upgrade `drizzle-orm` and `drizzle-kit` together, delete the override, and test `drizzle-kit generate`, `push` and `studio` once. Until then, only `drizzle-kit --version` has been checked with the override in place.

- [ ] **Optional: upgrade to React Router 8**: the dev server prints future-flag warnings for v8 (middleware, route module splitting, Vite environment API, request handling, data request URLs). Not needed for security; 7.18 has the fixes.

- [ ] **Replace mock data on the distribu page**: `app/routes/distribus_.$distribuName/route.tsx` imports `data/mockData.ts`, so a new distribu shows made-up reserves and funds. Confirm and wire it to the database queries.

- [ ] **Deprecate Tailwind 4**: `tailwindcss` and `@tailwindcss/vite` are only used for base styles in `app/app.css` (`@theme` font, `@apply` on `html`/`body`) and utility classes in the error boundary in `app/root.tsx`. Migrate those to StyleX, then remove both packages and the vite plugin.
    - [ ] Replace Tailwind's reset (preflight, also loaded by `@import "tailwindcss"`) with our own in plain CSS, since StyleX can't define global styles. Without it, spacing and borders change across the app.
    - [ ] Decide how the reset treats `<hr>`. Preflight gives it a 1px top border in the text color. The divider in `individual-income.tsx` gets its line only from that, while a divider drawn with `height` and `backgroundColor` needs `borderWidth: 0` to hide it (browsers' default `<hr>` has a border too). Inside a React Aria `Menu`, `Separator` renders a `div`, so it doesn't need it.

- [ ] **Remove unused tokens from `app/styles/vars.stylex.ts`**: no usages found for `colors.thinGlass`, `thickGlass`, `barBorder`, `vibrant`, `secondaryVibrant`, `tertiaryVibrant`, `quaternaryVibrant`, `alertBackground`, `alertBorder`, `warning`, `warningBackground`, `warningBorder`; `fixedSizes` `m4`, `l1`, `l2`, `l4`, `xl2`, `xl3`, `xl4`; `dynamicSizes` `m4`, `l1`, `l2`, `l4`, `xl1`, `xl3`, `xl4`; `fontWeights.regular`; `zIndices.behind`; `shadows.xxl`; `breakpoints.wide`. The size scales may be complete on purpose, so decide before deleting.
