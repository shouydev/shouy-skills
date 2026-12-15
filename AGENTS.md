# Working in this repository

A personal collection of agent skills, laid out as `skills/<category>/<skill>/SKILL.md`.

- Folder name and the `name` in the `SKILL.md` frontmatter must match: lowercase, with hyphens.
- The `description` says what the skill does and when to use it; agents choose skills from it alone.
- Write skills in English. `README.md` is in Spanish and `README.en.md` in English; update both tables whenever a skill is added, renamed, moved or removed.
- Reuse an existing category before creating one. Do not create empty categories.
- Third-party skills: read every file first, report anything suspicious instead of adding it, keep the original license file, and add a `SOURCE.md` with link, author, license, date and changes. If there is no license, say so in `SOURCE.md` and tell the user.
- Skills stay self-contained: no references to files outside their own folder, because they are installed one by one. The skill's own README is the only exception.
- Use `pnpm`, never `npm` or `yarn`.
