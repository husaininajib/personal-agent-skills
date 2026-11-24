---
name: meeting-prepare
description: "Pre-meeting repository familiarization: gather a compact repo brief so later skill calls (/meeting-feasibility, /meeting-impact, etc.) reuse it. Optionally focus on a topic."
argument-hint: "[optional focus area or feature] [--deep]"
disable-model-invocation: true
allowed-tools: Read Grep Glob Bash(git log *) Bash(git diff *) Bash(git status *) Bash(git show *) Bash(ls *)
---

Input: the user's text after the skill name. Claude Code fills it in on the topic line below; in Codex, take it from the user's message.

Prepare repo context. Focus: $ARGUMENTS (if empty, general orientation).

Read CLAUDE.md/README and package.json first, then do targeted exploration (may be broader than other skills): stack and versions, directory layout, state/data-fetching conventions, design-system and styling approach, API client setup, testing/Storybook, lint rules, and—if a focus was given—the existing components, hooks, queries, types and routes closest to it, with paths. Use git log briefly to see recent activity in the focus area.

Output a **Repo brief** under ~250 words (more with --deep): stack, conventions that constrain designs, relevant existing building blocks (paths), known gaps/unknowns. Finish with "Ready — use /meeting-feasibility, /meeting-impact, /meeting-edgecases, etc." Later skills must reuse this brief rather than re-scan. Nothing is written to disk.

Ground rules: read-only, never edit files or install dependencies, cite paths, never invent capabilities, label Verified / Assumed / Unknown.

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
