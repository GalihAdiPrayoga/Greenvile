# Greenvile: rencana implementasi semua update

**Tanggal:** 28 Desember 2026
**Spec:** `../specs/2026-12-26-perumahan-3d-design.md`, bagian "Perubahan 28 Desember 2026"
**Status:** Selesai 28 Desember 2026. Tahap 3 sampai 5 berubah atas permintaan pengguna: lihat "Perubahan lanjutan" pada spec.

## Ringkasan
1. Merek Greenvile, logo, foto, navbar, tombol kembali.
2. Loader jendela huruf dan transisi kisi kayu.
3. Lapangan, jembatan rangka, pulau.
4. Mode jalan dengan karakter, masuk rumah dari jalan, peta kecil.
5. Meletakkan objek dan membagikannya.

Semua path relatif terhadap folder `perumahan/`. Setiap tahap berakhir dengan situs yang bisa dipakai dan ditunjukkan ke pengguna.

## Alat uji yang dipakai berulang
- **Cek data:** `node src/data/cek.mjs`
- **Build:** `npm run build`
- **Potret:** skrip Chrome headless di folder kerja sementara. Ukuran wajib: 1280×760, 768×1024, 375×812, 812×375, 320×568, siang dan malam.
- **Alur:** pilih rumah → 360° → tur → kembali → kembali.
- **FPS:** diukur tanpa render atau build lain berjalan.

---

## Tahap 1: Merek dan tampilan

### Task 1: Titik kembali (selesai)
**Files:** `[NEW] .git/` (lokal, tanpa push), `[MODIFY] .gitignore` (tambah `.beku/`)
- Proyek belum memakai git, jadi belum ada cara membatalkan perubahan. `git init`, lalu commit keadaan sekarang.

**Validasi:** `git status` bersih; tidak ada file `.env` yang ikut.
**Bergantung pada:** tidak ada

### Task 2: Nama dan logo (selesai)
**Files:**
- `[MODIFY] src/data/kontak.js`: konstanta `NAMA`
- `[NEW] src/components/Logo.astro`: ikon SVG, `currentColor`
- `[MODIFY] public/favicon.svg`: ikon yang sama, disederhanakan
- `[MODIFY] src/pages/index.astro`, `src/pages/404.astro`: judul, meta, header
- `[MODIFY] src/data/teks.js`, `src/scripts/utama.js`, `src/styles/global.css`: teks, judul tab, ukuran logo

**Detail:**
- Telusuri bentuk ikon dari saluran transparansi PNG menjadi SVG, supaya tajam di semua ukuran dan bisa berganti warna saat malam.
- Header: ikon + tulisan "Greenvile" dengan Mona Sans.
- Pesan WhatsApp menyebut nama perumahan.

**Validasi:** SVG ditumpuk di atas PNG asli dan garisnya berimpit. Pencarian "Selasar" di `src/` dan `dist/` hanya menyisakan kunci terjemahan internal. Favicon terbaca pada 16 px.
**Bergantung pada:** Task 1

### Task 3: Foto baru (selesai)
**Files:** `[MODIFY] public/foto/*.webp` (8 file), `[MODIFY] src/pages/index.astro`, `src/data/teks.js`, `src/styles/global.css` (keterangan "Illustration"), `[MODIFY] prompt-foto-rumah.md` (nama)
- Hilangkan emblem dan pelat mobil di foto Teras, Sudut, dan Tingkat.

**Validasi:** delapan foto tampil di kartu, tab Outside/Inside benar, tiap foto di bawah 450 KB, emblem tidak terlihat pada pembesaran.
**Bergantung pada:** Task 1

### Task 4: Navbar dan tombol kembali (selesai)
**Files:** `[MODIFY] src/pages/index.astro`, `src/styles/global.css`
- Tukar posisi dua tombol. Di halaman 360°, matahari/bulan tetap di kanan karena All homes tidak tampil.
- Tombol "Leave" di tur tanpa latar, teks putih dengan bayangan. Urutan Tab mengikuti urutan yang terlihat.

