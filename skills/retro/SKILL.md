---
name: retro
description: Review recent coding-agent sessions for recurring friction and suggest improvements to tools, instructions, navigation, and automated checks. Use when the user asks for a retrospective on one session or a set of sessions.
---

# Retro

Review the sessions the user names. Otherwise, use up to ten recent top-level sessions available through the current harness. Exclude the retrospective itself by session ID and identify nested sessions through log metadata. If transcripts are unavailable, work from the supplied notes or active conversation and state the coverage.

1. Identify the sessions by date and topic. Read them without editing source files. If delegation is authorized, assign independent read-only reviews. Otherwise read the relevant turns in place. Record the symptom, evidence, rough cost, and the smallest change that could have prevented it. Paraphrase examples and omit private identifiers and unnecessary transcript excerpts.
2. Look for repeated discovery problems, missing or unwired checks, inconsistent conventions, overly broad instructions, expensive tool interactions, and gaps in access to information. Inspect actual checks and instructions before proposing new ones.
3. Merge observations by root cause and count the sessions affected. Check whether later changes already addressed the issue. Prefer deterministic checks for mechanical errors, concise navigation pointers for hard-to-find resources, and review guidance for judgment calls.
4. Present **Recommended to fix** and **Nice to have**, ordered by severity and recurrence. Give evidence, the affected file or workflow, and likely side effects. Keep implementation for a separately requested step.

Public inspiration [Matt Pocock's skills collection](https://github.com/mattpocock/skills).
