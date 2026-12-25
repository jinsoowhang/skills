# skills

Custom skills for AI coding agents, including Codex and [Claude Code](https://docs.claude.com/en/docs/claude-code).

## Skills

### `council`

Spawns a 6-agent panel — 5 domain experts plus a devil's advocate — to research, debate, and synthesize a recommendation on any question. Useful for architecture decisions, technology comparisons, career/portfolio questions, or anything that benefits from diverse perspectives.

**Usage**

```
/council <question or topic>
```

Examples: `/council Should I use PostgreSQL or MongoDB?` · `/council How should I structure my portfolio projects?`

**Install**

```bash
mkdir -p ~/.claude/skills/council
cp skills/council/SKILL.md ~/.claude/skills/council/
```

### `explain-highlight`

Presents an answer or report as a locally hosted website. It opens in your browser with collapsible sections and a Light, Dark, or System appearance setting.

**Usage**

Say `site` to open the latest substantive answer. Include `site` with a new request to present its result as a webpage.

**Install in Codex**

```bash
mkdir -p "${CODEX_HOME:-$HOME/.codex}/skills/explain-highlight"
cp -R skills/explain-highlight/. "${CODEX_HOME:-$HOME/.codex}/skills/explain-highlight/"
```

### `explain-highlights`

Claude workflow for highlighting parts of an answer, asking follow-up questions, and reading threaded explanations on a local site.

[Skill instructions](skills/explain-highlights/SKILL.md) are included here. To run the workflow, use an existing Claude setup with the highlight-site runtime (`serve.py`, `watch.py`, `build.py`, and `template.html`) and its companion skills. The supplied Markdown documents that setup.

### `grill-me-yolo`

Auto-answer variant of [grill-me](https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md). Generates the full set of grill-me questions about a plan or design and answers each with a recommended answer, as a flat list — instead of interviewing you one question at a time.

**Usage**

1. Paste a plan or design into Claude Code.
2. Type `grill me yolo`.
3. You'll get a flat list of `Q: …` / recommended answer / `Why: …` triples covering the design tree.
4. Reply with question numbers to override any recommendation, or accept all.

**Install**

```bash
mkdir -p ~/.claude/skills/grill-me-yolo
cp skills/grill-me-yolo/SKILL.md ~/.claude/skills/grill-me-yolo/
```

### `summarize`

Summarizes a project by scanning its code folder, project notes, and Claude Code memory file, then printing a structured overview to the conversation. Three scopes: whole project, recent activity, or next steps.

**Usage**

```
/summarize [ProjectName]
```

If `ProjectName` is omitted, defaults to the current directory's basename.

**Install**

```bash
mkdir -p ~/.claude/skills/summarize
cp skills/summarize/SKILL.md ~/.claude/skills/summarize/
```

**Customize:** the skill assumes projects live under `~/projects/{ProjectName}/` and Claude Code memory lives under `~/.claude/memory/`. If your layout differs, edit the path placeholders in `SKILL.md` (search for `~/projects/` and `~/.claude/memory/`). Requires the Claude Code auto-memory feature for the memory step to be useful.

### `wrap-up`

Templates the end-of-session routine for Claude Code: preview → atomic commits → push (PR or direct) → memory updates → session notes → report. Approval-gated so nothing commits or pushes before you confirm. Adapt to your layout — see Customize below.

**Usage**

```
/wrap-up
```

Trigger phrases: "wrap up", "let's wrap up", "done for today", "end session".

**Install**

```bash
mkdir -p ~/.claude/skills/wrap-up
cp skills/wrap-up/SKILL.md ~/.claude/skills/wrap-up/
```

**Customize:** assumes session notes go to `~/projects/{Name}/notes/Session Notes YYYY-MM-DD.md` and Claude Code memory lives at `~/.claude/memory/`. Edit the path placeholders in `SKILL.md` if your layout differs. The memory step assumes the Claude Code auto-memory feature is enabled.

## Credits

`grill-me-yolo` is a variant of [`grill-me`](https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md) by [Matt Pocock](https://github.com/mattpocock).

## License

[MIT](LICENSE)
