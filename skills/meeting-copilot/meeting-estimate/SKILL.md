---
name: meeting-estimate
description: "Evaluate implementation complexity, effort, dependencies and uncertainty for a proposed change. Gives ranges and drivers, not commitments. Manual use in meetings."
argument-hint: "[feature or change description] [--deep]"
disable-model-invocation: true
allowed-tools: Read Grep Glob Bash(git log *) Bash(git diff *) Bash(git status *) Bash(git show *) Bash(ls *)
---

Input: the user's text after the skill name. Claude Code fills it in on the topic line below; in Codex, take it from the user's message.

Estimate: $ARGUMENTS

If the arguments are empty, use the most recent topic discussed in this conversation.

Judge complexity by what exists in the repo: reusable components/hooks/queries, number of touchpoints, new API/backend dependency, design-system gaps, state management, testing/Storybook needs. Give a relative size (S/M/L/XL) and a rough range only if evidence supports it; otherwise say what must be learned first. Never state a firm date.

Format: **Size + confidence** → **Main effort drivers** (with file paths) → **Biggest uncertainties / dependencies** → **What would shrink the uncertainty** → **What to say:** (a hedged, honest answer).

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
