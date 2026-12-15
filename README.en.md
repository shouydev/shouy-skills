# shouy-skills

[Español](README.md) · English

[![skills.sh](https://skills.sh/b/shouydev/shouy-skills)](https://skills.sh/shouydev/shouy-skills)

My personal collection of skills for AI agents. I keep the ones I create and the ones I find online and actually use. The ones that stop being useful go away.

They all use the `SKILL.md` format, so they work in Claude Code, Gemini CLI, Antigravity and other compatible agents.

## Skills

### Icons (`icons`)

| Skill | What it does | Origin |
| --- | --- | --- |
| [pixel-outline-icons](skills/icons/pixel-outline-icons/) | Draws 11×11 pixel outline icons and exports them to SVG | Own |

## Install

```bash
pnpm dlx skills add shouydev/shouy-skills
```

The installer asks which skills you want, for which agents (Claude Code, Gemini CLI, Antigravity, Cursor and others), and whether to install them in the project or for your whole machine. If you don't use pnpm, replace `pnpm dlx` with `npx`.

To update what you have installed: `pnpm dlx skills update`.

## Structure

```
skills/
└── <category>/
    └── <skill>/
        ├── SKILL.md       required
        ├── scripts/       optional
        ├── references/    optional
        └── SOURCE.md      only for third-party skills
```

A category is created when there is a first skill to put in it, for example `icons` or `web-design`.

## Add a skill

1. Put it in `skills/<category>/<name>/`. The folder has the same name as the `name` in its `SKILL.md`.
2. Add it to the table in this README and in `README.md`.
3. If someone else made it, read all of it before installing, keep its license and add a `SOURCE.md` with the original link, author, license, date and anything you changed.

To drop a skill, delete its folder and its row. Git history keeps it.

## License

My own skills are under the [MIT](LICENSE) license. Third-party skills keep theirs, stated in their folder.
