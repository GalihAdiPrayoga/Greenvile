// Tempat yang boleh diinjak di mode jalan. Semua fungsi murni; diperiksa oleh cek.mjs.
import { UNIT } from './unit.js'; import { TIPE } from './tipe.js'; import { LAMPU, PARKIR } from './jalan.js'; import { LAPANGAN as L, JEMBATAN as J } from './kawasan.js'; import { POHON, TEPI } from './alam.js';
// bentuk rumah di kavlingnya: [x0, x1, z0, z1], jalan di z-, ukurannya mengikuti model/luar.mjs
const BADAN = {
  teras: [[-2.55, 3.95, -2.9, 4.1], [-4, -3.92, -2.9, 6], [3.95, 4, 4, 6], [-4, 4, 5.92, 6]],
  sudut: [[-4.4, 1.6, -4.5, 2.5], [-4.4, -.4, 2.5, 7], [4.1, 4.45, -7.3, 7.4], [-4.4, 4.4, 7.15, 7.45]],
  tingkat: [[-3.8, 3.8, -3, 3.6], [-4, -3.92, 3.6, 7.5], [3.92, 4, 3.6, 7.5], [-4, 4, 7.42, 7.5]],
  danau: [[-4.7, 4.7, -5.15, 3.95], [-5, -4.92, -5.15, 10], [4.92, 5, -5.15, 10], [-4.85, 4.85, 9.55, 9.95]],
};
export const PINTU = { teras: [1.4, -2.9], sudut: [.95, -4.5], tingkat: [2.4, -3], danau: [2.6, -5.15] };
export const keDunia = (u, x, z) => { if (u.cermin) x = -x; const c = Math.cos(u.putar), s = Math.sin(u.putar); return [u.x + x * c + z * s, u.z - x * s + z * c]; };
const kotakUnit = (u, [a, b, c, d]) => { const [p, q] = keDunia(u, a, c), [r, s] = keDunia(u, b, d); return [Math.min(p, r), Math.max(p, r), Math.min(q, s), Math.max(q, s)]; };
export const RUMAH = UNIT.map(u => kotakUnit(u, BADAN[u.tipe][0]));
const cx = (L.x0 + L.x1) / 2;
const KOTAK = [
  ...UNIT.flatMap((u, i) => [...BADAN[u.tipe], ...(i % 3 === 1 ? [[PARKIR[u.tipe][0] - .95, PARKIR[u.tipe][0] + .95, PARKIR[u.tipe][1] - 2.25, PARKIR[u.tipe][1] + 2.25]] : [])].map(k => kotakUnit(u, k))),
  [-110, 1.3, 48, 48.25], [9.6, 33, 48, 48.25], [.4, 1.3, 46.4, 48.6], [9.6, 10.5, 46.4, 48.6], [11.8, 14.8, 43.6, 46.6],   // pagar, gerbang, pos jaga
  [L.x0, L.x0, L.z0, L.z1], [L.x1, L.x1, L.z0, L.z1], [L.x0, L.x1, L.z0, L.z0], [L.x0, L.pintu[0], L.z1, L.z1], [L.pintu[1], L.x1, L.z1, L.z1],
  ...[[L.z0 + 1.3, -1], [L.z1 - 1.3, 1]].flatMap(([z, s]) => [[cx - 1.6, cx + 1.6, z + s * .95, z + s * .95], ...[-1.6, 1.6].map(x => [cx + x, cx + x, Math.min(z, z + s * .95), Math.max(z, z + s * .95)])]),
  ...[-5, 5].map(d => [L.x1 + .6, L.x1 + 1.05, (L.z0 + L.z1) / 2 + d - 1.1, (L.z0 + L.z1) / 2 + d + 1.1]),
];
const BULAT = [...POHON.map(([x, z]) => [x, z, .16]), ...LAMPU.map(([x, z]) => [x, x === 5.4 || x === -75.2 ? z : z - 1.1, .08])];
export const tepi = z => { const k = Math.min(TEPI.length - 1.001, Math.max(0, (z + 44) / 2)), i = Math.floor(k); return TEPI[i] + (TEPI[i + 1] - TEPI[i]) * (k - i); };
const R = .34;
// lain = penghalang bergerak [x, z, jari-jari]
export function bebas(x, z, lain = [], r = R) {
  const darat = x > -109.4 && x < tepi(z) - 1 - r && z > -41.6 && z < J.z0 - .3 - r, titi = x > 30 && x < J.x1 + .6 && z > J.z0 - J.trotoar + .1 + r && z < J.z0 - .3 - r;
  if (!darat && !titi) return false;
  for (const [a, b, c, d] of KOTAK) if (x > a - r && x < b + r && z > c - r && z < d + r) return false;
  for (const K of [BULAT, lain]) for (const [a, b, q] of K) { const dx = x - a, dz = z - b, l = q + r; if (dx * dx + dz * dz < l * l) return false; }
  return true; }
// bergerak dari p sejauh (dx, dz): langkah kecil, lalu menyusur bila terhalang
export function gerak([x, z], dx, dz, lain) { const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / .12)), a = dx / n, b = dz / n; const terjebak = lain?.length && !bebas(x, z, lain); if (terjebak) lain = [];
  for (let i = 0; i < n; i++) { if (bebas(x + a, z + b, lain)) { x += a; z += b; continue; } let ok = false; for (const t of [.5, -.5, 1, -1, 1.45, -1.45]) { const c = Math.cos(t), s = Math.sin(t), p = (a * c - b * s) * c, q = (a * s + b * c) * c; if (bebas(x + p, z + q, lain)) { x += p; z += q; ok = true; break; } } if (!ok) break; } return [x, z]; }
// tinggi pijakan
const LANTAI = [[1.6, 9.2, -37, 60, 0], [-76, 2, -18.7, -13.3, 0], [-76, 2, 19.3, 24.7, 0], [-81.2, -75.8, -18.7, 24.7, 0], [-.2, 11, -37, 45, -.02], [-76, 1.6, -20, -12, -.02], [-76, 1.6, 18, 26, -.02], [-82.5, -74.5, -20, 26, -.02], [-98, -76, 1.6, 4.4, -.03], [L.x0, L.x1, L.z0, L.z1, -.03], [L.pintu[0] - .3, L.pintu[1] + .3, L.z1, 1.7, -.03], [-93, -82, 20, 30, -.05], ...UNIT.map(u => { const [w, d] = TIPE[u.tipe].kavling; return [...kotakUnit(u, [-w / 2, w / 2, -d / 2, d / 2]), 0]; })];
export function pijak(x, z) { if (z > 53.6 && x > -112) return -.03; if (x > tepi(z) - 3.7) return .02; for (const [a, b, c, d, y] of LANTAI) if (x > a && x < b && z > c && z < d) return y; return -.16; }
export const depan = u => keDunia(u, PINTU[u.tipe][0], -TIPE[u.tipe].kavling[1] / 2 - 1);
// unit yang kavlingnya memuat titik ini, atau undefined
export const kavling = (x, z) => UNIT.find(u => { const [w, d] = TIPE[u.tipe].kavling, c = Math.cos(u.putar), s = Math.sin(u.putar), p = x - u.x, q = z - u.z; return Math.abs(p * c - q * s) <= w / 2 && Math.abs(p * s + q * c) <= d / 2; });
export const pintu = u => keDunia(u, ...PINTU[u.tipe]);
export const TEMPAT = { gerbang: [3.4, 45, Math.PI], lapangan: [-87.7, 3, Math.PI], jembatan: [35.5, J.z0 - 1.1, Math.PI / 2] };
