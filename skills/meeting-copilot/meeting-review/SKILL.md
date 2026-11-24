---
name: meeting-review
description: "Comprehensive frontend engineering review of a proposed design or feature: feasibility, edge cases, accessibility, performance, architecture fit, risks. Manual use."
argument-hint: "[design or feature description] [--deep]"
disable-model-invocation: true
allowed-tools: Read Grep Glob Bash(git log *) Bash(git diff *) Bash(git status *) Bash(git show *) Bash(ls *)
---

Input: the user's text after the skill name. Claude Code fills it in on the topic line below; in Codex, take it from the user's message.

Review: $ARGUMENTS

If the arguments are empty, use the most recent design or feature discussed in this conversation.

Cover, only where relevant: architecture fit with existing patterns (verify in repo), component reuse (componentsV2 vs legacy per CLAUDE.md), state/data fetching, API contract assumptions, loading/empty/error states, accessibility, responsive behavior, performance (large lists, rerenders, bundle), testability, maintainability, security/privacy, and rollout risk.

Live mode: verdict, top 3 concerns ranked, top question to ask, **What to say:** (~120 words). `--deep` (and this skill may investigate more broadly when needed): structured sections with Verified / Assumed / Unknown per finding, ranked risks, and a short list of questions for design/product/backend.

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
