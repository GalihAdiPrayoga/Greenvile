# Rencana kerja: siteplan + tipe Danau sampai room tour

Dari rancangan `../specs/2026-12-26-perumahan-3d-design.md`, tahap 1. Tiga tipe lain hanya bentuk luarnya; tur mereka tahap 2.

| # | Hasil | File | Dianggap selesai bila |
|---|---|---|---|
| 1 | Data tipe, unit, ruang, titik tur | `src/data/*.js` | `npm run cek` lolos |
| 2 | Bahan dan alat geometri, rumah Danau | `model/bahan.mjs`, `alat.mjs`, `danau.mjs` | 6 uji render kecil terlihat benar |
| 3 | 6 panorama | `model/render.mjs`, `public/tur/danau/*.webp` | tiap gambar dilihat satu per satu |
| 4 | GLB rumah dan kawasan dengan cahaya tersimpan | `model/glb.mjs`, `public/model/*.glb` | total di bawah 3 MB |
| 5 | Siteplan, kartu unit, rumah 360° | `src/scripts/siteplan.js` | klik rumah, saring, putar, buka lantai |
| 6 | Room tour, panah, peta | `src/scripts/tur.js` | semua titik bisa dijalani bolak-balik |
| 7 | Uji 1440 dan 375 px | – | tanpa galat, mouse, sentuh, dan keyboard |

Koordinat rumah: x lebar, z ke danau (+) dan jalan (−), lantai bawah y 0–2,9, lantai atas y 3,2–5,9.

## Tahap 2 (26 Desember 2026)
- [x] Satu section, daftar unit di panel kanan dengan tab tipe
- [x] Kabut, sorot terangkat, rumah lain buram, warna lembut, mutu otomatis
- [x] Interior `teras.mjs`, `sudut.mjs`, `tingkat.mjs`, perabot bersama di `perabot.mjs`, GLB dan denah
- [ ] 13 panorama 6144 px, dilihat satu per satu
- [ ] Uji di ponsel asli, ukur FPS di GPU asli

## Tahap 3 (26 Desember 2026)

- [x] Foto dan tombol booking di kartu
- [x] Mobil baru dan lalu lintas
- [x] Tombol siang/malam, navbar transparan, bahasa Inggris, font Mona Sans
- [x] Model rumah rinci di halaman 360
- [x] Jalur hemat untuk perangkat lemah
- [x] Prompt foto dan gambar acuan
- [x] Panorama HD Sudut (keluarga, makan, utama) dan Tingkat (semua)
- [x] Foto dalam Sudut dan Tingkat