**Validasi:** terbaca di ruangan paling terang (Danau, ruang keluarga) dan malam hari; area sentuh minimal 44 px; semua ukuran layar.
**Bergantung pada:** Task 2

---

## Tahap 2: Loader dan transisi

### Task 5: Loader jendela huruf (selesai; desain diganti dari garis kontur ke H)
**Files:**
- `[NEW] src/components/Pemuat.astro`: SVG kontur dan 40 titik dibuat saat build, CSS ditulis langsung di halaman supaya tampil sebelum JavaScript selesai diunduh
- `[MODIFY] src/pages/index.astro`: pasang, plus `noscript`
- `[MODIFY] src/scripts/panggung.js`: laporkan kemajuan unduhan `kawasan.glb` dan `mobil.glb`
- `[MODIFY] src/scripts/utama.js`: nyalakan titik, tutup loader

**Detail:**
- Titik mengikuti letak 40 unit di `unit.js`. 8 titik pertama saat JavaScript siap, sisanya mengikuti byte yang diterima, penuh saat gambar 3D pertama selesai.
- Jika server tidak memberi ukuran file, kemajuan dihitung per file.
- Loader menutup juga saat 3D gagal, supaya pesan dan daftar rumah tetap bisa dipakai.
- Tautan langsung ke 360° atau tur: loader menutup setelah halaman tujuan siap.

**Validasi:** laju 1,5 Mbps (titik bertambah bertahap), tanpa batas (tidak ada jeda buatan), tanpa WebGL, tanpa JavaScript, model gagal diunduh, gerak minimal.
**Bergantung pada:** Task 2

### Task 6: Transisi kisi kayu (selesai)
**Files:**
- `[NEW] src/scripts/kisi.js`: `lewat(kerja)` menutup, menunggu `kerja`, membuka
- `[MODIFY] src/scripts/utama.js`: pakai di perpindahan siteplan, 360°, dan tur
- `[MODIFY] src/scripts/tur.js`: beri tahu saat panorama pertama siap atau gagal
- `[MODIFY] src/pages/index.astro`, `src/styles/global.css`: bilah, menggantikan pemutar loading lama

**Detail:**
- Menutup 0,25 detik, membuka 0,45 detik. Hanya `transform`, supaya ringan.
- Perpindahan baru membatalkan yang lama. Setelah 8 detik kisi selalu membuka dan pesan yang sesuai tampil.
- Fokus pindah ke halaman tujuan setelah kisi membuka.

**Validasi:** ulangi uji balap (360° lalu kembali pada 8 Mbps), klik cepat berulang, tombol kembali browser, unduhan gagal, gerak minimal. Kisi tidak pernah tertinggal menutup layar.
**Bergantung pada:** Task 5

---

## Tahap 3: Kawasan

### Task 7: Lapangan mini soccer
**Files:**
- `[NEW] src/data/kawasan.js`: ukuran dan letak lapangan, jembatan, pulau; dipakai model dan mode jalan
- `[MODIFY] model/luar.mjs`: hapus clubhouse, buat lapangan
- `[MODIFY] model/bahan.mjs`, `model/glb.mjs`: bahan rumput lapangan dan jaring
- `[MODIFY] src/scripts/dunia.js`: cahaya sorot malam

**Detail:** letak x −101,5 sampai −85,5 dan z −27 sampai −1. Pohon di area itu dan 1,5 m sekelilingnya dikosongkan. Garis, dua gawang, pagar jaring 4 m, empat tiang lampu, pintu masuk ke jalan setapak.

**Validasi:** potret dari atas dan dekat, siang dan malam; tidak ada pohon di dalam lapangan; garis tidak berkedip.
**Bergantung pada:** Task 1

### Task 8: Jembatan rangka dan pulau
**Files:** `[MODIFY] src/data/kawasan.js`, `model/luar.mjs`, `model/bahan.mjs`, `src/scripts/panggung.js` (batas geser kamera ke timur)

