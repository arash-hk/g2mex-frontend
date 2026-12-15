/**
 * Regular dodecahedron: 20 vertices, 30 edges, 12 pentagon faces.
 * Face normals point at the 12 vertices of the dual icosahedron (0, ±φ, ±1) and its cyclic permutations.
 */

export type V3 = [number, number, number];

const PHI = (1 + Math.sqrt(5)) / 2;
const IP = 1 / PHI;

export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const norm = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]);
  return [a[0] / l, a[1] / l, a[2] / l];
};
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

export const VERTICES: V3[] = [];
for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) VERTICES.push([x, y, z]);
for (const a of [-1, 1])
  for (const b of [-1, 1]) {
    VERTICES.push([0, a * IP, b * PHI]);
    VERTICES.push([a * IP, b * PHI, 0]);
    VERTICES.push([a * PHI, 0, b * IP]);
  }

/** Circumradius of the vertices above (√3). */
export const CIRCUMRADIUS = Math.sqrt(3);

export type Face = { idx: number[]; normal: V3 };

const NORMALS: V3[] = [];
for (const a of [-1, 1])
  for (const b of [-1, 1]) {
    NORMALS.push([0, a * PHI, b]);
    NORMALS.push([a * PHI, b, 0]);
    NORMALS.push([a, 0, b * PHI]);
  }

export const FACES: Face[] = NORMALS.map((n) => {
  const idx = VERTICES.map((v, i) => [dot(v, n), i] as const)
    .sort((p, q) => q[0] - p[0])
    .slice(0, 5)
    .map((p) => p[1]);
  const c = idx.reduce<V3>((s, i) => [s[0] + VERTICES[i][0] / 5, s[1] + VERTICES[i][1] / 5, s[2] + VERTICES[i][2] / 5], [0, 0, 0]);
  const un = norm(n);
  const u = norm(sub(VERTICES[idx[0]], c));
  const w = cross(un, u);
  idx.sort((i, j) => {
    const pi = sub(VERTICES[i], c), pj = sub(VERTICES[j], c);
    return Math.atan2(dot(pi, w), dot(pi, u)) - Math.atan2(dot(pj, w), dot(pj, u));
  });
  return { idx, normal: un };
});

export const EDGES: [number, number][] = [];
{
  const L = 2 * IP;
  for (let i = 0; i < VERTICES.length; i++)
    for (let j = i + 1; j < VERTICES.length; j++) {
      const d = Math.hypot(...sub(VERTICES[i], VERTICES[j]));
      if (Math.abs(d - L) < 1e-6) EDGES.push([i, j]);
    }
}

/** The five faces that share an edge (two vertices) with face `f`. */
export function neighbours(f: number): number[] {
  const own = new Set(FACES[f].idx);
  return FACES.map((g, i) => [i, g.idx.filter((v) => own.has(v)).length] as const)
    .filter(([i, shared]) => i !== f && shared === 2)
    .map(([i]) => i);
}

/** Rotate around Y, then X. */
export function rotate([x, y, z]: V3, ax: number, ay: number): V3 {
  let c = Math.cos(ay), s = Math.sin(ay);
  [x, z] = [x * c + z * s, -x * s + z * c];
  c = Math.cos(ax);
  s = Math.sin(ax);
  [y, z] = [y * c - z * s, y * s + z * c];
  return [x, y, z];
}
