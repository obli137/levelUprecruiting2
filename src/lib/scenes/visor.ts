import {
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PlaneGeometry,
  Shape,
  SphereGeometry,
  SRGBColorSpace,
  TextureLoader,
  Vector2,
  Vector3,
  type Material,
  type Object3D,
  type Texture,
} from "three";

/* The levelUp visor in 3D. The pieces are traced from the front view of the illustration
   (public/img/cta-emblem.webp, 768 px), and that same illustration is projected on them
   (visor-texture.webp), so it keeps its look from the front and has real depth when it turns.

   Points are pixels of the illustration, right half only: the left half is its mirror.
   Heights (z) and sizes are in scene units; one unit is 200 px. */

type Point = [x: number, y: number];

const CENTER = { x: 383.5, y: 385 };
const UNIT = 200;
/** Part of the illustration that visor-texture.webp and visor-glow.webp cover. */
const CROP = { x: 108, y: 107, size: 552 };
/** How far the pieces lean back as they move away from the center line. */
const SWEEP = 0.34;
/** Size of the beveled edge of the plates. */
const BEVEL = 0.014;

/* Outlines: runs of points that share their ends. Three or more points make a curve. */
const CROWN: Point[][] = [
  [[383.5, 114], [400, 118], [440, 139], [480, 163], [500, 179], [523, 200]],
  [[523, 200], [503, 264]],
  [[503, 264], [520, 288], [540, 320], [560, 360], [570, 385], [579, 421]],
  [[579, 421], [595, 447]],
  [[595, 447], [577, 489]],
  [[577, 489], [572, 492]],
  [[572, 492], [557, 468], [550, 432], [540, 405], [528, 380], [505, 338], [480, 305], [470, 293], [452, 279]],
  [[452, 279], [447, 249]],
  [[447, 249], [383.5, 214]],
];
const WING: Point[][] = [
  [[523, 200], [560, 237], [580, 262], [600, 291], [620, 328], [632, 355]],
  [[632, 355], [595, 447]],
  [[595, 447], [579, 421]],
  [[579, 421], [570, 385], [560, 360], [540, 320], [520, 288], [503, 264]],
  [[503, 264], [523, 200]],
];
const BROW: Point[][] = [
  [[383.5, 215], [446, 249]],
  [[446, 249], [451, 279]],
  [[451, 279], [440, 269], [420, 256], [400, 244], [383.5, 238]],
];
const JAW: Point[][] = [
  [[383.5, 578], [400, 570], [420, 556], [440, 534], [460, 504], [470, 488], [484, 460], [493, 432], [501, 417]],
  [[501, 417], [530, 476]],
  // From here to the bottom it goes a little under the brass piece, to leave no gap.
  [[530, 476], [521, 486]],
  [[521, 486], [519, 498], [506, 530], [486, 561], [465, 585], [437, 604]],
  [[437, 604], [437, 626]],
  [[437, 626], [420, 636], [400, 648], [383.5, 654]],
];
const CHEEK: Point[][] = [
  [[530, 475], [517, 483]],
  [[517, 483], [514, 494], [500, 527], [480, 558], [460, 581], [434, 601]],
  [[434, 601], [434, 628]],
  [[434, 628], [460, 612], [480, 594], [500, 573], [520, 545], [536, 516], [543, 501]],
  [[543, 501], [530, 475]],
];
const RIVETS: [...Point, z: number][] = [[612, 353, 0.3], [524, 499, 0.27], [445.5, 603, 0.27]];

/* The inner walls go down from the edge of the plates to the opening in steps. */
type Step = { z: number; line: Point[] };
const CROWN_WALL: Step[] = [
  { z: 0.283, line: [[383.5, 238], [400, 244], [420, 256], [440, 269], [452, 279], [470, 293], [480, 305], [505, 338], [528, 380], [540, 405], [550, 432], [557, 468], [572, 491]] },
  { z: 0.17, line: [[383.5, 256], [400, 262], [420, 273], [440, 286], [460, 304], [480, 326], [500, 355], [512, 379], [522, 400], [530, 420], [541, 457]] },
  { z: 0.16, line: [[383.5, 266], [400, 271], [420, 282], [440, 297], [460, 317], [480, 341], [500, 372], [512, 400], [520, 420], [533, 455]] },
  { z: 0.02, line: [[383.5, 277], [400, 281], [420, 293], [440, 308], [460, 330], [480, 358], [500, 391], [506, 404], [514, 422], [528, 456]] },
];
const JAW_WALL: Step[] = [
  { z: 0.203, line: [[383.5, 578], [400, 570], [420, 556], [440, 534], [460, 504], [470, 488], [484, 460], [493, 432], [501, 416]] },
  { z: 0.13, line: [[383.5, 565], [400, 557], [420, 541], [440, 519], [455, 499], [470, 472], [481, 447], [485, 432], [492, 417]] },
  { z: 0.125, line: [[383.5, 562], [400, 554], [418, 538], [437, 516], [452, 497], [467, 470], [478, 447], [483, 432]] },
  { z: 0.115, line: [[383.5, 558], [399, 550], [415, 535], [434, 513], [448, 495], [463, 470], [474, 447], [480, 432]] },
  { z: 0.02, line: [[383.5, 554], [397, 547], [412, 532], [430, 511], [445, 492], [460, 468], [470, 447], [477, 432]] },
];
/** The strip between these two steps of each wall is the cyan light. */
const LIGHT_AFTER = { crown: 1, jaw: 2 };