**Detail:** rangka Warren 20 m, lima panel 4 m, tinggi 3 m, lebar jalan 2,6 m, dari promenade di z −7 ke pulau berpusat x 64. Batang atas, batang bawah, diagonal bolak-balik membentuk segitiga, pengaku atas, pelat sambungan, pagar tangan, dan kaki di air. Pulau: gundukan, gazebo, beberapa pohon.

**Validasi:** segitiga terbaca jelas dari sudut awal siteplan dan dari dekat; ujung jembatan menyambung dengan tanah; pulau tidak tertelan kabut.
**Bergantung pada:** Task 7

### Task 9: Bangun ulang model dan gambar turunan
**Files:** `[MODIFY] public/model/kawasan.glb`, `public/siteplan.webp`, `public/bagikan.jpg`

**Validasi:** `kawasan.glb` di bawah 1,2 MB; FPS siteplan tidak turun lebih dari 10% dari sekarang (diam 58–61, diputar 34–58).
**Bergantung pada:** Task 8

---

## Tahap 4: Mode jalan

### Task 10: Percobaan kelancaran (gerbang keputusan)
**Files:** `[MODIFY] src/scripts/panggung.js`, `model/glb.mjs` (hanya bila model kawasan perlu dipecah)

**Detail:** kamera setinggi mata berjalan otomatis melewati deret rumah, lalu diukur. Sebelumnya, setiap gambar siteplan diketahui paling banyak terbebani jumlah segitiga (sekitar 403 ribu), bukan resolusi. Urutan peringanan bila perlu:
1. rumah di luar pandangan tidak digambar
2. model kawasan dipecah menjadi beberapa bagian
3. jarak pandang dipendekkan dengan kabut
4. ketajaman diturunkan

**Lulus bila:** rata-rata ≥ 30 gambar per detik di Intel HD 4600. Bila tetap gagal setelah empat langkah, berhenti dan laporkan pilihannya ke pengguna sebelum lanjut.
**Bergantung pada:** Task 9

### Task 11: Tabrakan
**Files:** `[NEW] src/data/tabrak.js`: fungsi murni `gerak(dari, ke)`, `[NEW] src/data/tabrak.cek.mjs`, `[MODIFY] package.json` (skrip `cek`)
- Penghalang: badan rumah, pagar, pos jaga, jaring lapangan, rangka jembatan, gazebo, tepi air. Tinggi pijakan mengikuti jembatan dan pulau.

**Validasi:** skrip cek: tidak bisa masuk ke 40 rumah dari arah mana pun, tidak bisa masuk air, bisa menyeberang jembatan bolak-balik, tidak tersangkut di sudut, langkah besar saat FPS rendah tidak menembus dinding.
**Bergantung pada:** Task 8. Bisa berjalan bersamaan dengan Task 10.

### Task 12: Karakter
**Files:** `[NEW] model/orang.mjs`, `[MODIFY] model/glb.mjs`, `model/bahan.mjs`, `[NEW] public/model/orang.glb`
- Orang bergaya sederhana, anggota badan terpisah supaya langkahnya digerakkan kode: diam, jalan, lari. Bentuk yang sama dipakai untuk objek "orang" dengan warna baju berbeda.

**Validasi:** potret depan, samping, belakang; kaki tidak meluncur saat berjalan; file di bawah 60 KB.
**Bergantung pada:** Task 1

### Task 13: Berjalan
**Files:**
- `[NEW] src/scripts/jelajah.js`: kendali, kamera, animasi; diunduh hanya saat tombolnya ditekan
- `[NEW] src/components/Jelajah.astro`: tombol, petunjuk singkat, joystick
- `[MODIFY] src/scripts/panggung.js`, `src/scripts/utama.js`: mode baru, alamat `?jalan=1`
- `[MODIFY] src/styles/global.css`

