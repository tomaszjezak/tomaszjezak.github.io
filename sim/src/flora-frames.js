// From which sides the trees are photographed (tools/trees-page.js) and shown (flora.js). Close together where the cameras
// of the four stops look from, wider apart elsewhere; two heights; the last two are from straight above and from the sun.
export const TURNS = [-1.45, -1.12, -0.8, -0.48, -0.16, 0.16, 0.48, 0.9, 1.9, 3.14, 4.0], TILTS = [0.26, 0.85], GRID = [6, 4], FRAMES = 24, SUN = [0.56, -0.46, 0.69];
const towards = (turn, tilt) => [-Math.sin(turn) * Math.cos(tilt), -Math.cos(turn) * Math.cos(tilt), Math.sin(tilt)]; // from the tree to the camera
export const view = f => f < 22 ? towards(TURNS[f % 11], TILTS[f / 11 | 0]) : f === 22 ? [0, -0.02, 0.9998] : SUN.map(v => v / Math.hypot(...SUN));
