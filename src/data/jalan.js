// Jalan kawasan: letak lampu dan jalur mobil. Dipakai pembuat model dan halaman. Mobil melaju di lajur kiri.
export const LAMPU = [...[-68, -51, -34, -17].flatMap(x => [[x, -18.2], [x, 19.8]]), ...[-25, -1, 7, 31].map(z => [5.4, z]), [-75.2, 3]];
// lingkar = tikungan membulat, tertutup; lurus = jalan luar, ujungnya hilang di kabut
const lingkar = (ps, r) => { const o = []; ps.forEach((p, i) => { const a = ps.at(i - 1), b = ps[(i + 1) % ps.length], u = q => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; }, A = u(a), B = u(b); for (let k = 0; k <= 8; k++) { const t = k / 8, m = (1 - t) ** 2, n = t * t; o.push([p[0] + r * (A[0] * m + B[0] * n), p[1] + r * (A[1] * m + B[1] * n), 1]); } }); return o; };
export const JALUR = [
  { titik: lingkar([[3.35, 20.65], [3.35, -14.65], [-77.15, -14.65], [-77.15, 20.65]], 4), laju: 5, n: 1 },
  { titik: lingkar([[7.45, -17.35], [7.45, 23.35], [-79.85, 23.35], [-79.85, -17.35]], 6), laju: 4.5, n: 1 },
  { titik: [[-160, 57.8], [132, 57.8]], laju: 10, n: 1, buka: true }, { titik: [[132, 61.2], [-160, 61.2]], laju: 9, n: 1, buka: true },
];
// mobil parkir: hanya di sepertiga rumah. Letak di carport per tipe [x, z, bentuk]
export const PARKIR = { teras: [-1.6, -4.4, 'hatch'], sudut: [-2.4, -6, 'suv'], tingkat: [-1.3, -5.3, 'sedan'], danau: [-1.85, -7.6, 'suv'] };
