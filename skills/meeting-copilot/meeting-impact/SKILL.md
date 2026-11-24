---
name: meeting-impact
description: "Identify which existing components, features, APIs and workflows could be affected by a proposed change (blast radius). Manual use in meetings."
argument-hint: "[proposed change] [--deep]"
disable-model-invocation: true
allowed-tools: Read Grep Glob Bash(git log *) Bash(git diff *) Bash(git status *) Bash(git show *) Bash(ls *)
---

Input: the user's text after the skill name. Claude Code fills it in on the topic line below; in Codex, take it from the user's message.

Analyze impact of: $ARGUMENTS

If the arguments are empty, use the most recent change discussed in this conversation.

Trace outward from the thing being changed using targeted Grep: importers/usages, shared hooks and query keys, types, API endpoints and their consumers, stores/contexts, routes, Storybook stories. Separate **Verified affected** (with paths and usage counts) from **Likely affected** (assumed) from **Not checked**. Flag regression-prone spots and what to test. Why it matters: shared code changes silently ripple.

Format: **Blast radius** (Small / Medium / Large) → **Most affected** (top items) → **Risks to test** → **What to say:**.

## Ground rules (apply always)
- Source of project truth: the current repo. Follow its CLAUDE.md or AGENTS.md. If a repo brief from the prepare skill or earlier investigation exists in this conversation, reuse it instead of re-reading.
- Read-only. Never edit files, install dependencies, or run destructive/mutating commands. Use targeted Grep/Glob/Read, not full-repo scans.
- Cite file paths for every codebase-specific claim. Never invent existing components, hooks, APIs or capabilities; if you did not find it, say so.
- Label claims: **Verified** (seen in code), **Assumed** (reasonable inference), **Unknown** (needs checking). Ask a clarifying question only if the answer would materially change the assessment.
- Don't give delivery dates or firm commitments without evidence; use ranges and state what drives them.
- Skip code examples unless essential. Add one short "Why it matters" line so the user builds their own engineering judgment.

## Modes
- **Default (live meeting mode):** ~80-120 words. Verdict/key insight first, only the top concerns, plain natural language. Do a quick targeted search (a few tool calls max). If proper verification needs more, give a preliminary take and list what is unverified. End with **What to say:** one or two sentences the user can say out loud.
- **`--deep`** (present in the arguments): thorough investigation of components, hooks, dependencies, API contracts and patterns, then a structured analysis (headings allowed, no word limit). Still end with **What to say:**.
