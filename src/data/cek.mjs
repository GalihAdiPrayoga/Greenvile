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
console.log('data lolos:', UNIT.length, 'unit');
