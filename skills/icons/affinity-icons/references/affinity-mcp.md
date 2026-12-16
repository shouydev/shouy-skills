# Affinity MCP notes

Found by testing on Windows in December 2026. Check them again if Affinity changes.

## Session

- Read the `preamble` documentation topic first. The other topics and `execute_script` expect it.
- Scripts return nothing: use `console.log`.
- Scripts cannot be loaded from disk: `eval` and `new Function` are blocked. Pass the full text to `execute_script`.
- According to its documentation, the MCP only reads and writes files on the Desktop. Copy the results into the project.
- `app.userDesktopPath` is the Desktop path. It can be inside OneDrive.

## Documents and artboards

- Create pixel documents with `units = UnitType.Pixel` and `dpi = 72`.
- Set `createArtboard = true` for the first artboard. Add the rest with `DocumentCommand.createAddArtboard`, using a rectangle `ShapeNodeDefinition`.
- Add icons with `doc.addNode(definition)` in document coordinates: add the artboard's `spreadBaseBox.x` and `.y`. Affinity places each one inside the artboard under it.
- Name artboards and layers with `node.userDescription`.
- `scripts/draw-pixels.js` refuses to overwrite an existing `<CATEGORY>.af` file on Desktop. When adding variants or new batches to an existing category, use a temporary batch `CATEGORY` (for example `interface-batch2`) and merge approved artboards into the category `.af` file in Affinity.

## Strokes

- Set caps and joins on a `LineStyle`, then call `LineStyleDescriptor.create(lineStyle)`. Changing `descriptor.lineStyle.cap` has no effect on the drawing.
- No command was found to expand a stroke into an outline. Do it by hand.

## Export

- Preset names depend on the interface language. List them with `FileExportOptions.allPresetNames`.

| Preset (Spanish) | Result |
|---|---|
| SVG (para exportar) | Correct. Use this one |
| SVG (digital, calidad alta) | Changed a 24 × 24 canvas to 100 × 100 |
| SVG (acoplado) | Turned the icon into a PNG |

- Export one artboard with `FileExportArea.createForArtboard(artboard)`.
- The result has document-wide coordinates, a `transform` and an extra rectangle. `normalize-svg.mjs` fixes this.
- Convert rectangles and ellipses to curves: the normalizer only accepts paths.
- Hidden layers are not exported.
