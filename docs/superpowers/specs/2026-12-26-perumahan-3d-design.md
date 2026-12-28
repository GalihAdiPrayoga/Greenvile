# Rancangan: web perumahan 3D dengan room tour 360°

Status: disetujui 26 Desember 2026, diperbarui di hari yang sama: satu section, panel kanan, kabut, dan mutu otomatis. Bertanda **(usul)** = pilihan saya yang ikut disetujui sebagai bagian rancangan.

## Tujuan
Calon pembeli memilih rumah dari siteplan 3D, memutarnya 360°, lalu berjalan di dalamnya seperti Google Street View. Acuan: linden.nephis.id. Pembedanya: Linden berhenti di denah, sedangkan web ini masuk sampai ke ruangan.

**Bukan tujuan:** pembayaran atau booking online, login, dashboard admin.
**Dianggap gagal bila:** rumah tampak polos seperti maket, tur membuat pusing atau bingung posisi, atau halaman berat di ponsel.

## Yang sudah diputuskan
- Suasana siang tropis yang terang.
- 4 tipe rumah, masing-masing dengan bentuk, denah, dan tur sendiri.
- Astro + Three.js, tanpa Blender.
- Panorama diuji lewat satu ruang keluarga percobaan sebelum web dibangun.

## Pendekatan panorama
| Cara | Kelebihan | Kekurangan |
|---|---|---|
| GLB langsung di browser | Bisa berjalan bebas | Cahaya datar, berat di ponsel |
| Foto 360° dari AI | Paling mirip foto | Ruangan berubah antar titik |
| **Render 360° dari model 3D (disarankan, sedang diuji)** | Cahaya realistis, ruangan konsisten, ringan | Hanya bisa berhenti di titik yang disediakan |

Panorama disimpan sebagai gambar biasa, jadi foto 360° asli bisa menggantikannya nanti.

## Isi kawasan (usul)
Nama kerja: **Selasar**. 40 unit, empat deret rumah dan satu deret di tepi danau.

| Tipe (bangunan/tanah) | Bentuk | Ruang | Kavling | Unit | Harga contoh mulai | Titik tur |
|---|---|---|---|---|---|---|
| Teras 45/96 | 1 lantai, atap pelana | 2 KT, 1 KM | 8 × 12 m | 14 | Rp 640 jt | 4 |
| Sudut 60/135 | 1 lantai, bentuk L, taman samping | 2 KT, 2 KM | 9 × 15 m | 8, di ujung deret | Rp 890 jt | 4 |
| Tingkat 90/120 | 2 lantai, kisi kayu, balkon | 3 KT, 2 KM | 8 × 15 m | 12 | Rp 1,25 M | 5 |
| Danau 150/200 | 2 lantai, atap datar, kolam renang | 4 KT, 3 KM | 10 × 20 m | 6, di tepi danau | Rp 2,4 M | 6 |

Harga, status unit, dan nama adalah contoh, dan halaman menyebutkannya sebagai data contoh.

## Alur pengunjung
1. **Siteplan.** Satu-satunya section, memenuhi layar. Seret mouse untuk memutar, roda untuk memperbesar. Rumah yang disorot terangkat. Tepi kawasan larut ke kabut. **Daftar unit** membuka panel di kanan dengan tab tipe dan saringan "hanya tersedia".
2. **Klik rumah.** Kamera mendekat, rumah lain tampak buram tetapi tetap terlihat. Kartu berisi blok, tipe, harga, luas, kamar, dan status, dengan tombol **Lihat 360°** dan **Masuk ke rumah**.
3. **Rumah 360°.** Rumah tampil sendiri dan bisa diputar. Rumah dua lantai bisa dibuka per lantai, rumah satu lantai bisa dibuka atapnya. Denah ada di samping.
4. **Room tour.** Panorama satu layar penuh:
   - panah di lantai untuk pindah titik, dengan gerak maju singkat lalu gambar berganti
   - peta denah kecil dengan posisi dan arah pandang, titiknya bisa diklik
   - titik info pada bahan atau perabot
   - daftar ruangan, tombol keluar, geser, cubit, dan tombol panah

Tiap unit dan titik tur punya alamat sendiri, jadi bisa dibagikan dan tombol kembali di browser berfungsi.

## Cara membangun
- `src/data/tipe.js` dan `unit.js`: satu-satunya sumber untuk harga, status, denah, titik tur, dan sambungannya. Siteplan, daftar, denah, dan peta kecil semuanya membaca dari sini.
- `model/`: skrip yang membuat tiap rumah dari data denah. Hasilnya GLB ringan untuk siteplan dan rumah 360°, serta model lengkap untuk render.
- `model/render.mjs`: perender dari percobaan, dijalankan di komputer ini. Panorama 4096 px untuk ponsel dan 6144 px untuk desktop, dimuat hanya saat tur dibuka.
- Rumah di siteplan digambar berulang dari 4 model supaya 40 unit tetap ringan.
- Resolusi mengikuti perangkat: empat tingkat mutu, naik atau turun menurut waktu gambar yang terukur. Tingkat terendah juga memakai panorama 4096 px.
- Tanpa WebGL, pengunjung tetap mendapat gambar siteplan dan daftar unit lengkap.
- Pengaturan gerak minimal di perangkat dihormati: perpindahan titik tanpa animasi maju.

## Tampilan (usul)
Terang dan alami: hijau taman, kayu, batu krem, satu warna aksen terakota. Siteplan memenuhi layar pertama, teks secukupnya. Bahasa Indonesia.

## Pemeriksaan
- Skrip memeriksa data: semua titik tur tersambung dua arah, tiap unit punya tipe yang ada, dan luas denah sesuai luas tipe.
- Uji klik sampai masuk tur di 1440 px dan 375 px, dengan mouse, sentuh, dan keyboard.
- Setiap panorama dilihat satu per satu sebelum dipakai.

