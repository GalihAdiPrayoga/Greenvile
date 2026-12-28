# Prompt foto rumah Greenvile

Delapan foto: satu tampak luar dan satu ruang dalam untuk tiap tipe. Promptnya berbahasa Inggris karena alat gambar paling konsisten dengan bahasa itu.

## Cara pakai

1. Buka alat gambar yang menerima gambar acuan, misalnya Gemini, ChatGPT, Midjourney, atau Flux Kontext.
2. Unggah gambar dari folder `acuan/`, tempel kalimat pembuka, lalu prompt tipenya. Acuan menjaga bentuk rumah tetap sama dengan model 3D di web.
3. Pilih rasio 16:9 dan resolusi terbesar, minimal 1920 × 1080.
4. Simpan sebagai WebP dengan nama di bawah, lalu timpa file lama di `public/foto/`. Kode tidak perlu diubah.

| Tipe | Tampak luar | Ruang dalam |
|---|---|---|
| Teras 45/96 | `teras.webp` | `teras-dalam.webp` |
| Sudut 60/135 | `sudut.webp` | `sudut-dalam.webp` |
| Tingkat 90/120 | `tingkat.webp` | `tingkat-dalam.webp` |
| Danau 150/200 | `danau.webp` | `danau-dalam.webp` |

Kalau rumahnya belum dibangun, sebutkan ke calon pembeli bahwa gambarnya ilustrasi.

## Tampak luar

**Kalimat pembuka, tempel sebelum tiap prompt:**

> Turn the attached 3D render into a real architectural photograph. Keep the building exactly as it is: same proportions, roof shape, window and door positions, materials, camera position and framing. Do not add floors, windows, balconies or extra buildings. Replace only the surfaces with real ones, with small natural imperfections.

**Teras** (acuan `teras.jpg`)

> Small single-storey Indonesian home in a new housing estate, 45 square metres. Smooth off-white painted plaster walls, gable roof with terracotta clay tiles and a slim timber fascia, light oak front door with a black pull handle, black aluminium window frames. Flat timber carport on two slim black steel posts, a white compact car parked under it. Concrete driveway, stone path, trimmed lawn, one young shade tree and a low hedge. Clean asphalt street in front. Late morning tropical sun, soft shadows, light scattered clouds. Full-frame camera, 28 mm lens, eye level, f/8, straight verticals, natural colour, real estate editorial photography.

**Sudut** (acuan `sudut.jpg`)

> L-shaped single-storey corner home in an Indonesian housing estate, 60 square metres. Off-white plaster walls, gable roof with terracotta clay tiles, light oak front door, wide black aluminium window. Graphite SUV on an open paved driveway. Side garden on the right with a dense low hedge, a shade tree, and a timber deck partly visible behind the planting. Neighbouring homes in the same style on both sides. Late morning tropical sun, crisp leaf shadows on the wall, light scattered clouds. Full-frame camera, 28 mm lens, eye level, f/8, straight verticals, natural colour, real estate editorial photography.

**Tingkat** (acuan `tingkat.jpg`)

> Two-storey modern tropical townhouse in an Indonesian housing estate, 90 square metres. Flat roof with a thin overhang, off-white plaster upper floor, pale split-stone cladding on the ground floor, vertical teak slat screen beside a front balcony with a slim black railing and a timber handrail, tall sliding glass doors with a bedroom visible behind them, light oak front door. Dark red sedan on the driveway, stone path, young tree and hedge. Late morning tropical sun, sharp shadow under the overhang, light scattered clouds. Full-frame camera, 24 mm lens, eye level, f/8, straight verticals, natural colour, real estate editorial photography.

**Danau** (acuan `danau.jpg`)

> Rear view of a two-storey modern tropical lakeside home in Indonesia, 150 square metres. Off-white plaster walls, flat roof, full-width balcony with a slim black railing and a timber handrail, wide black-framed sliding doors opening to the living room. Teak deck with two white sun loungers, a narrow pool with clear turquoise water and small ripples, dense clipped hedge and one shade tree. Warm furniture visible inside. Late morning tropical sun, real water reflections, light scattered clouds. Full-frame camera, 24 mm lens, slightly raised viewpoint, f/8, straight verticals, natural colour, real estate editorial photography.

## Ruang dalam

**Kalimat pembuka, tempel sebelum tiap prompt:**

> Turn the attached 3D render into a real interior photograph. Keep the room exactly as it is: same layout, furniture, window positions and camera. Replace only the surfaces with real materials: visible fabric weave, natural timber grain, soft creases in cushions and curtains.

**Teras** (acuan `teras-dalam.jpg`)

> Compact, bright living room of a 45 square metre tropical home. Cream sofa with rust and olive cushions, round timber coffee table, woven rug, sand-coloured stone tiles, off-white walls, linen curtains. Soft daylight, no people. 24 mm lens, f/5.6, eye level, straight verticals, natural colour, interior magazine photography.

**Sudut** (acuan `sudut-dalam.jpg`)

> Bright living room of an L-shaped tropical home, with sliding glass doors on the garden side. Cream sofa with rust and olive cushions, timber coffee table, woven rug, off-white walls, linen curtains, green garden and timber deck outside. Late morning daylight from the garden, no people. 24 mm lens, f/5.6, eye level, straight verticals, natural colour, interior magazine photography.

**Tingkat** (acuan `tingkat-dalam.jpg`)

> Open living room on the ground floor of a tropical townhouse, sliding doors to a small back garden, timber slat wall with the staircase behind it. Cream sofa with rust and olive cushions, timber coffee table, woven rug, off-white walls. Soft late morning daylight, no people. 24 mm lens, f/5.6, eye level, straight verticals, natural colour, interior magazine photography.

**Danau** (acuan `danau-dalam.jpg`)

> Spacious living room of a lakeside tropical home, wide black-framed sliding doors open to a teak deck, a pool and a calm lake with trees on the far bank. Cream three-seat sofa with olive and rust cushions, round teak coffee table with a stone side table, large woven rug, sand-coloured stone tiles, floor-length linen curtains, abstract framed art. Late morning sun across the floor, no people. 24 mm lens, f/5.6, eye level, straight verticals, natural colour, interior magazine photography.

## Yang dihindari

Untuk alat yang punya kolom prompt negatif:

> 3D render, CGI, illustration, plastic surfaces, oversaturated colours, HDR halos, fisheye distortion, tilted verticals, extra windows, extra floors, text, watermark, logo, people, distorted car

Kalau bentuk rumahnya berubah, turunkan kekuatan perubahannya (denoise atau creativity) ke sekitar 0,4, lalu ulangi.
