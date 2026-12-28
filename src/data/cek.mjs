import assert from 'node:assert'; import { TIPE } from './tipe.js'; import { UNIT } from './unit.js'; import { EN } from './teks.js';
assert.equal(UNIT.length, 40); assert.equal(new Set(UNIT.map(u => u.id)).size, 40);
for (const u of UNIT) assert(TIPE[u.tipe], u.id);
const kotak = u => { const [w, d] = TIPE[u.tipe].kavling, q = Math.abs(Math.sin(u.putar)) > .5, a = (q ? d : w) / 2, b = (q ? w : d) / 2; return [u.x - a, u.x + a, u.z - b, u.z + b]; };
for (const a of UNIT) for (const b of UNIT) if (a.id < b.id) { const p = kotak(a), q = kotak(b); assert(p[1] <= q[0] + .01 || q[1] <= p[0] + .01 || p[3] <= q[2] + .01 || q[3] <= p[2] + .01, `kavling ${a.id} dan ${b.id} bertumpuk`); }
for (const [k, t] of Object.entries(TIPE)) { assert.equal(t.kavling[0] * t.kavling[1], t.lt, k);
  if (!t.titik) continue; const id = Object.fromEntries(t.titik.map(p => [p.id, p]));
  for (const p of t.titik) for (const q of p.ke) assert(id[q]?.ke.includes(p.id), `${k}: ${p.id} -> ${q} tidak bolak-balik`);
  const lihat = new Set([t.titik[0].id]); for (const p of lihat) id[p].ke.forEach(q => lihat.add(q)); assert.equal(lihat.size, t.titik.length, 'ada titik terputus');
  for (const p of t.titik) assert(t.ruang.some(([, l, a, b, c, d]) => l === p.lantai && p.pos[0] > a && p.pos[0] < b && p.pos[2] > c && p.pos[2] < d), `${p.id} di luar ruangan`); }
for (const T of Object.values(TIPE)) for (const s of [T.info, ...T.ruang.map(r => r[0]), ...T.titik.flatMap(p => [p.nama, ...p.info.map(i => i[1])])]) assert(EN[s], `belum diterjemahkan: ${s}`);
// mode jalan: tidak ada rumah, air, atau pagar yang bisa ditembus; semua tujuan bisa diinjak
import { bebas, gerak, depan, kavling, pintu, RUMAH, TEMPAT, tepi } from './tabrak.js'; import { JEMBATAN as J, LAPANGAN } from './kawasan.js';
for (const u of UNIT) { const p = depan(u); assert(bebas(...p), `depan ${u.id} terhalang`); let q = p; const d = pintu(u); for (let i = 0; i < 400; i++) { const a = d[0] - q[0], b = d[1] - q[1], l = Math.hypot(a, b); if (l < 1.2) break; q = gerak(q, a / l * .1, b / l * .1); } assert(Math.hypot(q[0] - d[0], q[1] - d[1]) < 3.5, `pintu ${u.id} tidak terjangkau`); }
for (const [n, p] of Object.entries(TEMPAT)) assert(bebas(p[0], p[1]), n);
RUMAH.forEach(([a, b, c, d], i) => { const x = (a + b) / 2, z = (c + d) / 2; for (let k = 0; k < 24; k++) { const t = k / 24 * 6.2832, sx = x + Math.cos(t) * 14, sz = z + Math.sin(t) * 14; if (!bebas(sx, sz)) continue; for (const l of [.05, 2.5]) { let p = [sx, sz]; for (let j = 0; j < 14 / l; j++) p = gerak(p, (x - p[0]) / 14 * l, (z - p[1]) / 14 * l); assert(!(p[0] > a && p[0] < b && p[1] > c && p[1] < d), `rumah ${UNIT[i].id} tertembus`); } } });
{ let p = TEMPAT.gerbang.slice(0, 2); const ke = (x, z) => { for (let i = 0; i < 900 && Math.hypot(x - p[0], z - p[1]) > .3; i++) { const l = Math.hypot(x - p[0], z - p[1]); p = gerak(p, (x - p[0]) / l * .15, (z - p[1]) / l * .15); } assert(Math.hypot(x - p[0], z - p[1]) < 1, `tidak sampai ke ${x}, ${z}: ${p}`); }; ke(4, 51); ke(34, J.z0 - 1); ke(J.x1 - 1, J.z0 - 1); for (let i = 0; i < 99; i++) p = gerak(p, 0, -.3); assert(p[1] > J.z0 - J.trotoar, 'jatuh dari jembatan'); for (let i = 0; i < 99; i++) p = gerak(p, 0, .3); assert(p[1] < J.z0, 'masuk jalan raya'); ke(34, J.z0 - 1); }
{ let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647; let p = TEMPAT.gerbang.slice(0, 2), a = 0, jauh = 0; const awal = [...p]; for (let i = 0; i < 60000; i++) { if (i % 40 === 0) a += (r() - .5) * 2.5; const q = gerak(p, Math.sin(a) * .25, Math.cos(a) * .25); assert(bebas(...q), 'masuk penghalang'); assert(q[0] < tepi(q[1]) || q[1] > J.z0 - J.trotoar, 'masuk air'); p = q; jauh = Math.max(jauh, Math.hypot(p[0] - awal[0], p[1] - awal[1])); } assert(jauh > 60, 'tersangkut'); }
{ let p = TEMPAT.lapangan.slice(0, 2); for (let i = 0; i < 99; i++) p = gerak(p, 0, -.1); assert(p[1] < LAPANGAN.z1 - 2, 'pintu lapangan tertutup'); }
for (const u of UNIT) { assert.equal(kavling(u.x, u.z)?.id, u.id); assert.equal(kavling(...depan(u)), undefined); }
console.log('data lolos:', UNIT.length, 'unit');
