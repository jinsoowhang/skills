---
name: wrap-up
description: Use when the user wants to end a session — commit, push, optionally open a PR, update memory, and write session notes. Triggers on /wrap-up, "wrap up", "let's wrap up", "done for today", "end session". Replaces the old /sync and /ship skills.
---

# Wrap Up

End-of-session routine: preview → commit → push (PR or direct) → memory → notes → report.

The PR-vs-direct-to-main decision happens at approval time, not at skill choice — one skill handles both flows.

## Step 0: Preview & Approval (MUST RUN FIRST)

Do NOT commit, push, or modify any files before the user approves.

**Gather evidence:**
1. `git status` and `git diff --stat` — what changed
2. `git log -5 --oneline` — to match the repo's commit message style
3. Current branch (main/master vs feature branch)

**Draft the actual content (not a summary):**
- **Commits:** each proposed commit with exact files + exact message
- **Memory updates:** which files under `~/.claude/memory/` would change, one-line summary per change
- **Session notes:** the full text of the entry you would write to `~/projects/{Name}/notes/Session Notes YYYY-MM-DD.md`

**Present preview in this shape:**

```
## Wrap-Up Preview

### Commits
1. <files> — "message"
2. <files> — "message"

### Memory
- <file>: <what changes>

### Session Notes
Will write to:
- <absolute path 1>
- <absolute path 2>
(list every path here BEFORE showing drafted content — makes paths visible at a glance)

--- <absolute path 1> ---
<full drafted entry>

--- <absolute path 2> ---
<full drafted entry>
```

**Then call `AskUserQuestion` ONCE with ALL questions in the same call** — this renders the interactive UI with left/right arrow navigation between questions and clickable A/B/C options. Separate calls break that UI into sequential prompts.

```
AskUserQuestion({
  questions: [
    {
      question: "Approve this wrap-up plan?",
      header: "Approval",
      multiSelect: false,
      options: [
        { label: "Approve",  description: "Proceed with the plan as drafted" },
        { label: "Revise",   description: "I'll tell you what to change" },
        { label: "Cancel",   description: "Stop — don't commit or push anything" }
      ]
    },
    {
      question: "Push strategy?",
      header: "Push",
      multiSelect: false,
      options: [
        { label: "PR (session branch)", description: "Create session/YYYY-MM-DD branch and open a PR" },
        { label: "Direct to main",      description: "Commit and push straight to main/master" },
        { label: "Skip push",           description: "Commit locally, push nothing" }
      ]
    },
    {
      question: "Session note paths correct?",
      header: "Note paths",
      multiSelect: false,
      options: [
        { label: "Paths look right", description: "Write notes to the paths listed" },
        { label: "Move or rename",   description: "I'll tell you the correct path(s)" }
      ]
    }
  ]
})
```

Rules:
- All questions go in one call — that's what gives arrow-key navigation.
- 2–4 options per question. `label` ≤ 5 words; `header` ≤ 12 chars.
- Never add an "Other" option — the UI adds one automatically for custom text input.
- If already on a feature branch, put "PR (session branch)" first and mark it "(Recommended)" in the label.
- If there are session notes, every target path must appear as a bullet under "Will write to:" before any drafted content. This has to be explicit so the user can verify/change the path before you write anything.
- If the user answers "Move or rename" on the path question, collect the corrected path(s) and re-present the preview before continuing.

If the user picks "Revise," adjust the plan and re-present. Only continue once approval is "Approve."

## Step 1: Check for changes

Run `git status`. If tree is clean and nothing staged, skip to Step 5 — memory and notes may still need updates.

## Step 2: Atomic commits

**Commit boundary rules:**
- One logical change per commit — never bundle unrelated work
- Script + its SQL, config, or fixtures = one commit (same feature)
- Generated outputs (CSVs, PNGs, build artifacts) go with the script that produced them
- Memory updates get their own commit
- Session notes get their own commit

**Per-commit process:**
1. `git add <specific files>` — never `git add -A` or `git add .`
2. Commit with message matching repo style (imperative, no trailing period):
   ```
   <subject line>

   Co-Authored-By: Claude <noreply@anthropic.com>
   ```
3. Run `git status` — confirm staging is clean before the next commit

**Never:** force-push, amend published commits, `reset --hard`, or skip hooks.

## Step 3: Push

Based on the user's Step 0 choice:

**PR flow:**
- If on main/master, create a branch: `git checkout -b session/YYYY-MM-DD` (append `-N` if it exists)
- `git push -u origin <branch>`

**Direct flow:**
- `git push origin main` (or master)
- Abort and warn if the branch is protected

**Skip push:** leave commits local and move on.

## Step 4: Pull Request (PR flow only)

```
gh pr create --title "<concise summary>" --body "<body>"
```

Body format:

```
## Summary
- bullet per commit

## Deploy
<deploy steps from CLAUDE.md, or "no deploy instructions found">
```

Print the PR URL.

## Step 5: Memory updates

For each file identified in Step 0, write or update it under `~/.claude/memory/`.

Only save non-obvious items: decisions, user feedback, project state that future conversations need. Skip anything derivable from code, git history, or CLAUDE.md. Update `MEMORY.md` index if new files were added. Never duplicate existing memories.

## Step 6: Session notes

Write or append `~/projects/{Name}/notes/Session Notes YYYY-MM-DD.md`. If the project uses notes subfolders, place the file in the matching subfolder.

Sections:
- **What was done** — numbered list of changes, features, fixes
- **Current state** — what's live and working
- **Next steps** — remaining work or ideas discussed

If today's file already exists, append — never overwrite. Session notes are committed alongside code; never add them to `.gitignore`.

## Step 7: Report

Print a status table:

| Step | Result |
|------|--------|
| Commits | `<hash> <message>` per line, or skipped |
| Push | `<branch>` pushed, or skipped |
| PR | `<url>`, or skipped |
| Memory | `<n>` files updated, or skipped |
| Session notes | `<path>`, or skipped |
