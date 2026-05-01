---
name: council
description: Use when the user wants multiple expert perspectives on a question, decision, architecture choice, debugging problem, or any topic that benefits from diverse viewpoints and structured debate — triggers on /council <topic> or requests for "expert panel", "get perspectives", "debate this"
---

# Council — Multi-Expert Deliberation Panel

## Overview

Spawns a 6-agent panel (5 domain experts + 1 devil's advocate) to research, debate, and synthesize high-quality recommendations on any topic. Each expert brings a distinct lens. The devil's advocate challenges all findings before a final synthesized verdict is delivered.

## Usage

```
/council <question or topic>
```

Examples:
- `/council Should I use PostgreSQL or MongoDB for my project?`
- `/council What's the best approach to implement auth in my app?`
- `/council How should I structure my portfolio projects?`
- `/council Is this RAG pipeline architecture sound?`

## Expert Roster

The 5 experts are chosen dynamically based on the topic. The orchestrator (you) must pick the most relevant 5 from this pool — or invent fitting roles if the topic demands it:

| Role | Lens | Best for |
|------|------|----------|
| Systems Architect | Structure, scalability, tradeoffs | Architecture, infra, design decisions |
| Practitioner | Hands-on experience, real-world gotchas | Implementation, tooling, workflow |
| Researcher | Academic rigor, evidence, benchmarks | Technology comparisons, best practices |
| Product Thinker | User impact, business value, priorities | Feature decisions, roadmaps, UX |
| Generalist | Cross-domain connections, simplicity | Anything — brings outside perspective |
| Security Analyst | Attack surface, risk, compliance | Auth, data handling, deployment |
| Data Engineer | Data flow, storage, pipelines | Databases, ETL, analytics |
| Career Strategist | Market trends, skill investment, positioning | Career, portfolio, learning path |
| DevOps Engineer | CI/CD, deployment, observability | Infrastructure, deployment, monitoring |
| Domain Expert | Deep knowledge in the specific field | Specialized topics |

The **Devil's Advocate** is always the 6th agent. Their job is to challenge, not agree.

## Orchestration Steps

Follow these steps exactly. You (the session leader) act as the panel moderator.

### Step 1: Analyze the Topic

Read the user's question. Determine:
1. What domain does this fall in?
2. What kind of answer do they need? (decision, recommendations, analysis, hypothesis)
3. What 5 expert roles would give the most diverse, useful perspectives?

Tell the user: "Convening the council on **{topic}**. Panelists: {role1}, {role2}, {role3}, {role4}, {role5}, and Devil's Advocate."

### Step 2: Spawn 5 Expert Agents in Parallel

Spawn all 5 in a **single message** using the Agent tool. Each agent must:
- Have `subagent_type` set to `"general-purpose"`
- Have a unique descriptive `name`
- Have `mode` set to `"bypassPermissions"`

Every expert prompt MUST include:

```
You are the {ROLE} on a 6-person expert council deliberating on this question:

"{THE USER'S QUESTION}"

CONTEXT FROM THE USER (if any):
{any relevant context — current setup, constraints, preferences, files, etc.}

YOUR PERSPECTIVE:
{role-specific lens and what to focus on}

INSTRUCTIONS:
1. Research thoroughly — use tools to gather real information (web search, docs, code, etc.)
2. Form your expert opinion with EVIDENCE and specific reasoning
3. Be opinionated — don't hedge everything. Take a clear position where appropriate
4. Acknowledge tradeoffs honestly
5. Keep your response under 400 words — density over length
6. Structure your response as:

## {Your Role} Perspective

### Position
[Your clear stance/recommendation in 1-2 sentences]

### Reasoning
[Evidence-backed argument — cite sources, benchmarks, real examples]

### Tradeoffs
[What you'd be giving up with your recommendation]

### Key Recommendation
[Single most important actionable takeaway]
```

### Step 3: Spawn Devil's Advocate

After all 5 experts complete, collect their responses. Then spawn the devil's advocate:

```
name: "devils-advocate"
prompt: |
  You are the DEVIL'S ADVOCATE on a 6-person expert council. Your job is to CHALLENGE
  the panel's findings, not to agree.

  QUESTION UNDER DELIBERATION:
  "{THE USER'S QUESTION}"

  EXPERT FINDINGS:
  {paste all 5 expert responses here}

  YOUR JOB:
  1. Identify where experts AGREE — this is where groupthink is most dangerous
  2. For each expert, find at least 1 specific flaw, blind spot, or unstated assumption
  3. Propose at least 1 alternative that NO expert mentioned
  4. Challenge the framing of the question itself — is the user asking the right question?
  5. Research to verify or refute specific claims made by experts

  FORMAT:
  ## Devil's Advocate

  ### Consensus Risks
  [Where the panel agrees and why that might be wrong]

  ### Expert-by-Expert Challenges
  [Specific challenges to each expert's position]

  ### The Unconsidered Alternative
  [An option or angle no one mentioned]

  ### Reframing the Question
  [Is there a better question the user should be asking?]

  Keep under 400 words. Be constructive, not contrarian for its own sake.
```

### Step 4: Synthesize Final Verdict

After all 6 agents complete, YOU (the moderator) synthesize everything into this format:

```markdown
# Council Verdict: {topic}

## The Question
{user's original question, restated clearly}

## Panel Composition
{list of 6 roles and why they were chosen}

## Consensus Points
[Where 3+ experts agreed — strongest signal]

## Key Debates
[Where experts disagreed — summarize both sides]

## Devil's Advocate Highlights
[The most important challenges raised]

## Verdict
{Your synthesized recommendation — not a majority vote, but a reasoned judgment
that weighs expert input, devil's advocate challenges, and the user's specific context}

## Action Items
1. [Most important next step]
2. [Second priority]
3. [Third priority]

## Dissenting Views Worth Considering
[Minority opinions that have merit even if they didn't win the debate]
```

## Rules

- **Never skip the devil's advocate.** The whole point is structured disagreement.
- **Experts must research, not just opine.** They should use web search, read docs, check code — not just generate opinions from training data.
- **The moderator synthesizes, not summarizes.** The final verdict should be a reasoned judgment, not a list of what each expert said.
- **Context is king.** Always include the user's specific situation (tech stack, constraints, experience level) in every expert prompt.
- **Density over length.** 400 words per expert, not 1000. Force prioritization.
