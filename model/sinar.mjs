// Struktur pencarian segitiga (BVH) dan penelusur sinar.
import { noise } from './bahan.mjs';
export const SUN = (() => { const v = process.env.MATAHARI?.split(',').map(Number) ?? [-.5, .92, .86], l = Math.hypot(...v); return v.map(a => a / l); })(), SUNC = [6.6, 5.85, 4.75];

export function buildBVH({ n, pos }) {
  const c = new Float32Array(n * 3), bb = new Float32Array(n * 6), idx = new Uint32Array(n), N = [], stack = [];
  for (let i = 0; i < n; i++) { idx[i] = i; for (let k = 0; k < 3; k++) { const a = pos[i * 9 + k], b = pos[i * 9 + 3 + k], d = pos[i * 9 + 6 + k]; bb[i * 6 + k] = Math.min(a, b, d); bb[i * 6 + 3 + k] = Math.max(a, b, d); c[i * 3 + k] = (bb[i * 6 + k] + bb[i * 6 + 3 + k]) / 2; } }
  const area = b => { const x = b[3] - b[0], y = b[4] - b[1], z = b[5] - b[2]; return x < 0 ? 0 : x * y + y * z + z * x; }, empty = () => [1e9, 1e9, 1e9, -1e9, -1e9, -1e9];
  const grow = (b, i) => { for (let k = 0; k < 3; k++) { if (bb[i * 6 + k] < b[k]) b[k] = bb[i * 6 + k]; if (bb[i * 6 + 3 + k] > b[3 + k]) b[3 + k] = bb[i * 6 + 3 + k]; } }, join = (a, b) => { for (let k = 0; k < 3; k++) { a[k] = Math.min(a[k], b[k]); a[k + 3] = Math.max(a[k + 3], b[k + 3]); } };
  const make = (s, e) => { const b = empty(); for (let i = s; i < e; i++) grow(b, idx[i]); N.push({ b, s, e, l: -1, r: -1, ax: 0 }); return N.length - 1; };
  stack.push(make(0, n));
  while (stack.length) { const nd = N[stack.pop()], { s, e } = nd; if (e - s <= 3) continue;
    let best = 1e30, ax = -1, sp = 0; const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = s; i < e; i++) for (let k = 0; k < 3; k++) { const v = c[idx[i] * 3 + k]; if (v < lo[k]) lo[k] = v; if (v > hi[k]) hi[k] = v; }
    for (let k = 0; k < 3; k++) { const w = hi[k] - lo[k]; if (w < 1e-6) continue; const B = 16, bn = Array.from({ length: B }, empty), ct = new Array(B).fill(0); for (let i = s; i < e; i++) { const j = Math.min(B - 1, ((c[idx[i] * 3 + k] - lo[k]) / w * B) | 0); ct[j]++; grow(bn[j], idx[i]); }
      const ra = [], rc = []; let b = empty(), q = 0; for (let j = B - 1; j > 0; j--) { join(b, bn[j]); q += ct[j]; ra[j] = area(b); rc[j] = q; } b = empty(); q = 0; for (let j = 0; j < B - 1; j++) { join(b, bn[j]); q += ct[j]; if (!q || !rc[j + 1]) continue; const cost = area(b) * q + ra[j + 1] * rc[j + 1]; if (cost < best) { best = cost; ax = k; sp = lo[k] + w * (j + 1) / B; } } }
    if (ax < 0) { if (e - s <= 12) continue; ax = 0; sp = NaN; }
    let m = s; if (sp === sp) { for (let i = s; i < e; i++) if (c[idx[i] * 3 + ax] < sp) { const t = idx[i]; idx[i] = idx[m]; idx[m++] = t; } } if (m === s || m === e) m = (s + e) >> 1;
    nd.ax = ax; nd.l = make(s, m); nd.r = make(m, e); stack.push(nd.l, nd.r); }
  const nb = new Float32Array(new SharedArrayBuffer(N.length * 24)), ni = new Int32Array(new SharedArrayBuffer(N.length * 16));
  N.forEach((d, i) => { nb.set(d.b, i * 6); if (d.l < 0) { ni[i * 4] = d.s; ni[i * 4 + 1] = d.e - d.s; } else { ni[i * 4] = d.l; ni[i * 4 + 1] = 0; ni[i * 4 + 2] = d.r; ni[i * 4 + 3] = d.ax; } });
  return { nb, ni, idx };
}

