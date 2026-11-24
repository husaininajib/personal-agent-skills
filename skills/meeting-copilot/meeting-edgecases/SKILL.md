---
name: meeting-edgecases
description: "Surface overlooked scenarios, UI states, accessibility issues and likely bugs in a proposed design or feature. Manual use in meetings."
argument-hint: "[design or feature description] [--deep]"
disable-model-invocation: true
allowed-tools: Read Grep Glob Bash(git log *) Bash(git diff *) Bash(git status *) Bash(git show *) Bash(ls *)
---

Input: the user's text after the skill name. Claude Code fills it in on the topic line below; in Codex, take it from the user's message.

Find edge cases for: $ARGUMENTS

If the arguments are empty, use the most recent topic discussed in this conversation.

Cover only what is relevant: loading/empty/error/partial/stale states, long or huge data, permissions/roles, concurrency and refetch races, navigation/URL state, responsive layout, keyboard and screen-reader access, i18n/text overflow. Check how similar features in this repo already handle these states and point at those files.

Format: **Biggest gaps** (top 3-5, ranked by user impact, each with one line on why it bites) → **Already handled in repo** (if verified) → **What to say:** (a question or two to raise with the team).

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
