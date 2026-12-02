---
name: apply-rules
description: Apply the project's TypeScript/React code rules to one file, fixing violations in place. Use when the user types /apply-rules <file> or asks to bring a .ts/.tsx file up to the current rules.
argument-hint: "<path/to/file.ts|.tsx>"
allowed-tools: Read, Edit, Grep, Glob
---

# /apply-rules: enforce rules on a file

Target file: `$ARGUMENTS`

## Steps

1. Read the target file. If it doesn't exist or isn't `.ts`/`.tsx`, say so and stop.
2. Read the matching rule files:
   - `.claude/rules/typescript.md` — always (applies to `.ts` and `.tsx`).
   - `.claude/rules/react.md` — only for `.tsx`.
3. Read `.claude/rules/stylex.md` too if the file has a StyleX `styles = create({...})` block.
4. Go through the file against every rule in those files (naming, docstrings, types vs interfaces, component/file structure, icon imports, StyleX property order, etc). List concrete violations found, each with the rule it breaks.
5. Fix each violation directly with Edit. Keep edits minimal — don't refactor or restyle anything the rules don't cover.
6. Report what changed, one line per fix. If nothing violated the rules, say so and make no edits.
