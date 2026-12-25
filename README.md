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

### [explain-highlights](skills/explain-highlights/SKILL.md)

Say **site** to open a local version of an answer or report. Use a configured Claude highlight runtime for threaded questions, or a standalone local report with collapsible sections and Light, Dark, and System modes. The interactive runtime is a separate installation.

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

## More skills

- [audio-summary](skills/audio-summary/SKILL.md) — Record a short spoken overview of a page and attach an accessible Listen control.
- [column-map](skills/column-map/SKILL.md) — Trace dbt columns across model layers or compare their lineage between versions.
- [daily-sign-in](skills/daily-sign-in/SKILL.md) — Prepare a daily note, carry tasks forward, and file meeting notes.
- [in-your-own-words](skills/in-your-own-words/SKILL.md) — Restate a request, assumptions, and success criteria before an agreed checkpoint.
- [retro](skills/retro/SKILL.md) — Review agent sessions for recurring friction and rank potential improvements.
- [row-by-row](skills/row-by-row/SKILL.md) — Prepare a narrated technical learning episode with synchronized visuals.
- [visualize](skills/visualize/SKILL.md) — Present diffs, lineage, review maps, and sample rows in a local page.

Install the selected skill by copying its whole directory into your agent's skills directory. Copy linked companion skills as needed.

## Credits

`grill-me-yolo` is a variant of [`grill-me`](https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md) by [Matt Pocock](https://github.com/mattpocock).

## License

[MIT](LICENSE)
