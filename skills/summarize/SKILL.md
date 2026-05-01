---
name: summarize
description: Summarize a project by scanning its code folder, project notes, and memory file, then printing a structured overview to the conversation
user_invocable: true
arguments: "[ProjectName]"
---

# Summarize Project

You are summarizing the project **{ProjectName}** for the user. Follow these steps exactly.

## 0. Resolve ProjectName

If `{ProjectName}` was not provided, default it to the literal basename of the current working directory (`basename "$PWD"`). Tell the user which name you defaulted to before continuing, then use that value as `{ProjectName}` for the rest of the flow.

## 1. Resolve Paths

First, find the memory file — look for a matching `project_*.md` in `~/.claude/memory/` that references this project. Read it to find the actual local path.

Then resolve the **code folder** using this search order (use the first that exists):
1. Path from the memory file's `Local path` field (if present)
2. `~/projects/{ProjectName}/`
3. Search `~/projects/` recursively for a folder matching the project name (case-insensitive, hyphenated variants like `poker-coach` for "Poker Coach")

Next, identify the two notes-folder candidates and check which exist on disk:
1. **Local** — `$PWD/notes/` (the `notes/` folder relative to where the user invoked `/summarize`).
2. **Projects directory** — `~/projects/{ProjectName}/notes/`.

Record which of the two exist; this drives the option list in Step 2. If neither exists, no notes-folder question is asked — the user can still type a custom path via the auto-Other field.

Do NOT scan code or read notes yet. Step 2 may skip work based on the user's answer.

## 2. Ask Scope and Confirm Notes Folder

Call `AskUserQuestion` **once**, bundling 1–2 questions based on which notes candidates exist:

- **Scope** — always included.
- **Notes folder** — included only when **both** candidates exist. If exactly one exists, use it silently. If neither exists, omit the question (the user may still hand you a path another way).

```
AskUserQuestion({
  questions: [
    {
      header: "Scope",
      question: "What do you want summarized?",
      multiSelect: false,
      options: [
        { label: "Whole project",   description: "Full summary across all sections" },
        { label: "Recent activity", description: "Current state + recent sessions" },
        { label: "Next steps",      description: "Outstanding work + open issues" }
      ]
    },
    // include ONLY when BOTH local and projects-directory candidates exist:
    {
      header: "Notes folder",
      question: "Which notes folder should I read?",
      multiSelect: false,
      options: [
        { label: "Local",   description: "<absolute path of $PWD/notes/>" },
        { label: "Projects", description: "<absolute path of ~/projects/{ProjectName}/notes/>" },
        { label: "Both",     description: "Read notes from both folders and merge them" }
      ]
    }
  ]
})
```

Rules for this call:
- Both questions in one call — that's what gives the arrow-key/clickable UI.
- Never add an "Other" option — the UI auto-adds one for custom text input. That auto-Other is the implicit fourth choice (the blank text field).
- `label` ≤ 5 words; `header` ≤ 12 chars.
- Hide an option whose folder does not exist on disk (so if only one of Local/Projects exists, the menu collapses to that one + auto-Other and the question is skipped per the rule above).
- If the user types a custom notes path via the auto "Other" input, use it directly.
- If the user picks "Both", treat **both** folders as the active notes sources for Step 4.

## 3. Scan Code Folder

**Skip this step entirely if Scope = "Next steps".**

Otherwise, if the code folder exists, use Glob, Read, and `ls` to:
- Get the directory tree (top 2-3 levels)
- Read `CLAUDE.md` first if present — it often has the most complete project overview
- Read key config files to identify the tech stack: `package.json`, `pyproject.toml`, `Cargo.toml`, `requirements.txt`, `docker-compose.yml`, `Dockerfile`, `vercel.json`, `.env.example`, `tsconfig.json`, `vite.config.*`, `next.config.*`, etc.
- Identify entry points and key source directories
- Check recent git log (`git log --oneline -10`) for recent activity

If the code folder is missing, warn the user and continue with whatever other sources are available.

## 4. Read Project Notes

If a notes folder was selected (or a single candidate used silently), Glob all `.md` files there and Read them. If the user picked "Both", do this for both folders and merge the results. Skip if no notes folder exists or was provided.

## 5. Read Memory File

If a project memory file exists, read it for additional context about the project's state, decisions, and infrastructure.

## 6. Print Structured Summary

The sections printed depend on the **Scope** the user selected. Render only the sections listed below for that scope. If information for a section isn't available, say so briefly rather than omitting the section.

### Scope = Whole project

```
# {ProjectName} — Summary

## Tech Stack
- Languages: ...
- Frameworks: ...
- Database: ...
- Hosting/Deploy: ...
- Key dependencies: ...

## Project Structure
Brief description of key directories and what they contain.

## Current State
What's built, what's deployed, what's working. Derived from code + notes.

## Recent Activity
Summarize the last 2-3 session notes (most recent first). Include dates if available.

## Next Steps
Outstanding work, open issues, or planned features mentioned in notes or memory.
```

### Scope = Recent activity

```
# {ProjectName} — Recent Activity

## Current State
What's live and working right now.

## Recent Activity
Summarize the last 2-3 session notes (most recent first, with dates). Include recent git log highlights.
```

### Scope = Next steps

```
# {ProjectName} — Next Steps

## Next Steps
Outstanding work or planned features from notes and memory.

## Open Issues
Known bugs, blockers, or unresolved questions mentioned in notes or memory.
```

## Rules
- Output to conversation only — do not create or modify any files
- Be concise — this is an orientation tool, not a deep dive
