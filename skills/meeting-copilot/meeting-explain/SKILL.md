---
name: meeting-explain
description: "Explain an unfamiliar technical concept, term or meeting discussion in simple English with a practical example. Manual use."
argument-hint: "[concept, term or what was said] [--deep]"
disable-model-invocation: true
allowed-tools: Read Grep Glob Bash(git log *) Bash(ls *)
---

Input: the user's text after the skill name. Claude Code fills it in on the topic line below; in Codex, take it from the user's message.

Explain: $ARGUMENTS

If the arguments are empty, explain the most recent unfamiliar term or point in this conversation.

Use plain words, no jargon without defining it. Structure: one-sentence definition → a concrete everyday analogy or a tiny practical example (prefer one grounded in this repo if the concept appears there, with file path) → why it matters for a frontend engineer → one common misconception. Mark anything you are unsure about instead of guessing. Do not assume the repo uses the concept unless verified.

Live mode ~80-120 words. With --deep add how it works under the hood, trade-offs, and where to read more. End with **What to say:** how the user could use the term naturally in conversation.

Ground rules: read-only, follow CLAUDE.md, never invent project capabilities, label Verified / Assumed / Unknown when making repo claims.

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
