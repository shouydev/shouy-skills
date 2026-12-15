---
name: pixel-outline-icons
description: Draws chunky, minimal, single-color pixel art icons with a 1-pixel outline on an 11×11 grid, and exports them to SVG. Use this skill whenever the user asks for pixel icons, pixelated, retro, 8-bit, Game Boy style or Nucleo Pixel style icons, wants to add an icon to an existing pixel set, or says a pixel icon looks thin, too detailed, blurry or has uneven pixels, even if they do not name the skill. Not for illustrations, sprites or full-color avatars.
---

# Pixel outline icons

Each icon is a text file with 11 rows of 11 columns: `#` is a pixel and `.` is empty. Icons are drawn as text because that makes them easy to count, fix and review pixel by pixel. The script turns them into SVG.

## What makes the style recognizable

- **11×11 grid.** Few, large pixels: that is where the thick stroke comes from. On a 15×15 grid the same icon looks thin and busy. The odd size leaves a center column for arrows and rays.
- **1-pixel stroke, no gaps.** Pixels touch along a side or at a corner. Avoid 2×2 blocks, which read as blobs; they are only fine where a diagonal meets a corner, as in `external-link`.
- **Outline only.** Empty inside: no fill, shadow, dithering or sparkles.
- **Stair-stepped curves and diagonals.** Boxes lose the pixel at each corner.
- **Chunky.** The body fills most of the grid (9 to 11 pixels on its longest side) and tails are short: 3 steps, 4 at most.
- **Minimal concept.** Only what is needed to recognize the object. If it still reads after removing a detail, remove the detail.
- **One color** (`currentColor`) **and static**, unless the user asks otherwise.

## Workflow

1. **Look at the set.** Open 3 or 4 files in `icons/` that resemble what you are about to draw. If the project already has its own set, that set wins. If the icon already exists in `icons/`, use it.
2. **Reduce the object to one sentence.** "House: roof, walls and a door line." If the sentence needs more than three parts, simplify.
3. **Draw it as text.** Start with a centered silhouette, then add one or two inner features. Leave at least 1 empty pixel between parallel lines. Count rows and columns.
4. **Save and validate.** One file per icon, `name.txt`, in a project folder (for example `icons/`), not inside this skill:

   ```
   node <path-to-this-skill>/scripts/pixel-icons.mjs check icons
   ```

   Fix the errors. Warnings are there to make you look: a lone pixel is fine for a button or a dot, and wrong if it is a break in the stroke.
5. **Actually look at it.** Generate the preview and open it if you have a browser or image viewer. Otherwise read the drawing that `check` prints:

   ```
   node <path-to-this-skill>/scripts/pixel-icons.mjs preview icons --out icons/preview.html
   ```

   Ask yourself: is it recognizable at 26 px without reading the name? Does it weigh the same as its neighbors? Could it be mistaken for something else? Fix and repeat. Few icons come out right on the first try.
6. **Export:**

   ```
   node <path-to-this-skill>/scripts/pixel-icons.mjs build icons --out icons/svg
   ```

The script only needs Node 18 or later and has no dependencies. Without Node, write the SVG by hand using the format in `references/web-usage.md`.

## Settled measurements

| Icon | Measurement |
| --- | --- |
| Arrow | 9-pixel line, 3 steps per side |
| Check | long side of 7 steps, short side of 3 |
| Menu | 3 lines of 9 pixels with 2 empty rows between them |
| Search | 9-pixel lens and a 3-step handle |
| Moon | wide crescent with sharp tips, diagonally symmetric |
| Sun | 5-pixel circle with 2-pixel rays |

## Example: what gets corrected

Moon. The first is a thin sickle, the second a bitten cookie, and the third is the right one: wide body and sharp tips.

```
...##......   ...##......   ...##......
..#.#......   ..#..#.....   ..#.#......
.#.#.......   .#...#.....   .#..#......
#..#.......   #....#.....   #...#......
#..#.......   #.....#....   #....#.....
#...#......   #......###.   #.....#....
#....#...##   #.........#   #......####
#.....###.#   #.........#   #.........#
.#.......#.   .#.......#.   .#.......#.
..#.....#..   ..#.....#..   ..#.....#..
...#####...   ...#####...   ...#####...
```

## Original drawings

Studying how an icon library is built is fine; tracing its icons is not, especially paid ones. Generic shapes (arrow, check, menu) will always look alike. For everything else, decide the silhouette yourself.

## References

- `references/web-usage.md`: read it when placing the icons in a page or component. Covers sizing and how to avoid uneven pixels.
- `icons/`: the 21 base icons.
