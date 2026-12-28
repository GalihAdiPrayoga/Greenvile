// Benda yang diletakkan pengunjung: jenis, simpan, baca, dan tempat yang boleh. Isi tautan tidak dipercaya: yang tidak dikenal dibuang.
import { UNIT } from './unit.js'; import { JALUR } from './jalan.js'; import { bebas, pintu } from './tabrak.js';
export const JENIS = { orang: { nama: 'Orang', r: .3 }, bangku: { nama: 'Bangku', r: .75 }, sepeda: { nama: 'Sepeda', r: .6 }, pohon: { nama: 'Pohon', r: .25 }, mobil: { nama: 'Mobil', r: 1.7 } }, MAKS = 30;
export const WARNA = ['#c2603a', '#2f5d50', '#e2ddcf', '#d9a441', '#34506e', '#7a3b46'];
const KODE = { o: 'orang', b: 'bangku', s: 'sepeda', p: 'pohon', m: 'mobil' }, BALIK = Object.fromEntries(Object.entries(KODE).map(([a, b]) => [b, a])), PINTU = UNIT.map(pintu);
const keJalur = (x, z) => { let d = 1e9; for (const { titik, buka } of JALUR) for (let i = buka ? 1 : 0; i < titik.length; i++) { const [a, b] = titik.at(i - 1), [c, e] = titik[i], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (z - b) * v) / (u * u + v * v || 1))); d = Math.min(d, Math.hypot(a + u * t - x, b + v * t - z)); } return d; };
// tidak di dalam rumah atau air, tidak menutup pintu, tidak di lajur mobil, tidak bertumpuk
export const boleh = ({ j, x, z }, lain = []) => { const r = JENIS[j].r; return bebas(x, z, lain.map(o => [o.x, o.z, JENIS[o.j].r]), r) && z < 53 && keJalur(x, z) > 1.3 + r && PINTU.every(p => Math.hypot(p[0] - x, p[1] - z) > .9 + r); };
// "o.-123.45.90.2" = jenis, x dan z dalam desimeter, arah derajat, warna
export const simpan = isi => isi.map(o => [BALIK[o.j], Math.round(o.x * 10), Math.round(o.z * 10), Math.round(o.a), o.w].join('.')).join('_');
export const baca = s => { const isi = []; for (const q of String(s ?? '').slice(0, 1200).split('_')) { const m = /^([obspm])\.(-?\d{1,4})\.(-?\d{1,3})\.(\d{1,3})\.([0-5])$/.exec(q); if (!m || isi.length >= MAKS) continue; const o = { j: KODE[m[1]], x: m[2] / 10, z: m[3] / 10, a: m[4] % 360, w: +m[5] }; if (boleh(o, isi)) isi.push(o); } return isi; };