**Detail:**
- Tombol "Walk around" di siteplan. Mulai dari gerbang, atau dari depan rumah yang sedang dipilih.
- Kamera tidak menembus dinding. Mobil berhenti bila karakter ada di depannya.
- Dua rumah terdekat memakai model `-ringan`, dengan jarak ganti yang mencegah kedip.
- Masuk memakai transisi kisi. Escape atau Back untuk keluar.
- Gerak minimal: tanpa ayunan kamera.

**Validasi:** keyboard, mouse, sentuh dengan dua jari bersamaan; semua ukuran layar; pindah tab saat tombol ditekan tidak membuat karakter jalan sendiri; FPS ≥ 30.
**Bergantung pada:** Task 6, 10, 11, 12

### Task 14: Masuk rumah dari jalan dan peta kecil
**Files:** `[MODIFY] src/scripts/jelajah.js`, `src/components/Jelajah.astro`, `src/scripts/utama.js`, `src/data/teks.js`, `src/styles/global.css`
- Dalam 4 m dari pintu muncul kartu kecil: nomor, tipe, harga, status, "Step inside". Tombol booking hanya untuk rumah yang tersedia.
- Keluar dari tur mengembalikan karakter ke tempat dan arah semula.
- Peta kecil dari data unit: posisi, arah, titik status. Klik untuk pindah ke depan rumah, lapangan, atau jembatan.

**Validasi:** alur jalan → tur → kembali untuk keempat tipe; titik pindah tidak pernah jatuh di dalam penghalang (skrip cek untuk 40 unit).
**Bergantung pada:** Task 13

---

## Tahap 5: Meletakkan objek

### Task 15: Model dan data objek
**Files:** `[NEW] model/benda.mjs` (bangku, sepeda, pohon), `[MODIFY] model/glb.mjs`, `[NEW] public/model/benda.glb`, `[NEW] src/data/benda.js` (daftar jenis, simpan, baca, periksa), `[NEW] src/data/benda.cek.mjs`
- Orang dan mobil memakai model yang sudah ada.
- Data dari tautan tidak dipercaya: hanya jenis yang dikenal, angka dibatasi ke dalam kawasan, paling banyak 30, sisanya dibuang.

**Validasi:** skrip cek: simpan lalu baca menghasilkan data yang sama; tautan rusak, terlalu panjang, atau berisi kode tidak menimbulkan galat; `benda.glb` di bawah 80 KB.
**Bergantung pada:** Task 12

### Task 16: Meletakkan, mengubah, membagikan
**Files:**
- `[NEW] src/scripts/taruh.js`: pilih, letakkan, geser, putar, hapus, urungkan
- `[NEW] src/components/Taruh.astro`: baki objek dan tombolnya
- `[MODIFY] src/scripts/panggung.js`, `src/scripts/utama.js`, `src/styles/global.css`

**Detail:**
- Bisa dari siteplan dan mode jalan. Bayangan objek tampak hijau bila boleh dan merah bila tertutup rumah, air, atau jalan masuk rumah.
- Tersimpan otomatis di browser. "Copy link" menyalin tautan berisi susunannya. Membuka tautan orang lain tidak menimpa susunan sendiri sebelum diubah.
- Keyboard: panah menggeser, R memutar, Delete menghapus.
- Objek ikut menjadi penghalang di mode jalan.

**Validasi:** 30 objek dengan FPS ≥ 30; muat ulang halaman; buka tautan di profil browser lain; penyimpanan browser diblokir; sentuh di ponsel.
**Bergantung pada:** Task 13, 15

---

## Tahap 6: Pemeriksaan akhir

### Task 17: QA dan dokumentasi
**Files:** `[MODIFY]` rencana ini, spec, dan `prompt-foto-rumah.md`
- Ulangi semua skenario QA 28 Desember, axe di semua tampilan termasuk mode jalan, keyboard penuh, semua ukuran layar, FPS, dan ukuran unduhan awal.

