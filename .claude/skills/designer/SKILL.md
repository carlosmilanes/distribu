---
name: designer
description: Brainstorm visual designs for a part of the distribu app and publish them as a Claude Artifact (Design type), built only from the app's own StyleX design tokens. Use when the user types /designer or asks to brainstorm, mock up, redesign, or explore design ideas for a screen or component.
argument-hint: "[area or component to design, e.g. 'reserve cards' or 'distribu switcher']"
disable-model-invocation: true
allowed-tools: Read, Glob, Grep, Artifact
---

# /designer: generate design mockups

Brainstorm visual designs for a part of the distribu app and publish them as a Claude Artifact (Design type).

The user's request: `$ARGUMENTS` — the area or component to design. If empty, ask what to design.

## Process

1. Read context, in this order:
   - `.claude/project/overview.md` and `.claude/project/features.md` — how this area fits into the app's concepts (distribus, reserves, incomes, uses, tags, roles), so the designs make sense functionally, not just visually.
   - `app/styles/vars.stylex.ts` (colors, fixedSizes/dynamicSizes, fontSizes, fontWeights, borderRadius, shadows, zIndices) and the other `app/styles/*.stylex.ts` files (breakpoints, elevations, materials, vibrancy) — the only design tokens to draw from.
   - The existing component(s) for this area, if any (search `app/`), so new ideas read as an evolution, not a reskin from nothing.
2. Sketch 2-3 genuinely distinct variants, not small tweaks of one idea.
3. Build each variant using only the tokens found in step 1: colors from `colors`, spacing from `fixedSizes`/`dynamicSizes`, radii from `borderRadius`, shadows from `shadows`, fonts from `fontSizes`/`fontWeights`, etc.
4. Publish via the `Artifact` tool as the Design type (call `action: "quickstart"`, `intent: "design"` first if this session hasn't already). This type does NOT take a plain HTML file — it stores one `.dc.html` artboard per variant plus a `canvas.json` index, per its own type instructions (returned when you create the artifact). Author directly in that format from the start; never draft a throwaway plain-HTML mockup first and convert it after — that duplicates the work and litters the scratchpad with a stray preview nobody asked for.

## Flagging deviations

Before treating any size as a gap, snap it to the nearest `fixedSizes`/`dynamicSizes` step — don't pick an arbitrary px value when a token is close enough. `borderRadius.full` (`calc(infinity * 1px)`) doesn't render reliably as a literal in static markup; using a large fixed px (e.g. `999px`) to the same visual effect is the normal workaround, not a deviation — don't flag it.

Track every color, size, radius, shadow, or other visual value a variant ends up using that still isn't covered after that snap. List them at the end of your reply under "Outside the design system:" with the value and which variant used it — or say "All variants use only existing tokens" if there are none. Never swap in an off-token value silently; if a variant genuinely needs something the tokens don't cover, use the closest token and note the gap instead of inventing an unflagged raw value.

## Notes

- Personal project: keep the reply terse. The artifact does the explaining; your text just names the variants and flags deviations.
- StyleX tokens are TypeScript objects, not CSS — translate values (e.g. `colors.secondaryBackground` → `#F2F2F7` light / `#1C1C1E` dark) into real CSS in the artifact; don't reference StyleX import syntax there.
- Where a token has light/dark pairs, build the artifact to follow `prefers-color-scheme` using both values — that's how the app itself themes.
