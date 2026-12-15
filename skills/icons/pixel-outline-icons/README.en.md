# pixel-outline-icons

[Español](README.md) · English

A skill that lets an agent draw pixel outline icons: 11×11 grid, 1-pixel stroke, chunky minimal shapes, one color. It includes 21 base icons and a script that validates, previews and exports them to SVG.

It uses the shared `SKILL.md` format, so the same folder works in Claude Code, Gemini CLI and Antigravity.

## Install

From the root of [shouy-skills](../../../README.en.md):

```
pnpm dlx skills add ./ --skill pixel-outline-icons -g -a claude-code -a gemini-cli -a antigravity
```

## Use

Ask in your own words: "make me a pixel icon of a trophy" or "add a padlock to my icon set".

The script also works on its own, with Node 18 or later:

```
node scripts/pixel-icons.mjs check   icons
node scripts/pixel-icons.mjs preview icons --out preview.html
node scripts/pixel-icons.mjs build   icons --out svg
```

## Contents

- `SKILL.md`: style rules and workflow
- `icons/`: base icons as text
- `scripts/pixel-icons.mjs`: validate, preview and export, no dependencies
- `references/web-usage.md`: sizes and even pixels on any screen