**Lulus bila:** tidak ada galat konsol, axe bersih, unduhan awal ≤ 1 MB dengan kompresi, `jelajah.js` dan `taruh.js` tidak ikut terunduh di awal.
**Bergantung pada:** semua

---

## Daftar file

| Kelompok | Baru | Berubah |
|---|---|---|
| Halaman | `Logo`, `Pemuat`, `Jelajah`, `Taruh` di `src/components/` | `index.astro`, `404.astro`, `global.css` |
| Skrip | `kisi.js`, `jelajah.js`, `taruh.js` | `utama.js`, `panggung.js`, `tur.js`, `dunia.js` |
| Data | `kawasan.js`, `tabrak.js`, `tabrak.cek.mjs`, `benda.js`, `benda.cek.mjs` | `kontak.js`, `teks.js`, `cek.mjs` |
| Pembuat model | `orang.mjs`, `benda.mjs` | `luar.mjs`, `bahan.mjs`, `glb.mjs` |
| Hasil | `orang.glb`, `benda.glb` | `kawasan.glb`, `siteplan.webp`, `bagikan.jpg`, `foto/*`, `favicon.svg` |
| Lain | – | `package.json`, `.gitignore`, `prompt-foto-rumah.md`, spec |

## Risiko
| Risiko | Penanganan |
|---|---|
| Mode jalan terlalu berat di Intel HD 4600 | Diuji di Task 10 sebelum fiturnya dibangun |
| `panggung.js` dan `utama.js` disentuh banyak task | Dikerjakan berurutan; alur utama diuji setelah tiap task |
| Rumah dari dekat tampak sederhana | Dua rumah terdekat diganti model `-ringan` |
| Panorama Danau tidak menampilkan jembatan | Diterima; render ulang terpisah bila diminta |
| Foto tidak persis sama dengan model 3D | Keterangan "Illustration" |

## Keamanan
- Isi tautan bagikan divalidasi (Task 15) dan tidak pernah dimasukkan sebagai HTML.
- Tidak ada server, login, atau rahasia. `npm audit` dicatat; kenaikan ke Astro 7 terpisah.

## Pembatalan
Satu commit per task, jadi setiap task bisa dibatalkan sendiri. Mode jalan dan objek berada di file terpisah dan bisa dimatikan dengan menghapus tombolnya.

## Urutan dan pesan commit
1. `chore: titik awal sebelum update Greenvile`
2. `feat(merek): nama dan logo Greenvile`
3. `feat(kartu): foto rumah baru`
4. `feat(navbar): tukar tombol dan tombol kembali tanpa latar`
5. `feat(loader): jendela huruf`
6. `feat(transisi): kisi kayu`
7. `feat(kawasan): lapangan mini soccer`
8. `feat(kawasan): jembatan rangka dan pulau`
9. `build(model): bangun ulang kawasan`
10. `perf(jalan): percobaan kelancaran`
11. `feat(jalan): tabrakan`
12. `feat(model): karakter`
13. `feat(jalan): mode berjalan`
14. `feat(jalan): masuk rumah dan peta kecil`
15. `feat(objek): model dan data`
16. `feat(objek): letakkan dan bagikan`
17. `docs: hasil QA`

## Kelengkapan permintaan
| Permintaan | Task |
|---|---|
| Foto dari zip | 3 |
| Meletakkan karakter atau objek | 12, 15, 16 |
| Berjalan mengelilingi dunia 3D | 10–14 |
| Bangunan kiri menjadi lapangan | 7, 9 |
| Jembatan rangka segitiga | 8, 9 |
| Tombol kembali tanpa latar | 4 |
| Tukar posisi waktu dan All homes | 4 |
| Loader pertama kali: desain H | 5 |
| Pindah halaman: desain J | 6 |
| Nama Greenvile dan logo baru | 2 |

## Yang diperlukan dari pengguna
- Kepastian ejaan nama (Greenvile atau Greenville) sebelum situs tayang.
- Nomor WhatsApp dan alamat situs di `src/data/kontak.js`. Tidak menghalangi pengerjaan.