const toX = (px: number) => (px - CENTER.x) / UNIT;
const toY = (px: number) => (CENTER.y - px) / UNIT;

function outline(runs: Point[][], side: number) {
  const place = ([x, y]: Point) => new Vector2(toX(x) * side, toY(y));
  const shape = new Shape();
  shape.moveTo(toX(runs[0][0][0]) * side, toY(runs[0][0][1]));
  for (const [, ...rest] of runs) {
    if (rest.length > 1) shape.splineThru(rest.map(place));
    else shape.lineTo(toX(rest[0][0]) * side, toY(rest[0][1]));
  }
  return shape;
}

/** Projects the illustration from the front, then leans the piece back. */
function finish(geometry: BufferGeometry) {
  const position = geometry.attributes.position;
  const uv = new Float32Array(position.count * 2);
  for (let i = 0; i < position.count; i++) {
    // Both halves meet at x = 0: without its bevel, that edge leaves no groove.
    const x = Math.abs(position.getX(i)) < BEVEL * 1.01 ? 0 : position.getX(i);
    const y = position.getY(i);
    uv[i * 2] = (x * UNIT + CENTER.x - CROP.x) / CROP.size;
    uv[i * 2 + 1] = 1 - (CENTER.y - y * UNIT - CROP.y) / CROP.size;
    position.setX(i, x);
    position.setZ(i, position.getZ(i) - Math.abs(x) * SWEEP);
  }
  geometry.setAttribute("uv", new BufferAttribute(uv, 2));
  geometry.computeVertexNormals();
  return geometry;
}

/** A plate whose front is at `top` and its back at `bottom`, with a fine beveled edge. */
function plate(runs: Point[][], side: number, bottom: number, top: number, materials: Material[]) {
  const geometry = new ExtrudeGeometry(outline(runs, side), {
    depth: top - bottom - BEVEL * 2,
    curveSegments: 12,
    bevelThickness: BEVEL,
    bevelSize: BEVEL,
    bevelOffset: -BEVEL,
    bevelSegments: 3,
  });
  geometry.translate(0, 0, bottom + BEVEL);
  return new Mesh(finish(geometry), materials);
}

/** The surface between two steps of a wall. */
function strip(from: Step, to: Step, side: number, material: Material) {
  const divisions = 64;
  const positions: number[] = [];
  const indices: number[] = [];
  const lines = [from, to].map(({ line, z }) =>
    new CatmullRomCurve3(line.map(([x, y]) => new Vector3(toX(x) * side, toY(y), z))).getSpacedPoints(divisions),
  );
  for (let i = 0; i <= divisions; i++) {
    positions.push(...lines[0][i].toArray(), ...lines[1][i].toArray());
    if (i === divisions) break;
    const a = i * 2;
    indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(positions), 3));
  geometry.setIndex(indices);
  return new Mesh(finish(geometry), material);
}

export type VisorTextures = { surface: Texture; glow: Texture };

const LOADING_LIMIT_MS = 10_000;

/** Rejects if the textures take too long, so that the page can go back to its version without 3D. */
export async function loadVisorTextures(): Promise<VisorTextures> {
  const loader = new TextureLoader();
  const [surface, glow] = await Promise.race([
    Promise.all([
      loader.loadAsync("/img/visor-texture.webp"),
      loader.loadAsync("/img/visor-glow.webp"),
    ]),
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("The visor textures did not load in time")), LOADING_LIMIT_MS),
    ),
  ]);
  for (const texture of [surface, glow]) {
    texture.colorSpace = SRGBColorSpace;
    texture.magFilter = LinearFilter;
    texture.minFilter = LinearMipmapLinearFilter;
    texture.anisotropy = 8;
  }
  return { surface, glow };
}

