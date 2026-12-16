---
name: affinity-icons
description: Produces a professional icon library in Affinity through its MCP server, from style definition to clean SVGs. Use when defining an icon set, or when drawing, exporting, normalizing, naming or reviewing its icons, in any visual style. Don't use for app icons, favicons, logos or illustrations, or to fetch icons from existing libraries.
---

# Affinity icons

Affinity holds the editable drawings. Normalized SVGs are the deliverable. The visual style is not part of this skill: it lives in each project's design spec.

Requires Affinity open with its MCP server connected, and Node 18.3 or later for the scripts. If the Affinity tools are missing, say so before drawing. Do not replace them with hand-written SVGs.

## 1. Settle the style first

Look for the project's design spec, usually `docs/DESIGN.md`. If there is none, agree on one with the user before drawing. It must fix:

- Canvas size, padding and live area
- Stroke or fill, line weight, caps, joins and corners
- Minimum gap and level of detail
- Display sizes
- Variants, if any
- A few reference icons that show the right level of detail

If the user shares images they like, measure them instead of guessing: grid, line weight, gaps, corners, half steps and which parts of the object were kept. If that library publishes a construction guide, read it too. Write the result down as rules.

Then draw a pilot of about 12 icons that covers the hard cases: minimal shapes, curves, straight corners, dense objects and combined shapes. Correct the spec with what the pilot shows before drawing the rest.

## 2. Draw

1. Start from the real object. List the few parts that identify it and keep its real proportions, such as a basket that narrows or a lid wider than its can. Drop everything else.
2. Check both ways of failing: too plain, when only the name explains the icon, and too busy, when the parts merge at the smallest size.
3. When an icon is not obvious, compare two or three variants at the smallest size before choosing.
4. Show the user the drafts before drawing a whole category.
5. Read `references/affinity-mcp.md` before the first Affinity script of a session.
6. Use one file per category and one artboard per icon.

| Element | Rule |
|---|---|
| Artboard | Named exactly like the final SVG |
| Canvas | Square, the same size for every icon, at 72 dpi |
| Layout | 8 columns, with a gap of one canvas between artboards |
| Guides | If the style needs them, one `_guides` layer per artboard, hidden before export |
| Icon layer | Same name as its artboard |

For pixel art, draft each icon as a text map and let `scripts/draw-pixels.js` draw it. One run creates the file, the artboards, the vector contours and the SVG exports. Fill in a copy and pass its whole text to the Affinity MCP.

Use artboards for icons. Keep pages, the InDesign-like layout mode, for a catalog.

## 3. Export and normalize

Export one SVG per artboard, then clean them. `<skill>` is the folder of this file:

```
node <skill>/scripts/normalize-svg.mjs <input-folder> <output-folder> --canvas <size>
```

- `--padding <units>` rejects any point in the empty margin of the canvas. It checks path points, so subtract half the line width when the icons use strokes.
- `--pixel` is for pixel art: it only accepts whole-number points with horizontal and vertical edges.
 Fix every error in Affinity and export again. Never patch the SVG by hand.

## 4. Review

```
node <skill>/scripts/preview.mjs <svg-folder> <output.html> <sizes, for example 16,24,48>
```

Open the page and look at the whole set, on light and dark:

- Recognizable at the smallest size without reading the name
- Even visual weight: when the set is blurred, no icon stands out
- Asymmetric icons centered optically, not just mathematically
- Shared parts (arrow, plus, badge) identical everywhere, with room around them instead of on top of the lines
- Front or side view, no perspective
- No detail that could be removed

Few icons come out right on the first try. Fix and repeat.

## Naming

- American English, in `kebab-case`.
- Name what the icon shows, not what it is used for: `trash`, not `delete`.
- Group first, then variant: `user-plus`, not `plus-user`.
- No numbers to tell versions apart: never `send-2`.
- Uses and synonyms go in search tags.

## Categories

An icon can belong to several categories. The project decides which categories exist.

- **The main category** comes from the main object. List it first: it decides which Affinity file holds the drawing.
- **Every recognizable part counts,** including a small symbol in a corner. A calendar with a back arrow is in time and in arrows.
- **Obvious meanings count too.** A soccer ball is sports and also entertainment.
- **Test each one:** would someone browsing that category expect this icon? If not, use a search tag. One to three categories is normal.
- **Never duplicate the SVG** to place an icon in another category.

Record categories and tags in one data file that a website can read, such as `icons.json`, when each icon is approved:

```json
"calendar-back": {
  "categories": ["time", "arrows"],
  "tags": ["previous", "reschedule"]
}
```

## Originality

Study other libraries for metaphors and style. Do not trace them on your own initiative. If the user asks to reproduce a reference, note which icons come from it and remind them to check its license before publishing. Generic shapes (arrow, check, menu) will always look alike. For everything else, decide the silhouette yourself.
