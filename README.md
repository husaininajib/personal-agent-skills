# Personal Agent Skills

This is the staging repository for a portable personal skills collection. `skills/` contains the skills actually available for installation; `SKILLS.md` inventories the wider environment, including components that are not redistributed here. The collection groups Personal Tutor and its individual command skills under `skills/personal-tutor/`. The other discovered skills remain on the original device pending provenance, licensing, and dependency review.

## Install

Requires Node.js 18 or later. Review this repository and its skill instructions before installing. From a clone:

```sh
node scripts/install.mjs --platform codex
node scripts/install.mjs --platform codex --apply
node scripts/install.mjs --platform claude --skills tutor --apply
```

The first command previews changes. The second installs every packaged skill; specify comma-separated names after `--skills` to select some. Codex defaults to `~/.agents/skills` and Claude Code to `~/.claude/skills`. Use `--target PATH` to choose a different destination. Existing paths are reported as conflicts and never overwritten or deleted; resolve updates manually only after reviewing changes. A conflict results in a nonzero exit, but other missing skills may still be installed. Restart or open a new session to refresh discovery. Platform-specific syntax and behavior may vary.

For an agent: clone the URL provided by the repository owner, read this README and `SKILLS.md`, preview the desired installation, and ask before replacing existing files. Never assume that inventory-only or host-managed entries are included in `skills/`.

## Organization and validation

Skills live at `skills/<category>/<skill-name>/SKILL.md`. Register each skill's first name component as a prefix in `skill-prefixes.json`; each prefix belongs to one category and every skill name must be unique. Run `node scripts/validate.mjs` before committing. The installer runs the same check and installs each skill directly by name. See `AGENTS.md` for contributor rules.

## Maintain

Git history is the change log once this directory is initialized as a Git repository. Make a commit for each reviewed addition, change, or removal; record upstream URL, revision, license and local changes for imported skills. Review diffs before pulling and before installing. The installer intentionally does not synchronize changes into existing installations automatically. See `docs/PROVENANCE.md` for unresolved licensing and limitations.

Do not commit credentials, personal data, private meeting notes, agent state, machine configuration, or caches. Before publishing, review every file and scan the final Git history; the initial scan is not a guarantee.

## Tutor commands

The general skill is `tutor`; invoke it as `/tutor` in Claude Code or `$tutor` in Codex. The individual skills are named `tutor-explain`, `tutor-simpler`, `tutor-stuck`, `tutor-step`, `tutor-example`, `tutor-why`, `tutor-visual`, `tutor-deep`, `tutor-compare`, `tutor-quiz`, and `tutor-summary`. Install them for Claude Code and invoke them directly, for example `/tutor-quiz`. Start a new session if needed for discovery.

## Meeting copilot commands

Nine read-only, manually invoked skills for live design reviews: `/meeting-prepare`, `/meeting-feasibility`, `/meeting-edgecases`, `/meeting-estimate`, `/meeting-alternative`, `/meeting-explain`, `/meeting-impact`, `/meeting-respond` and `/meeting-review`. Append `--deep` for a thorough analysis. Install all with `node scripts/install.mjs --platform claude --skills meeting-feasibility,meeting-edgecases,meeting-estimate,meeting-alternative,meeting-explain,meeting-impact,meeting-respond,meeting-review,meeting-prepare --apply`.

Install for both Claude Code and Codex in one step: `node scripts/install.mjs --platform both --apply`. Invoke as `/meeting-feasibility ...` in Claude Code or `$meeting-feasibility ...` in Codex. Each skill ships `agents/openai.yaml` so Codex does not invoke it implicitly; Claude-only frontmatter is ignored by Codex.

Tutor skills include Codex display names and descriptions in `agents/openai.yaml`. Automatic invocation remains enabled by default.
