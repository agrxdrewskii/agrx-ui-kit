# GitHub Workflow Guide

## Branch Naming Convention

All feature branches must follow the ticket-based naming convention:

```
AGRX-{TICKET_NUMBER}_{description}
```

**Examples:**
- `AGRX-001_added_new_ui_component`
- `AGRX-042_refactor_chart_system`
- `AGRX-123_fix_auth_bug`

## Workflow Process

### 1. Create a Feature Branch
```bash
git checkout master
git pull origin master
git checkout -b AGRX-XXX_description
```

### 2. Make Changes
- Work on your feature/bugfix/refactor
- Commit with clear messages following conventional commits
- Use `npm` for package management (NOT pnpm)

### 3. Commit and Push
```bash
git add .
git commit -m "feat/fix/docs: description"
git push origin AGRX-XXX_description
```

### 4. Create Pull Request
```bash
gh pr create --title "AGRX-XXX: Description" --body "## Summary\n- Description of changes\n"
```

## Automated Checks

### PR Validation Workflow
Runs on every PR to `master`:
- Validates branch name follows `AGRX-XXX_` convention
- Runs TypeScript type check
- Ensures no uncommitted changes

### Typecheck Workflow
Runs on every push and PR:
- TypeScript type checking
- Node.js 20 runtime

## Merge Policy

- **PRs must pass all automated checks before merging**
- Codeowners are responsible for reviewing and merging PRs
- Never commit directly to `master` (except for urgent hotfixes)
- Use descriptive commit messages

## Package Management

**Important:** This project uses `npm`, not `pnpm`.

```bash
# Install dependencies
npm install

# Add a package
npm install package-name

# Add dev package
npm install --save-dev package-name
```

## CI/CD Workflows

- **Typecheck**: Validates TypeScript on every push/PR
- **PR Validation**: Enforces branch naming and quality checks

Both workflows run in parallel on PRs for faster feedback.
