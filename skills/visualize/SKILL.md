---
name: visualize
description: Build a local visual review of a code change, data model, or planned design. Use for readable diffs, architecture and lineage maps, review checklists, or side-by-side examples.
---

# Visualize

Choose the view that answers the user's question:

| Question | View |
| --- | --- |
| What changed? | File tree and diff with a plain-language note per changed file |
| How does the system fit together? | Dataflow, relationship, or lifecycle diagram |
| What should I review? | Review map with dependencies, checks, and open decisions |
| How would designs differ? | Side-by-side examples using synthetic rows |
| How does each input column reach the output? | [Column map](../column-map/SKILL.md) |

For a diff, confirm the base and head, distinguish committed from working-tree changes, and reconcile file and line counts against Git. Explain the effect of each relevant change.

For a review map, start with the objective and planned steps. Trace a small number of layers with verified links from code or documentation. Show evidence and checks for each decision. Use synthetic examples for changes in grain, joins, and double counting.

Render a local HTML page with readable labels, keyboard-accessible controls, and layouts that work at narrow and wide widths. Separate multiple views with tabs or clear sections. Use an existing diagram workflow when available. If the interactive site is configured, follow [explain-highlights](../explain-highlights/SKILL.md). Otherwise open the local page. Add an [audio summary](../audio-summary/SKILL.md) when requested.

Verify the page against the selected revision or design, then return its URL or file link.
