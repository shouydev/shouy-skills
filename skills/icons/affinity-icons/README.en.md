# affinity-icons

[Español](README.md) · English

A skill that lets an agent create a professional icon library in Affinity: settle the style, draw, export, clean the SVGs and review the set. It works with any visual style, because each project defines its own.

It uses the shared `SKILL.md` format, so the same folder works in Claude Code, Gemini CLI and Antigravity.

## Requirements

- Affinity open, with its MCP server connected to the agent
- Node 18.3 or later

Tested on Windows.

## Install

```bash
pnpm dlx skills add shouydev/shouy-skills --skill affinity-icons
```

## Use

Ask in your own words: "create an icon library in Affinity" or "export and clean the icons in this category".

The cleaning and preview scripts also work on their own:

```
node scripts/normalize-svg.mjs exported icons --canvas 24
node scripts/preview.mjs icons preview.html 16,24,48
```

## Contents

- `SKILL.md`: workflow, review, naming and categories
- `references/affinity-mcp.md`: lessons from using the Affinity MCP
- `scripts/draw-pixels.js`: draws pixel icons in Affinity from text
- `scripts/normalize-svg.mjs`: cleans exported SVGs, no dependencies
- `scripts/preview.mjs`: shows every icon on light and dark
