// Menyambungkan alamat halaman dengan tampilan: ?unit=E-03, &lihat=rumah, &tur=keluarga
import { besar, lewat, muat, selesai } from './kisi.js'; import { panggung } from './panggung.js'; import { tur, petaSVG } from './tur.js'; import { UNIT } from '../data/unit.js'; import { TIPE, rupiah } from '../data/tipe.js'; import { t } from '../data/teks.js'; import { NAMA as MEREK, WA } from '../data/kontak.js';
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], P = $('.panggung'), kartu = $('.kartu'), isi = (k, v) => { $(`[data-isi=${k}]`).textContent = v; }, NAMA = { tersedia: 'Tersedia', dipesan: 'Dipesan', terjual: 'Terjual' };

const JUDUL = document.title; let S = null, tahap = {}, fokus = null, laciBuka = false;
const baca = () => { const q = new URLSearchParams(location.search), u = UNIT.find(x => x.id === q.get('unit')), T = u && TIPE[u.tipe], p = T?.titik.find(x => x.id === q.get('tur')); return { u, lihat: u && !P.classList.contains('tanpa3d') && q.get('lihat') === 'rumah', tur: p?.id }; };
const pergi = (o, ganti) => { const q = new URLSearchParams(); for (const [k, v] of Object.entries(o)) if (v) q.set(k, v); const s = q.toString(); history[ganti ? 'replaceState' : 'pushState'](null, '', s ? `?${s}` : location.pathname); terap(); };
const kini = () => { const b = baca(); return { unit: b.u?.id, lihat: b.lihat && 'rumah', tur: b.tur }; };
const R = tur($('.tur'), { pindah: id => pergi({ ...kini(), tur: id }, true), keluar: () => pergi({ ...kini(), tur: null }) });

