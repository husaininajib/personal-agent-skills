# Changes

## Unreleased

- Initial environment inventory and Personal Tutor preservation.
- Added a non-overwriting installer for Codex and Claude Code.
`n- Added individual tutor command skills for Claude Code.

- Grouped tutor skills and added name and prefix validation.

- Renamed the general skill to tutor to standardize tutor commands.
- Added meeting-copilot category: nine read-only `meeting-*` Claude Code skills (feasibility, edgecases, estimate, alternative, explain, impact, respond, review, prepare).
- Made meeting-copilot skills portable to Codex (agents/openai.yaml, neutral input note) and added `--platform both` to the installer.

- Added Codex display metadata to tutor skills while retaining automatic invocation.
- Removed tutor display metadata so Codex can use the skill names.
