# Contributing to AGRX UI Kit

Thank you for your interest in contributing! This document outlines our development workflow.

---

## Workflow Overview

1. **Create a ticket branch** — All work happens on feature branches, never directly on `main`
2. **Implement changes** — Follow the project's coding standards
3. **Create a Pull Request** — PRs are required for all changes
4. **Code review** — At least one codeowner must approve
5. **Merge** — Codeowners handle merging after approval

---

## Branch Naming Convention

All feature branches must follow the ticket convention:

```
AGRX-XXX_brief_description
```

Example: `AGRX-042_add_dark_mode_toggle`

The branch name will be validated by CI when creating a PR.

---

## Creating a Feature Branch

```bash
# Start from main
git checkout main
git pull origin main

# Create your feature branch
git checkout -b AGRX-XXX_your_feature_name
```

---

## Commit Guidelines

Keep commits focused and atomic. Commit messages should be clear:

```
feat: add swipe-to-refresh on watchlist screen
fix: resolve crash when chart data is empty
refactor: extract chart component to shared module
docs: update CONTRIBUTING.md with PR workflow
```

---

## Creating a Pull Request

1. Push your branch:
   ```bash
   git push -u origin AGRX-XXX_your_feature_name
   ```

2. Open a PR via GitHub UI or:
   ```bash
   gh pr create --title "AGRX-XXX: Brief description" --body "See template"
   ```

3. Fill out the PR template completely

4. Ensure CI checks pass

5. Request review from a codeowner

---

## Code Quality Standards

- **TypeScript:** Strict mode enabled — no `any`, no `@ts-ignore`
- **Styling:** Use `react-native-unistyles` only (see `.claude/rules/unistyles.md`)
- **Tokens:** Only valid theme tokens allowed (see `.claude/rules/tokens.md`)
- **Components:** Memoize with `React.memo`, stabilize callbacks with `useCallback`
- **Lists:** Use `FlashList` for all data lists
- **Accessibility:** All interactive elements need `accessibilityLabel` and `accessibilityRole`

Run typecheck before committing:
```bash
npx tsc --noEmit
```

---

## Getting Help

- Review `.claude/reference/GOLDEN_REFERENCE.md` for code patterns
- Check `docs/` for architecture and design system guides
- Ask in project discussions or contact a codeowner

---

## Codeowners

PRs require approval from at least one codeowner:
- @agrxdrewskii
- @agrxnellas

Codeowners are responsible for reviewing and merging PRs.
