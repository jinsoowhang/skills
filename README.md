# skills

Custom [Claude Code](https://docs.claude.com/en/docs/claude-code) skills.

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

### `grill-me-yolo`

Auto-answer variant of [grill-me](https://github.com/mattpocock/skills/tree/main/skills/grill-me). Generates the full set of grill-me questions about a plan or design and answers each with a recommended answer, as a flat list — instead of interviewing you one question at a time.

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

## Credits

`grill-me-yolo` is a variant of [`grill-me`](https://github.com/mattpocock/skills/tree/main/skills/grill-me) by [Matt Pocock](https://github.com/mattpocock).

## License

[MIT](LICENSE)