// kartu unit
const gambar = $('[data-isi=foto]'), judul = u => `${TIPE[u.tipe].nama} ${TIPE[u.tipe].lb}/${TIPE[u.tipe].lt}`;
const foto = (akhir = '') => { const k = tahap.u.tipe; gambar.src = `/foto/${k}${akhir}.webp`; gambar.alt = t(akhir ? 'Rumah tipe {a}, ruang keluarga' : 'Rumah tipe {a}, tampak depan', { a: TIPE[k].nama }); $$('[data-foto]').forEach(b => b.setAttribute('aria-pressed', b.dataset.foto === akhir)); };
$('.foto-pilih').onclick = e => { const b = e.target.closest('[data-foto]'); if (b) foto(b.dataset.foto); }; gambar.onerror = () => { $('.foto').hidden = true; }; gambar.onload = () => { $('.foto').hidden = false; };
function isiKartu(u) { const T = TIPE[u.tipe]; isi('id', u.id); isi('status', t(NAMA[u.status])); $('[data-isi=status]').className = u.status; isi('nama', judul(u)); isi('harga', rupiah(u.harga)); isi('info', t(T.info) + (u.cermin ? ' ' + t('Denah unit ini dicerminkan.') : ''));
  $('[data-isi=rincian]').innerHTML = [['Kamar tidur', T.kt], ['Kamar mandi', T.km], ['Lantai', T.lantai], ['Hadap', t(u.hadap)]].map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${b}</dd></div>`).join(''); foto(); const b = $('.pesan-ini'); b.hidden = u.status !== 'tersedia'; b.href = `https://wa.me/${WA}?text=${encodeURIComponent(t('Halo, saya ingin booking {a} di {d} ({b}, {c}). Apakah masih tersedia?', { a: u.id, b: judul(u), c: rupiah(u.harga), d: MEREK }))}`; isi('nama2', judul(u)); isi('info2', t(T.info)); }
const denah = l => { const k = tahap.u?.tipe, d = $('.denah'), satu = TIPE[k]?.lantai === 1; $('.lantai label:nth-of-type(2)').hidden = satu; $('.lantai label:nth-of-type(3) span').textContent = t(satu ? 'Buka atap' : 'Lantai bawah'); d.hidden = !k; if (k) d.innerHTML = petaSVG(k, l === 'atas' ? 1 : 0, '', true) + `<figcaption>${t(satu ? 'Denah' : l === 'atas' ? 'Denah lantai atas' : 'Denah lantai bawah')}</figcaption>`; };

// pindah halaman (siteplan, 360°, tur) lewat kisi kayu; pindah unit atau ruangan langsung
const hal = b => b.tur ? 'tur' : b.lihat ? 'rumah' : 'kawasan'; let galat = '';
const terap = awal => !awal && hal(baca()) !== hal(tahap) ? lewat(tampil) : tampil(awal);
async function tampil(awal) { let siap; const b = baca(), lama = tahap; tahap = b; if (b.u && b.u !== lama.u) isiKartu(b.u); document.title = b.u ? `${b.u.id}, ${judul(b.u)} | ${MEREK}` : JUDUL; const diKartu = !b.u && lama.u && (kartu.contains(document.activeElement) || document.activeElement === document.body);
  P.dataset.mode = b.lihat ? 'rumah' : 'kawasan'; document.documentElement.classList.toggle('kunci', !!b.lihat || !!b.tur); P.classList.toggle('terpilih', !!b.u); kartu.hidden = !b.u || !!b.lihat; $('.rumah-ui').hidden = !b.lihat; if (diKartu && !awal) $('canvas', P).focus({ preventScroll: true });
  if (S && (awal || lama.u !== b.u || lama.lihat !== b.lihat)) if (b.lihat) siap = bukaRumah(b.u); else { P.classList.remove('memuat'); pesan(galat); galat = ''; S.kawasan(b.u, awal); if (b.u && !awal && !b.tur) $('h2', kartu).focus({ preventScroll: true }); }
  if (b.tur) { if (!lama.tur) fokus = document.activeElement; $('canvas', P).dataset.jeda = 1; $('main').inert = $('header').inert = true; siap = Promise.all([siap, R.buka(b.u.tipe, b.tur)]); } else if (lama.tur || awal) { delete $('canvas', P).dataset.jeda; $('main').inert = $('header').inert = false; R.tutup(); fokus?.focus?.({ preventScroll: true }); }
  await siap; }
// pengunjung bisa sudah kembali atau pindah unit sebelum modelnya selesai dimuat
async function bukaRumah(u) { const masih = () => tahap.lihat && tahap.u === u; if (laciBuka) laci(false, true); pesan(''); P.classList.add('memuat');
  try { if (!await S.rumah(u.tipe) || !masih()) return; $('[name=lantai][value=utuh]').checked = true; S.lantai('utuh'); denah('utuh'); if (!tahap.tur) $('.rumah-ui h2').focus({ preventScroll: true }); } catch (e) { console.error(e); if (!masih()) return; galat = 'Model rumah gagal dimuat. Periksa koneksi, lalu coba lagi.'; pergi({ unit: u.id }, true); return; }
  P.classList.remove('memuat'); }
const pesan = (s, muatUlang) => { const m = $('.muat'); $('p', m).textContent = s && t(s); $('button', m).hidden = !muatUlang; m.hidden = !s; P.classList.toggle('galat', !!s); };

// siang 09:45, malam 20:00; perpindahannya melewati senja atau fajar
const SIANG = 9.75, MALAM = 20, saklar = $('.suasana'); let jam = SIANG, geser = 0;
const suasana = () => { const malam = saklar.getAttribute('aria-checked') !== 'true', dari = jam % 24, ke = malam ? MALAM : SIANG + (dari > SIANG ? 24 : 0), t0 = performance.now(), ms = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 1800, n = ++geser; saklar.setAttribute('aria-checked', malam);
  const f = w => { if (n !== geser) return; const k = Math.min(1, Math.max(0, w - t0) / ms); jam = dari + (ke - dari) * k * k * (3 - 2 * k); S?.waktu(jam % 24); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
const laci = (b, diam) => { laciBuka = b; $('.laci').inert = !b; document.body.classList.toggle('laci-buka', b); $('.ke-daftar').setAttribute('aria-expanded', b); S?.laci(b); if (!diam) (b ? $('#judul-daftar') : $('.ke-daftar')).focus({ preventScroll: true }); };
const aksi = { daftar: () => laci(!laciBuka), tutupDaftar: () => laci(false), tutup: () => pergi({}), rumah: () => pergi({ unit: tahap.u.id, lihat: 'rumah' }), kembali: () => pergi({ unit: tahap.u.id }), tur: () => pergi({ ...kini(), tur: TIPE[tahap.u.tipe].titik[0].id }), tur2: () => aksi.tur(), suasana, ulang: () => location.reload(), bersih: () => { $('.saring').reset(); saring(); $('canvas', P).focus({ preventScroll: true }); } };
document.addEventListener('click', e => { const a = e.target.closest('[data-aksi]'); if (a) return aksi[a.dataset.aksi](); const l = e.target.closest('a[data-unit]'); if (l && !e.ctrlKey && !e.metaKey && (S || P.classList.contains('tanpa3d'))) { e.preventDefault(); if (innerWidth < 1100) laci(false, true); pergi({ unit: l.dataset.unit }); } });
document.addEventListener('keydown', e => { if (e.key !== 'Escape' || tahap.tur) return; if (laciBuka && $('.laci').contains(e.target)) laci(false); else if (tahap.u) tahap.lihat ? aksi.kembali() : aksi.tutup(); });
for (const n of ['pointerover', 'focusin']) $('.unit').addEventListener(n, e => S?.sorot(e.target.closest('a')?.dataset.unit)); for (const n of ['pointerleave', 'focusout']) $('.unit').addEventListener(n, () => S?.sorot(null));
const saring = () => { const k = $('[name=tipe]:checked').value, s = $('[name=tersedia]').checked, cocok = u => (!k || u.tipe === k) && (!s || u.status === 'tersedia'); S?.saring(cocok); let n = 0; $$('.unit li').forEach(r => { r.hidden = !cocok(r.dataset); n += !r.hidden; }); const b = $('.bersih'); b.hidden = !k && !s; $('span', b).textContent = t('{n} unit cocok', { n }); $('.jumlah').textContent = n ? t('{n} unit', { n }) : t('Tidak ada unit yang cocok'); };
$('.saring').addEventListener('change', saring); $('.lantai').addEventListener('change', e => { S.lantai(e.target.value); denah(e.target.value); }); addEventListener('popstate', () => terap());
terap(true); muat(.2);
panggung($('canvas', P), $('.label'), { unduh: b => muat(.2 + .75 * b / besar), pilih: id => { if (innerWidth < 1100 && laciBuka) laci(false, true); pergi({ unit: id }); }, lepas: () => pergi({}), putus: ya => ya ? pesan('Tampilan 3D terputus. Muat ulang halaman untuk melanjutkan.', true) : pesan('') }).then(s => { S = s; if (import.meta.env.DEV) window.S = s; pesan(''); P.classList.add('siap'); s.waktu(jam % 24); saring(); return Promise.race([terap(true), new Promise(r => setTimeout(r, 8000))]); }).catch(e => { console.error(e); P.classList.add('tanpa3d'); $('.cadangan').hidden = false; saring(); terap(true); pesan('Siteplan 3D tidak bisa ditampilkan di perangkat ini. Pilih rumah lewat Daftar unit.'); }).finally(selesai);
if (R.mati) $('[data-aksi=tur]').hidden = true;
// ponsel diputar: jarak kamera dihitung ulang
matchMedia('(orientation: portrait)').addEventListener('change', () => { if (S) tahap.lihat ? S.rumah(tahap.u.tipe) : S.kawasan(tahap.u, true); });
if (import.meta.env.DEV) window.T = R;
