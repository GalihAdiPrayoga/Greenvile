// Satu-satunya sumber data tipe rumah. Meter. x = lebar, z+ = belakang, z- = jalan. yaw 0 = menghadap belakang (z+).
// titik tur: ke = titik tetangga, panah = letak panah di lantai bila tidak lurus ke tujuan
export const TIPE = {
  teras: { nama: 'Teras', lb: 45, lt: 96, kavling: [8, 12], lantai: 1, kt: 2, km: 1, harga: 640, info: 'Satu lantai dengan atap pelana dan taman belakang.',
    pusat: [0, 0],
    ruang: [['Ruang keluarga', 0, .7, 3.8, -2.75, .75], ['Dapur dan makan', 0, .7, 3.8, .75, 3.95], ['Kamar utama', 0, -2.4, .55, -2.75, .1], ['KM', 0, -2.4, .55, .25, 1.5], ['Kamar anak', 0, -2.4, .55, 1.65, 3.95], ['Dek', 0, -.2, 3.4, 4.1, 5.4]],
    titik: [
      { id: 'taman', nama: 'Taman belakang', lantai: 0, pos: [1.6, 1.5, 5.2], yaw: 3.2, ke: ['dapur'], info: [[[-2.4, 1.2, 5.4], 'Taman belakang selebar 8 m'], [[2, 2.5, 4.1], 'Pintu geser selebar 2,1 m']] },
      { id: 'keluarga', nama: 'Ruang keluarga', lantai: 0, pos: [2, 1.5, .25], yaw: 2.9, ke: ['dapur', 'kamar'], panah: { kamar: [1, -.4] }, info: [[[3.75, 1.75, -1.3], 'Sofa dua dudukan muat di sisi jendela'], [[.75, 2.3, -1.8], 'Dinding kisi kayu']] },
      { id: 'dapur', nama: 'Dapur dan makan', lantai: 0, pos: [2.3, 1.5, 3.25], yaw: -2.75, ke: ['taman', 'keluarga'], info: [[[3.4, 1, 2.2], 'Meja dapur batu sepanjang 2,1 m'], [[1.6, .85, 1.75], 'Meja makan untuk empat orang']] },
      { id: 'kamar', nama: 'Kamar utama', lantai: 0, pos: [-.05, 1.5, -1.15], yaw: -1.9, ke: ['keluarga'], panah: { keluarga: [.35, -.45] }, info: [[[-.95, 1.6, -.45], 'Lemari dua pintu'], [[-1.05, 2, -2.75], 'Jendela ke taman depan']] },
    ] },
  sudut: { nama: 'Sudut', lb: 60, lt: 135, kavling: [9, 15], lantai: 1, kt: 2, km: 2, harga: 890, info: 'Bentuk L di ujung deret, dengan taman samping.',
    pusat: [0, 0],
    ruang: [['Ruang keluarga', 0, -1.75, 1.45, -1.2, 2.35], ['Dapur dan makan', 0, -4.25, -1.75, -1.2, 2.35], ['Foyer', 0, .35, 1.45, -4.35, -1.2], ['KM', 0, -1.15, .2, -4.35, -1.35], ['Kamar anak', 0, -4.25, -1.3, -4.35, -1.35], ['Kamar utama', 0, -4.25, -.55, 2.5, 5.3], ['KM', 0, -4.25, -.55, 5.45, 6.85], ['Dek', 0, -.4, 3, 2.5, 6.4]],
    titik: [
      { id: 'taman', nama: 'Taman samping', lantai: 0, pos: [1.7, 1.5, 3.6], yaw: -2.6, ke: ['keluarga'], panah: { keluarga: [.8, 2] }, info: [[[3.4, 1.9, 2.1], 'Taman samping, hanya ada di tipe Sudut'], [[1.9, .75, 5.1], 'Dek dengan pergola kayu']] },
      { id: 'keluarga', nama: 'Ruang keluarga', lantai: 0, pos: [.35, 1.5, -.25], yaw: .45, ke: ['taman', 'makan', 'utama'], panah: { utama: [-1, 1.75], taman: [.6, 1.7] }, info: [[[1.5, 2.2, .5], 'Kaca di dua sisi menghadap taman'], [[-.6, 1.75, -1.15], 'Dinding untuk lukisan atau TV']] },
      { id: 'makan', nama: 'Dapur dan makan', lantai: 0, pos: [-2, 1.5, -.35], yaw: -.75, ke: ['keluarga', 'utama'], panah: { utama: [-1.2, 1.6] }, info: [[[-3.7, 1, 1], 'Meja dapur batu sepanjang 2,8 m'], [[-2.55, .85, 1.05], 'Meja makan untuk empat orang']] },
      { id: 'utama', nama: 'Kamar utama', lantai: 0, pos: [-1.35, 1.5, 3.55], yaw: -1.25, ke: ['keluarga', 'makan'], panah: { keluarga: [-.95, 2.6], makan: [-1.4, 2.6] }, info: [[[-.5, 2, 4.2], 'Pintu geser ke dek'], [[-2.2, 1.45, 5.25], 'Meja rias, kamar mandi di baliknya']] },
    ] },
  tingkat: { nama: 'Tingkat', lb: 90, lt: 120, kavling: [8, 15], lantai: 2, kt: 3, km: 2, harga: 1250, info: 'Dua lantai, kisi kayu, dan balkon depan.',
    pusat: [0, 0],
    ruang: [['Ruang keluarga', 0, -3.45, 2.3, .1, 3.45], ['Dapur dan makan', 0, -3.45, 1.2, -2.85, .1], ['Foyer', 0, 1.2, 3.45, -2.85, -1.4], ['Tangga', 0, 2.42, 3.45, -1.4, 3.45], ['Dek', 0, -3.4, 2.4, 3.6, 5.6],
      ['Kamar utama', 1, -3.65, 1, -3.85, -.7], ['KM', 1, 1.15, 3.65, -3.85, -.7], ['Ruang atas', 1, -1.78, 2.45, -.55, .85], ['KM', 1, -3.65, -1.9, -.55, .85], ['Kamar anak', 1, -3.65, -.75, 1, 3.45], ['Kamar anak', 1, -.6, 1.4, 1, 3.45], ['Tangga', 1, 2.45, 3.65, -.55, 3.45], ['Balkon', 1, -3.7, 1.1, -5.2, -4]],
    titik: [
      { id: 'taman', nama: 'Taman belakang', lantai: 0, pos: [-.6, 1.5, 5.1], yaw: 3.2, ke: ['keluarga'], info: [[[-2.2, .75, 4.75], 'Dek kayu sepanjang 5,8 m'], [[2.2, 2.2, 6.4], 'Pohon peneduh di sudut taman']] },
      { id: 'keluarga', nama: 'Ruang keluarga', lantai: 0, pos: [-.2, 1.5, .85], yaw: -.45, ke: ['taman', 'dapur'], panah: { taman: [-.6, 3] }, info: [[[2.25, 2.4, 1.85], 'Dinding kisi kayu, tangga di baliknya'], [[-.6, 2.4, 3.4], 'Pintu geser selebar 4,4 m']] },
      { id: 'dapur', nama: 'Dapur dan makan', lantai: 0, pos: [.55, 1.5, -1.25], yaw: -2.1, ke: ['keluarga', 'atas'], panah: { atas: [2.3, -1.3] }, info: [[[-1.2, 1, -2.4], 'Meja dapur batu sepanjang 3,5 m'], [[2.95, 1.2, -.6], 'Tangga kayu ke lantai atas']] },
      { id: 'atas', nama: 'Ruang atas', lantai: 1, pos: [1.2, 4.65, .2], yaw: .9, ke: ['dapur', 'utama'], panah: { dapur: [2.05, 1.5], utama: [.25, -.3] }, info: [[[1.6, 4.4, -.4], 'Rak buku'], [[3.15, 4.9, 3.4], 'Jendela tinggi menerangi tangga']] },
      { id: 'utama', nama: 'Kamar utama', lantai: 1, pos: [-.35, 4.65, -1.75], yaw: -2.35, ke: ['atas'], panah: { atas: [.2, -1.05] }, info: [[[-1.35, 5, -3.85], 'Pintu geser ke balkon depan'], [[-1.9, 4.9, -1.3], 'Lemari selebar 2,6 m']] },
    ] },
  danau: {
    nama: 'Danau', lb: 150, lt: 200, kavling: [10, 20], lantai: 2, kt: 4, km: 3, harga: 2400, info: 'Dua lantai di tepi danau, dengan kolam renang.',
    // [nama, lantai, x0, x1, z0, z1]
    pusat: [1.45, -.6],
    ruang: [
      ['Ruang keluarga', 0, -3.1, 3.1, -1.9, 3.2], ['Dapur dan makan', 0, -3.1, 3.1, -5.6, -1.9], ['Foyer', 0, 3.25, 6, -5.6, -2.5],
      ['KM', 0, 3.25, 4.9, -2.4, -1.2], ['Kamar tamu', 0, 3.25, 6, -1.1, 3.2], ['Dek', 0, -3.25, 6.15, 3.35, 6.1], ['Kolam', 0, -1.2, 4.6, 6.4, 8.6],
      ['Kamar utama', 1, -3.1, .6, -2.6, 1], ['KM', 1, -3.1, -1.3, -5.6, -2.75], ['Kamar anak', 1, -1.15, 1.75, -5.6, -2.75], ['Kamar anak', 1, 1.9, 4.85, -5.6, -2.75],
      ['Ruang atas', 1, .75, 4.95, -1.2, 1], ['KM', 1, 3.25, 4.95, -2.6, -1.3], ['Tangga', 1, 4.95, 6, -5.6, 1], ['Balkon', 1, -3.25, 6.15, 1.15, 3.35],
    ],
    titik: [
      { id: 'teras', nama: 'Teras kolam', lantai: 0, pos: [.6, 1.5, 5], yaw: 3.3, ke: ['keluarga'], info: [[[2.2, -.05, 7.4], 'Kolam renang 5,4 × 1,9 m, langsung menghadap danau'], [[-2.6, 0, 4.4], 'Dek kayu selebar rumah']] },
      { id: 'keluarga', nama: 'Ruang keluarga', lantai: 0, pos: [0, 1.5, -.75], yaw: .35, ke: ['teras', 'makan', 'foyer'], panah: { teras: [-.7, 1.3] }, info: [[[-3.05, 2.3, 1.0], 'Dinding kisi kayu setinggi plafon'], [[1.2, 2.2, 3.2], 'Pintu geser selebar 4,6 m ke dek'], [[2.55, .55, 1.2], 'Ruang untuk sofa tiga dudukan']] },
      { id: 'makan', nama: 'Dapur dan makan', lantai: 0, pos: [1.5, 1.5, -2.35], yaw: -2.5, ke: ['keluarga', 'foyer'], info: [[[-1.8, 1.05, -5.3], 'Meja dapur batu sepanjang 4,6 m'], [[-.35, .8, -3.1], 'Meja makan untuk empat orang'], [[2.75, 1.45, -5], 'Oven tanam dan lemari tinggi']] },
      { id: 'foyer', nama: 'Foyer dan tangga', lantai: 0, pos: [4.05, 1.5, -3.75], yaw: 1.1, ke: ['makan', 'keluarga', 'atas'], panah: { atas: [5.35, -4.75], keluarga: [2.7, -2.75], makan: [2.6, -3.9] }, info: [[[5.5, 1.5, -2.4], 'Tangga kayu tanpa penutup, 18 anak tangga'], [[5.5, 5.6, -2.8], 'Skylight di atas tangga']] },
      { id: 'atas', nama: 'Ruang atas', lantai: 1, pos: [2.35, 4.7, -.45], yaw: .3, ke: ['foyer', 'utama'], panah: { foyer: [4.9, -.2], utama: [.85, -1.0] }, info: [[[1.05, 4, .3], 'Sudut kerja dekat jendela'], [[2.4, 4.9, 1.1], 'Balkon menghadap danau']] },
      { id: 'utama', nama: 'Kamar utama', lantai: 1, pos: [-.25, 4.7, -.7], yaw: -1.1, ke: ['atas'], panah: { atas: [1.2, -1.05] }, info: [[[-.35, 4.9, -2.05], 'Lemari pakaian setinggi plafon'], [[-1.3, 4.9, 1.1], 'Pintu geser ke balkon']] },
    ],
  },
};
export const rupiah = jt => `Rp ${(jt >= 1000 ? jt / 1000 : jt).toLocaleString('en-GB', { maximumFractionDigits: 2 })} ${jt >= 1000 ? 'billion' : 'million'}`;