/** `assemble(0)` leaves the pieces apart and `assemble(1)` closes the visor and lights it. */
export function createVisor({ surface, glow }: VisorTextures) {
  const group = new Group();

  // The illustration already has its light painted, so it goes in as light of its own. What this
  // material adds is the reflection that slides over the metal when the visor turns.
  const painted = (color: number, roughness: number) =>
    new MeshPhysicalMaterial({
      color, metalness: 1, roughness,
      emissive: 0xffffff, emissiveMap: surface, emissiveIntensity: 0.86,
      side: DoubleSide,
    });
  const violet = painted(0x3a2a55, 0.34);
  const brass = painted(0x4a3820, 0.3);
  const violetEdge = new MeshPhysicalMaterial({ color: 0x6f5a90, metalness: 0.85, roughness: 0.32 });
  const brassEdge = new MeshPhysicalMaterial({ color: 0xa8875a, metalness: 0.9, roughness: 0.32 });
  const light = new MeshBasicMaterial({ map: surface, side: DoubleSide, toneMapped: false });
  const halo = new MeshBasicMaterial({ map: glow, transparent: true, depthWrite: false, toneMapped: false });

  const parts: { object: Object3D; away: Vector3; delay: number; spin: number }[] = [];
  const add = (objects: Object3D[], away: [number, number, number], delay: number, spin = 0) => {
    const piece = new Group();
    piece.add(...objects);
    group.add(piece);
    parts.push({ object: piece, away: new Vector3(...away), delay, spin });
  };
  const wall = (steps: Step[], lightAfter: number, side: number) => {
    const last = steps[steps.length - 1];
    return [
      ...steps.slice(1).map((step, i) => strip(steps[i], step, side, i === lightAfter ? light : violet)),
      strip(last, { ...last, z: -0.12 }, side, violetEdge),
    ];
  };
  const rivet = ([x, y, z]: (typeof RIVETS)[number], side: number) => {
    const geometry = new SphereGeometry(0.036, 20, 12);
    geometry.scale(1, 1, 0.55);
    geometry.translate(toX(x) * side, toY(y), z);
    return new Mesh(finish(geometry), brass);
  };

  for (const side of [1, -1]) {
    add(
      [plate(CROWN, side, -0.1, 0.3, [violet, violetEdge]), ...wall(CROWN_WALL, LIGHT_AFTER.crown, side)],
      [side * 0.5, 1.5, 0.6], 0, side * 0.5,
    );
    add(
      [plate(JAW, side, -0.1, 0.22, [violet, violetEdge]), ...wall(JAW_WALL, LIGHT_AFTER.jaw, side)],
      [side * 0.5, -1.6, 0.6], 0.07, side * -0.5,
    );
    add(
      [plate(WING, side, -0.1, 0.3, [violet, violetEdge]), rivet(RIVETS[0], side)],
      [side * 2, 0.7, 0.9], 0.12, side,
    );
    add(
      [plate(CHEEK, side, -0.08, 0.27, [brass, brassEdge]), rivet(RIVETS[1], side), rivet(RIVETS[2], side)],
      [side * 1.5, -1.3, 1.4], 0.24, side * -1.2,
    );
    add([plate(BROW, side, 0.05, 0.33, [brass, brassEdge])], [side * 0.2, 0.9, 1.9], 0.27);
  }

  const size = CROP.size / UNIT;
  const opening = new Mesh(new PlaneGeometry(size, size), halo);
  opening.position.set(toX(CROP.x) + size / 2, toY(CROP.y) - size / 2, -0.3);
  opening.renderOrder = -1;
  group.add(opening);

  function assemble(progress: number) {
    for (const { object, away, delay, spin } of parts) {
      const t = Math.min(1, Math.max(0, (progress - delay) / 0.55));
      const closed = 1 - (1 - t) ** 3;
      object.position.copy(away).multiplyScalar(1 - closed);
      object.rotation.set(0, spin * (1 - closed), spin * 0.6 * (1 - closed));
      object.scale.setScalar(Math.max(0.001, Math.min(1, closed * 1.6)));
    }
    const lit = Math.max(0, (progress - 0.8) / 0.2);
    light.color.setScalar(0.3 + 0.7 * lit);
    halo.opacity = lit;
  }

  return { group, assemble };
}
