// Runs inside Affinity (MCP `execute_script`), not in Node.
// Creates one file with an artboard per icon, then exports every artboard to SVG on the Desktop.
// For pixel art only. Fill in CATEGORY and ICONS, then run the whole text: Affinity cannot load it from disk.
// Each icon is a square map where `#` is filled and `.` is empty. All maps must have the same size.
const CATEGORY = 'example';
const ICONS = {
  check: [
    '...........',
    '...........',
    '..........#',
    '.........#.',
    '........#..',
    '.#.....#...',
    '..#...#....',
    '...#.#.....',
    '....#......',
    '...........',
    '...........',
  ],
};

const { app } = require('/application.js');
const { Document, NewDocumentOptions, FileExportOptions, FileExportArea } = require('/document.js');
const { CompoundCommandBuilder, DocumentCommand } = require('/commands.js');
const { ShapeNodeDefinition, PolyCurveNodeDefinition } = require('/nodes.js');
const { Rectangle, CurveBuilder, PolyCurve } = require('/geometry.js');
const { ShapeRectangle } = require('/shapes.js');
const { UnitType } = require('/units.js');
const { FillDescriptor } = require('/fills.js');
const { BlendMode } = require('/common.js');
const { SVG11 } = require('/colours.js');
const { LineStyleDescriptor } = require('/linestyle.js');
const fs = require('/fs.js');

const COLUMNS = 8;
const names = Object.keys(ICONS);
const SIZE = ICONS[names[0]].length;

for (const name of names) {
  const rows = ICONS[name];
  if (rows.length !== SIZE || rows.some((row) => row.length !== SIZE || /[^.#]/.test(row))) {
    throw new Error(`${name} is not a ${SIZE} x ${SIZE} map of "." and "#"`);
  }
}

// Outlines of the pixel shape, so adjacent pixels become one contour without seams.
function contours(rows) {
  const on = (x, y) => rows[y]?.[x] === '#';
  const edges = new Map();
  const add = (from, to) => {
    const key = from.join();
    if (!edges.has(key)) edges.set(key, []);
    edges.get(key).push(to);
  };
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (!on(x, y)) continue;
      if (!on(x, y - 1)) add([x, y], [x + 1, y]);
      if (!on(x + 1, y)) add([x + 1, y], [x + 1, y + 1]);
      if (!on(x, y + 1)) add([x + 1, y + 1], [x, y + 1]);
      if (!on(x - 1, y)) add([x, y + 1], [x, y]);
    }
  }
  const loops = [];
  while (edges.size) {
    const start = [...edges.keys()][0].split(',').map(Number);
    const points = [];
    let point = start;
    let direction = null;
    do {
      const key = point.join();
      const options = edges.get(key);
      // Where two pixels only touch at a corner, turn right to keep their outlines separate.
      const right = direction
        ? options.findIndex((p) => p[0] - point[0] === -direction[1] && p[1] - point[1] === direction[0])
        : 0;
      const [next] = options.splice(Math.max(right, 0), 1);
      if (!options.length) edges.delete(key);
      const step = [next[0] - point[0], next[1] - point[1]];
      if (!direction || step[0] !== direction[0] || step[1] !== direction[1]) points.push(point);
      direction = step;
      point = next;
    } while (point[0] !== start[0] || point[1] !== start[1]);
    loops.push(points);
  }
  return loops;
}

const folder = `${app.userDesktopPath}\\affinity-icons-export\\${CATEGORY}`;
const file = `${folder}\\${CATEGORY}.af`;
if (fs.exists(file)) throw new Error(`${file} already exists: move it first so no manual edits are lost`);
if (!fs.exists(folder)) fs.createDirectories(folder);

const options = NewDocumentOptions.createDefault();
options.units = UnitType.Pixel;
options.dpi = 72;
options.width = SIZE;
options.height = SIZE;
options.marginsEnabled = false;
options.isTransparentBackground = true;
options.createArtboard = true;
const doc = Document.create(options);

if (names.length > 1) {
  const builder = CompoundCommandBuilder.create();
  for (let i = 1; i < names.length; i++) {
    const board = ShapeNodeDefinition.createDefault();
    board.shape = ShapeRectangle.create();
    const x = (i % COLUMNS) * SIZE * 2;
    const y = Math.floor(i / COLUMNS) * SIZE * 2;
    board.setBoundingRectangle(new Rectangle(x, y, SIZE, SIZE));
    builder.addCommand(DocumentCommand.createAddArtboard(board));
  }
  doc.executeCommand(builder.createCommand());
}

[...doc.artboards].forEach((artboard, i) => {
  const { x: left, y: top } = artboard.spreadBaseBox;
  const shape = PolyCurve.create();
  for (const points of contours(ICONS[names[i]])) {
    const curve = CurveBuilder.create();
    points.forEach(([x, y], j) => (j ? curve.lineToXY(x + left, y + top) : curve.beginXY(x + left, y + top)));
    curve.close();
    shape.addCurve(curve.createCurve());
  }
  const none = FillDescriptor.createNone();
  const black = FillDescriptor.createSolid(SVG11.black, BlendMode.Normal);
  const icon = PolyCurveNodeDefinition.create(shape, black, none, LineStyleDescriptor.createDefault(0), none);
  icon.userDescription = names[i];
  artboard.node.userDescription = names[i];
  doc.addNode(icon);
});

// The first SVG preset is the "for export" one, whatever the interface language.
const preset = [...FileExportOptions.allPresetNames].find((name) => name.startsWith('SVG'));
for (const artboard of doc.artboards) {
  const target = `${folder}\\${artboard.description}.svg`;
  doc.export(target, FileExportOptions.createWithPresetName(preset), FileExportArea.createForArtboard(artboard));
}
doc.saveAs(file);
console.log(`${names.length} icon(s) exported with "${preset}" to ${folder}`);
