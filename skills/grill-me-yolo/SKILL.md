---
name: grill-me-yolo
description: Auto-answer variant of grill-me. Generates the full list of grill-me questions about a plan or design and answers each one with the recommended answer. Use when the user wants the grill-me question set without an interactive interview, or mentions "grill me yolo".
---

Generate the full set of questions you would ask in grill-me about the plan or design currently in context, and answer each one with your recommended answer. Walk every branch of the design tree the same way grill-me would, but emit the questions and recommended answers as a flat list rather than asking them one at a time.

If a question can be answered by exploring the codebase, explore the codebase instead of including the question.

Generate as many questions as the plan warrants — no fixed cap. Stop when the design tree is exhausted; simple plans get a handful, complex ones get many.

## Output format

For each question:

```
**Q[N]: [question]**
[recommended answer]
*Why:* [one-sentence reasoning]
```

After the full list, end with one line:

> Reply with question numbers to override any recommendation, otherwise I'll proceed assuming all stand.

## Answer shorthands

- **"rec"** — the user is accepting all recommendations. Proceed as if every recommended answer were confirmed.
- **"Q[N] [answer]"** — the user is overriding the recommendation for that question. Apply their answer for Q[N] and keep the recommendations for the rest.
