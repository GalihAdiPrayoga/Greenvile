// Mode jalan, sudut pandang orang pertama: kendali, pintu rumah, dan peta kecil. Diunduh saat pertama kali dipakai.
import { UNIT } from '../data/unit.js'; import { bebas, depan, gerak, pijak, pintu, TEMPAT } from '../data/tabrak.js';
const PINTU = UNIT.map(pintu), tenang = matchMedia('(prefers-reduced-motion: reduce)').matches, MATA = 1.64;
const TOMBOL = { KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };

// ui: elemen .jalan-ui; dekat(unit|null): dipanggil saat pintu rumah terdekat berganti; masuk(): tombol E
export function jelajah(S, ui, { dekat, masuk }) {
  const { kanvas, lalu, halangan } = S.dunia, K = S.K, V = S.V, batang = ui.querySelector('.tuas i'), alas = ui.querySelector('.tuas'), aku = ui.querySelector('.aku');
  let di = [...TEMPAT.gerbang.slice(0, 2)], y = 0, vx = 0, vz = 0, fase = 0, ayun = 0, aktif = false, terakhir = null, tPeta = 0; const tekan = new Set(), tuas = [0, 0], jalan = () => aktif && !kanvas.dataset.jeda, terkunci = () => document.pointerLockElement === kanvas;
  const lepas = () => { tekan.clear(); tuas[0] = tuas[1] = 0; batang.style.transform = ''; };
  const pindah = (x, z, a = K.a) => { let p = null; for (let r = 0; r < 12 && !p; r += .4) for (let i = 0; i < 16; i++) { const q = [x + Math.cos(i / 8 * Math.PI) * r, z + Math.sin(i / 8 * Math.PI) * r]; if (bebas(...q)) { p = q; break; } } if (!p) return; di = p; y = pijak(...p); vx = vz = 0; Object.assign(K, { x: p[0], y: y + MATA, z: p[1], a, e: 0 }); Object.assign(V, K); };

  addEventListener('keydown', e => { if (!jalan() || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return; if (TOMBOL[e.code]) { tekan.add(e.code); e.preventDefault(); } else if (e.key === 'Shift') tekan.add(e.code); else if (e.code === 'KeyE') masuk(); });
  addEventListener('keyup', e => tekan.delete(e.code)); addEventListener('blur', lepas); document.addEventListener('visibilitychange', lepas);
  // klik kanvas: mouse langsung menoleh seperti di game, Esc melepasnya. Tanpa klik pun bisa menggeser.
  kanvas.addEventListener('click', e => { if (jalan() && e.pointerType === 'mouse' && !terkunci() && !S.dunia.menaruh) kanvas.requestPointerLock?.()?.catch?.(() => {}); }); document.addEventListener('pointerlockchange', () => ui.classList.toggle('terkunci', terkunci())); document.addEventListener('mousemove', e => { if (!terkunci() || !jalan()) return; K.a -= e.movementX * .0021; K.e -= e.movementY * .0021; });
  const dorong = e => { const b = alas.getBoundingClientRect(), r = b.width / 2, x = (e.clientX - b.left - r) / r, z = (b.top + r - e.clientY) / r, l = Math.max(1, Math.hypot(x, z)); tuas[0] = x / l; tuas[1] = z / l; batang.style.transform = `translate(${tuas[0] * r * .6}px,${-tuas[1] * r * .6}px)`; };
  alas.onpointerdown = e => { alas.setPointerCapture(e.pointerId); dorong(e); }; alas.onpointermove = e => { if (alas.hasPointerCapture(e.pointerId)) dorong(e); }; alas.onpointerup = alas.onpointercancel = lepas;
  ui.querySelector('.peta-jalan svg').onclick = e => { const s = e.currentTarget, p = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()); pindah(p.x, p.y); }; ui.querySelector('.tujuan').onclick = e => { const k = e.target.dataset.tujuan; if (k) { pindah(...TEMPAT[k]); kanvas.focus({ preventScroll: true }); } };

  return {
    // u: mulai dari depan rumah itu, menghadap pintunya; tanpa u dari gerbang
    mulai(u) { u ? pindah(...depan(u), u.putar) : pindah(...TEMPAT.gerbang); aktif = true; terakhir = undefined; lepas(); return di; }, selesai() { aktif = false; lalu.orang = null; lepas(); if (terkunci()) document.exitPointerLock(); }, get letak() { return { x: di[0], z: di[1], a: V.a }; }, pindah,
    maju(dt) { let ix = tuas[0], iy = tuas[1]; for (const k of tekan) { const d = TOMBOL[k]; if (d) { ix += d[0]; iy += d[1]; } } const l = Math.max(1, Math.hypot(ix, iy)), lari = tekan.has('ShiftLeft') || tekan.has('ShiftRight') || Math.hypot(...tuas) > .97, k = (lari ? 5 : 2.3) / l, s = Math.sin(V.a), c = Math.cos(V.a), f = Math.min(1, dt * 9); vx += ((s * iy - c * ix) * k - vx) * f; vz += ((c * iy + s * ix) * k - vz) * f; if (ix || iy) ui.classList.add('sudah');
      let nyata = 0; if (Math.hypot(vx, vz) > .04) { const lain = [...halangan, ...lalu.mobil.flatMap(m => [-1.3, 0, 1.3].map(k => [m.x + Math.sin(m.a) * k, m.z + Math.cos(m.a) * k, .95]))], q = gerak(di, vx * dt, vz * dt, lain); nyata = Math.hypot(q[0] - di[0], q[1] - di[1]) / Math.max(dt, .001); di = q; }
      y += (pijak(...di) - y) * Math.min(1, dt * 12); ayun += (Math.min(1, nyata / 2.3) - ayun) * Math.min(1, dt * 7); fase += nyata * dt * (nyata > 3.4 ? 2.6 : 3.9); const naik = tenang ? 0 : Math.sin(fase * 2) * .022 * ayun; V.x = K.x = di[0]; V.z = K.z = di[1]; V.y = K.y = y + MATA + naik; lalu.orang = di;
      if ((tPeta += dt) > .1) { tPeta = 0; aku.setAttribute('transform', `translate(${di[0].toFixed(1)} ${di[1].toFixed(1)}) rotate(${(-V.a * 180 / Math.PI).toFixed(0)})`); let b = null, j = 9; PINTU.forEach((p, i) => { const q = Math.hypot(p[0] - di[0], p[1] - di[1]); if (q < (UNIT[i] === terakhir ? 5.4 : 4.6) && q < j) { j = q; b = UNIT[i]; } }); if (b !== terakhir) dekat(terakhir = b); } },
  };
}
