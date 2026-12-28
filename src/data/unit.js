// 40 unit: letak kavling di siteplan, tipe, status, harga. x ke timur, z ke selatan; putar = arah belakang rumah (0 = selatan).
import { TIPE } from './tipe.js';
const TERJUAL = 'A-03 A-04 B-02 B-07 C-01 C-05 D-03 D-06 E-02'.split(' '), DIPESAN = 'A-08 B-05 C-04 D-07 E-05'.split(' ');
const deret = (blok, tipe, n, muka, utara) => {   // muka = garis depan kavling; utara = rumah di sisi utara jalan
  const isi = ['sudut', ...Array(n).fill(tipe), 'sudut'], lebar = isi.reduce((a, t) => a + TIPE[t].kavling[0], 0); let x = -lebar;
  return isi.map((t, i) => { const [w, d] = TIPE[t].kavling, u = { id: `${blok}-${String(i + 1).padStart(2, '0')}`, tipe: t, x: x + w / 2, z: utara ? muka - d / 2 : muka + d / 2, putar: utara ? Math.PI : 0, hadap: utara ? 'Selatan' : 'Utara', cermin: i === (utara ? isi.length - 1 : 0) && t === 'sudut' }; x += w; return u; });
};
export const UNIT = [
  ...deret('A', 'teras', 7, -20, true), ...deret('B', 'teras', 7, -12, false), ...deret('C', 'tingkat', 6, 18, true), ...deret('D', 'tingkat', 6, 26, false),
  ...Array.from({ length: 6 }, (_, i) => ({ id: `E-0${i + 1}`, tipe: 'danau', x: 21, z: -22 + i * 10, putar: Math.PI / 2, hadap: 'Barat', cermin: false })),
].map(u => ({ ...u, status: TERJUAL.includes(u.id) ? 'terjual' : DIPESAN.includes(u.id) ? 'dipesan' : 'tersedia', harga: TIPE[u.tipe].harga + (u.id === 'E-06' ? 120 : 0) }));
