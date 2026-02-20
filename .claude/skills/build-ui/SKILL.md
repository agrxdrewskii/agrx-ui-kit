---
name: build-ui
description: "Builds or REWRITES the UI for a specific AGRX feature by generating and executing a detailed TODO.md plan. Use when the user wants to implement a feature from the project manifest (e.g., /build-ui 04)."
---
# Skill: Build AGRX UI (v5 — Unambiguous Rewrite)

**Objective:** To systematically **CREATE** or **REWRITE** all necessary UI files for a given feature, ensuring perfect adherence to all production-grade standards. **Your job is to build, not to verify.**

**Core Problem This Solves:** This skill prevents lazy, verification-only behavior. It forces a two-step process: **1. Plan the files to create/rewrite, 2. Execute that plan.** The existence of a file is irrelevant; if its content doesn't match the blueprint, you must rewrite it.

---

## The Build Workflow (v5)

Follow these steps in order. **Do not skip steps.**

### Step 1: Generate the Implementation Plan (`TODO.md`)

Your first and most critical task is to create a detailed, file-by-file implementation plan. **Do not write any component code yet.**

1.  **Identify the Feature:** Read the feature number from the `$ARGUMENTS`.
2.  **Read the PRD:** Open the corresponding PRD file from `prds/` to understand the requirements.
3.  **Read the Blueprints:** Open `.claude/reference/SCREEN_BLUEPRINTS.md` to see the high-level component structure for the relevant screen(s).
4.  **Synthesize and Write `TODO.md`:** Based on the above, create a new file named `TODO.md` in the repo root. This file will list every single file that needs to be **created or rewritten**, in the correct hierarchical order. Use the following format:

    ```markdown
    # TODO: Implement Feature #XX - [Feature Name]

    ## Tier 0: Primitives

    - [ ] `src/components/primitives/NewPrimitive.tsx`: Create a new primitive with variants X, Y, Z.
    - [ ] `src/components/primitives/ExistingPrimitive.tsx`: **Rewrite** to add variant A and prop B.

    ## Tier 1: Composites

    - [ ] `src/components/composites/NewComposite.tsx`: Create a new composite that uses `NewPrimitive` and `ExistingPrimitive`.

    ## Tier 2: Layouts

    - [ ] `src/components/layouts/NewLayout.tsx`: Create the screen layout.

    ## Tier 3: Screens

    - [ ] `app/feature-route.tsx`: **Rewrite** the placeholder file with the full UI, composing `NewLayout` and `NewComposite`.

    ## Tier 4: Barrel Exports

    - [ ] `src/components/primitives/index.ts`: Export `NewPrimitive`.
    - [ ] `src/components/composites/index.ts`: Export `NewComposite`.
    ```

### Step 2: Execute the `TODO.md` Plan

Now, execute the `TODO.md` file you just created. Process it from top to bottom, one checklist item at a time.

1.  **Read the Next Task:** Read the first unchecked line in `TODO.md`.
2.  **Read Relevant Patterns:** Before writing the file, read `.claude/reference/CODE_TEMPLATES.md` and `.claude/reference/GOLDEN_REFERENCE.md` to get the correct, production-grade code patterns.
3.  **Write or Rewrite the File:** Create or **overwrite** the file as described in the TODO item. **If the file exists but is a placeholder or doesn't match the blueprint, you MUST rewrite it.**
4.  **Mark as Complete:** Edit `TODO.md` and change `[ ]` to `[x]` for the line you just completed.
5.  **Repeat:** Continue this loop until all items in `TODO.md` are marked as `[x]`.

### Step 3: Self-Validation

Run the full validation suite. Fix every reported issue.

```bash
# --- Comprehensive UI Validation Suite (v3) ---
# (Validation suite is identical to v3, no changes needed)
# ... (paste the 9 checks here) ...
```

### Step 4: Cleanup and Commit

1.  **Delete the Plan:** Delete the `TODO.md` file.
2.  **Commit the Work:** Use a conventional commit message.

    ```bash
    git add -A
    git commit -m "feat(ui): implement Feature #$ARGUMENTS - [Feature Name]"
    ```

Stop after the commit. Do not push. Report what was built and await further instructions.