export function penelusur({ nb, ni, tri }, out) { const st = new Int32Array(64);
  return (ox, oy, oz, dx, dy, dz, tmax, any) => {
    const ix = 1 / dx, iy = 1 / dy, iz = 1 / dz; let hT = tmax, hI = -1; let sp = 0, nd = 0;
    for (; ;) { const k = nd * 6; let a = (nb[k] - ox) * ix, b = (nb[k + 3] - ox) * ix, lo = a < b ? a : b, hi = a < b ? b : a; a = (nb[k + 1] - oy) * iy; b = (nb[k + 4] - oy) * iy; if (a > b) { const t = a; a = b; b = t; } if (a > lo) lo = a; if (b < hi) hi = b; a = (nb[k + 2] - oz) * iz; b = (nb[k + 5] - oz) * iz; if (a > b) { const t = a; a = b; b = t; } if (a > lo) lo = a; if (b < hi) hi = b;
      if (hi >= lo && hi > 0 && lo < hT) { const q = nd * 4, c = ni[q + 1]; if (c === 0) { const ax = ni[q + 3], neg = (ax === 0 ? dx : ax === 1 ? dy : dz) < 0; st[sp++] = neg ? ni[q] : ni[q + 2]; nd = neg ? ni[q + 2] : ni[q]; continue; }
        for (let i = ni[q], e = i + c; i < e; i++) { const t = i * 9, ax = tri[t + 3], ay = tri[t + 4], az = tri[t + 5], bx = tri[t + 6], by = tri[t + 7], bz = tri[t + 8], px = dy * bz - dz * by, py = dz * bx - dx * bz, pz = dx * by - dy * bx, det = ax * px + ay * py + az * pz; if (det < 1e-12 && det > -1e-12) continue; const inv = 1 / det, tx = ox - tri[t], ty = oy - tri[t + 1], tz = oz - tri[t + 2], u = (tx * px + ty * py + tz * pz) * inv; if (u < 0 || u > 1) continue;
          const qx = ty * az - tz * ay, qy = tz * ax - tx * az, qz = tx * ay - ty * ax, v = (dx * qx + dy * qy + dz * qz) * inv; if (v < 0 || u + v > 1) continue; const d = (bx * qx + by * qy + bz * qz) * inv; if (d > 0 && d < hT) { if (any) return true; hT = d; hI = i; out.hU = u; out.hV = v; } } }
      if (!sp) { out.hT = hT; out.hI = hI; return hI >= 0; } nd = st[--sp]; }
  };
}
export const sky = (o, dx, dy, dz) => { const t = Math.pow(Math.max(0, dy), .55), c = Math.max(0, dx * SUN[0] + dy * SUN[1] + dz * SUN[2]), g = .7 * Math.pow(c, 24) + .25 * Math.pow(c, 4); o[0] = .95 - .78 * t + g; o[1] = 1.15 - .72 * t + g * .95; o[2] = 1.42 - .4 * t + g * .8; if (dy > .03) { const k = 1.3 / (dy + .12), n = noise(dx * k * 1.4 + 9, 3, dz * k * 1.4) * .6 + noise(dx * k * 3.3, 8, dz * k * 3.3) * .28 + noise(dx * k * 8, 1, dz * k * 8) * .12, c = Math.min(1, Math.max(0, (n - .5) * 4)) * Math.min(1, dy * 6); o[0] += (1.5 - o[0]) * c; o[1] += (1.5 - o[1]) * c; o[2] += (1.52 - o[2]) * c; } if (dy < 0) { o[0] = .3; o[1] = .32; o[2] = .24; } };
