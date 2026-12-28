// lewat(kerja): kisi menutup, kerja() mengganti halaman, lalu kisi membuka setelah kerja selesai (paling lama 8 detik, atau 30 bila kemajuannya terlihat).
// Panggilan baru membatalkan yang lama; kisi hanya dibuka oleh panggilan terakhir.
const el = document.querySelector('.kisi'), tidur = ms => new Promise(r => setTimeout(r, ms)); let n = 0, tertutup = null;
export async function lewat(kerja) { const k = ++n; el.classList.add('rapat'); el.querySelector('p').hidden = true; await (tertutup ??= tidur(270)); if (k !== n) return;
  try { await Promise.race([kerja(), tidur(8000).then(() => kabar.hidden ? 0 : tidur(22000))]); } catch (e) { console.error(e); } if (k !== n) return;
  await tidur(60); if (k !== n) return; el.classList.remove('rapat'); tertutup = null; }
const kabar = el.querySelector('p'); export const kabari = (s, f) => { kabar.querySelector('span').textContent = s; kabar.style.setProperty('--f', f); kabar.hidden = false; };

// loader pertama: gambar di dalam huruf bertambah mengikuti unduhan
const P = document.querySelector('.pemuat'); export const besar = +P.dataset.besar;
let sasaran = 0, tampak = 0, penuh; const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches, terisi = new Promise(r => { penuh = r; });
// isinya mengejar unduhan, tapi paling cepat 1,7 detik dari kosong sampai penuh supaya animasinya selalu utuh
export const muat = f => { sasaran = Math.max(sasaran, Math.min(1, f)); }; { let l = performance.now(); const maju = w => { const dt = Math.min(.15, (w - l) / 1000); l = w; tampak = tenang ? sasaran : Math.min(sasaran, tampak + dt / 1.7); P.style.setProperty('--f', tampak); tampak < 1 ? requestAnimationFrame(maju) : penuh(); }; requestAnimationFrame(maju); }
// huruf l dibesarkan dari tengah batangnya, jadi seluruh layar akhirnya berada di dalam huruf itu
export const selesai = async () => { muat(1); await terisi; await tidur(tenang ? 0 : 280); const s = P.querySelector('svg'), h = s.querySelector('text'), i = h.textContent.lastIndexOf('l'); try { const b = h.getExtentOfChar(Math.max(0, i)); s.style.transformOrigin = `${b.x + b.width / 2}px ${b.y + b.height * .5}px`; } catch {} P.classList.add('usai'); setTimeout(() => P.remove(), 1300); };
