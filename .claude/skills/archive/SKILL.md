---
name: archive
description: Shelve files as a local git tag `archive/<name>` and remove them from the tree, then log it in .claude/project/archive.md. Use when the user types /archive or wants to shelve code without deleting it.
argument-hint: "<name> <path>..."
disable-model-invocation: true
allowed-tools: Read, Edit, Bash(git status:*), Bash(git add:*), Bash(git commit:*), Bash(git tag:*), Bash(git reset:*), Bash(git rm:*), Bash(git ls-files:*), Bash(git diff:*), Bash(rm:*)
---

# /archive: shelve code as a git tag

Convention: `.claude/project/archive.md`. Request: `$ARGUMENTS` (`<name> <path>...`).

If the name or paths are missing or the paths don't exist, ask. Don't push or commit anything else.

## Steps

1. Check `archive/<name>` doesn't exist (`git tag -l`). Stop if it does.
2. Find the dependencies: project files the paths import, followed recursively, that are untracked or modified (`git status --short`). Committed, unmodified ones are already in the tag's parent. The tag must hold everything needed to restore the code, so include these. They stay in the tree.
3. Tag the paths and the dependencies:
   - All tracked and unmodified (`git status --short -- <paths> <deps>` empty): `git tag archive/<name>`.
   - Otherwise: `git add -- <paths> <deps>`, `git commit --only -m "Archive <name>" -- <paths> <deps>`, `git tag archive/<name>`, `git reset --soft HEAD~1`. The tagged commit is now on no branch.
4. Remove only the paths from the tree and index: `git rm -r -f --cached -- <paths>` (skip untracked ones), then `rm -r <paths>`. Unstage the dependencies with `git reset -q -- <deps>`, so they keep their previous status.
5. Add an entry to `.claude/project/archive.md` under "Entries": tag, original path, what it was, why shelved, and the dependencies included. Ask for the "why" if the conversation doesn't say.
6. Report the tag, and that it is local only. Leave the removal and the `archive.md` change uncommitted.
