# Repository instructions for agents

Skills live at `skills/<category>/<skill-name>/SKILL.md`. Preserve original instructions and support files when reorganizing or importing skills.

Every skill name must be unique across the repository, match its folder and frontmatter `name`, and use lowercase letters, digits and single hyphens. A prefix is the first hyphen-separated component of the skill name. `skill-prefixes.json` assigns each prefix to exactly one category; skills sharing that prefix must be in that category. For a new category or prefix, add the category and register its prefix in that file. Keep the existing `personal` prefix for the original `personal-tutor` skill.

Before committing or proposing a change, run `node scripts/validate.mjs`. The installer runs the same checks before installing. Update `SKILLS.md`, provenance and changelog for skill additions, changes or removals. Never copy secrets; check third-party licensing and dependencies. Do not overwrite installed skills or publish changes without the user's approval.