## Urutan kerja
1. Siteplan dan satu tipe rumah (Danau) lengkap sampai room tour, untuk dinilai.
2. Tiga tipe lain beserta panoramanya.
3. Uji di ponsel asli, push ke GitHub.

## Yang masih perlu dari Anda
- Nama perumahan, atau setuju memakai "Selasar".
- Nomor WhatsApp untuk tombol tanya. Sebelum ada, tombolnya tidak ditampilkan.

## Perubahan 26 Desember 2026 (menggantikan bagian di atas bila berbeda)

- Bahasa situs hanya Inggris; tanpa tombol bahasa.
- Siang/malam lewat satu tombol matahari/bulan di navbar (09.45 dan 20.00). Roda jam dibatalkan. Navbar tanpa latar.
- Kartu unit menampilkan foto luar dan dalam. Unit tersedia punya tombol booking yang langsung membuka WhatsApp; tanpa formulir. Nomor diisi di `src/data/kontak.js`.
- Foto kartu sementara memakai render. Prompt penggantinya di `prompt-foto-rumah.md`, gambar acuannya di `acuan/`.
- Empat mobil berjalan, sebagian kecil rumah punya mobil parkir.
- Halaman 360 memakai model rumah rinci; perangkat lemah memakai model ringan.
- Perangkat lemah: siteplan disimpan sebagai gambar saat kamera diam dan hanya mobil yang digambar ulang.
- Panorama 6144 px, dengan versi 4096 px. Tur ruangan selalu siang.

## Perubahan 28 Desember 2026 (menggantikan bagian di atas bila berbeda)

Bertanda **(usul)** = pilihan saya, ikut disetujui bersama rencananya.

**Merek**
- Nama situs menjadi **Greenvile** (ejaan sesuai permintaan), disimpan di satu tempat. Logo: ikon rumah dan daun, satu warna, mengikuti warna navbar siang dan malam.

**Tampilan**
- Foto kartu memakai 8 foto baru. Logo merek mobil dihilangkan dan foto diberi keterangan "Illustration" (usul).
- Navbar: tombol matahari/bulan di kiri, All homes di ujung kanan. Semua tombol kembali tanpa latar.
- Pertama dibuka: **jendela huruf** (menggantikan garis kontur atas permintaan pengguna). Gambar siteplan mengisi tulisan Greenvile mengikuti unduhan sebenarnya, lalu huruf l membesar sampai siteplan 3D terlihat.
- Pindah halaman: **kisi kayu**. Bilah menutup, menunggu halaman siap, lalu membuka. Berlaku untuk siteplan ke 360°, masuk tur, dan kembalinya. Pindah antarruangan tetap memakai gerak maju.
- Tidak ada waktu tunggu buatan. Dengan pengaturan gerak minimal, keduanya menjadi pudar singkat.

**Kawasan**
- Clubhouse di sisi kiri diganti lapangan mini soccer 16 × 26 m: garis, gawang, jaring, lampu sorot malam.
- Dermaga diganti jembatan rangka segitiga (Warren) menuju pulau kecil dengan gazebo (usul).

**Mode jalan**
- Karakter dilihat dari belakang, berjalan di seluruh kawasan termasuk jembatan dan lapangan, tidak menembus rumah, pagar, air, atau mobil.
- Komputer: WASD atau panah, Shift untuk lari, seret untuk menoleh. Ponsel: joystick dan seret.
- Di depan rumah muncul "Step inside" yang membuka room tour. Keluar dari tur kembali ke tempat semula.
- Peta kecil untuk melihat posisi dan pindah cepat (usul).
- Syarat: minimal 30 gambar per detik di Intel HD 4600.

**Meletakkan objek**
- Orang, pohon, bangku, sepeda, mobil. Letakkan, geser, putar, hapus. Paling banyak 30.
- Tersimpan di browser pengunjung dan bisa dibagikan lewat tautan. Tidak terlihat oleh pengunjung lain tanpa tautan itu.

**Tidak termasuk:** warga berjalan otomatis, suara, perbandingan rumah, simulasi KPR, server, Astro 7, render ulang panorama. Jembatan dan pulau tidak muncul di panorama rumah Danau.

### Perubahan lanjutan 28 Desember 2026 (atas permintaan pengguna, menggantikan bagian di atas bila berbeda)
- Loader pertama: jendela huruf (H). Transisi halaman: kisi kayu dengan tekstur serat, bilah berputar seperti kisi sungguhan.
- Jembatan kecil dan pulau dihapus. Rangka segitiga dipasang di jalan raya yang melintasi danau, dengan trotoar yang bisa dilalui.
- Mode jalan memakai sudut pandang orang pertama, tanpa karakter yang terlihat. Kendali seperti Street View: geser untuk menoleh, klik jalan untuk berjalan ke sana, WASD tetap bisa, E masuk rumah. Tombol Walk around dan panah di peta kecil bisa diseret ke titik mana pun; di atas rumah berarti mulai dari depan pintunya.
- Dunia dari dekat (`src/scripts/dekat.js`): kawasan dipecah per petak 22 m dan hanya yang terlihat yang digambar; daun, rumput, bayangan tajam, langit, dan model rumah rinci dimuat di sekitar pengunjung, dicicil 3 ms tiap gambar.
- Fitur meletakkan benda dihapus atas permintaan pengguna.
- Loader pertama selalu terisi penuh sebelum terbuka, paling cepat 1,7 detik, walau unduhan lebih cepat.
- Jembatan rangka 64 m sampai daratan seberang, dan sudut awal memperlihatkan seluruh bentangnya.
