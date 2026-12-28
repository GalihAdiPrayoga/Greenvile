// Dunia: cahaya menurut jam, permukaan rinci, mobil, dan lampu. Dipakai panggung.js.
import * as T from 'three'; import { LAMPU, JALUR, PARKIR } from '../data/jalan.js'; import { UNIT } from '../data/unit.js'; import { LAPANGAN as L, JEMBATAN as J } from '../data/kawasan.js';
const { smoothstep: halus } = T.MathUtils;
// jam, warna kabut dan langit, kuat cahaya langit (r g b), gelap 0..1
const HARI = [[0, '#1c2638', [.24, .31, .5], 1], [4.6, '#222d42', [.26, .32, .5], 1], [5.6, '#7d7885', [.6, .58, .7], .75], [6.4, '#e0bb9e', [1.05, .88, .78], .15], [8, '#cfd4ca', [1.02, 1, .97], 0], [9.5, '#c8d2cb', [1, 1, 1], 0], [15, '#cbd3c9', [1, .99, .96], 0], [16.6, '#dfcfb0', [1.05, .94, .8], 0], [17.5, '#dfb08d', [1.12, .88, .76], .2], [18.3, '#7c6475', [.64, .55, .7], .75], [19.4, '#262f45', [.27, .33, .52], 1], [24, '#1c2638', [.24, .31, .5], 1]];
export const LANGIT = new T.Color('#c8d2cb'), U = { angin: { value: 0 }, kabut: { value: 1 }, wKabut: { value: new T.Color() }, langit: { value: LANGIT }, tint: { value: new T.Vector3(1, 1, 1) }, malam: { value: 0 }, latarD: { value: null }, pakaiLatar: { value: 0 }, surya: { value: new T.Vector3() }, wSurya: { value: new T.Color() } };
const tinggi = new T.Color('#ffe9cd'), rendah = new T.Color('#ff8f4d'), bulan = new T.Color('#9db8e8'), arah = new T.Vector3();
// matahari terbit di atas danau (x+). Setelah terbenam arah yang sama dipakai bulan.
export function aturWaktu(jam, lampu) { const i = Math.max(1, HARI.findIndex(h => h[0] > jam)), a = HARI[i - 1], b = HARI[i], k = (jam - a[0]) / (b[0] - a[0]); LANGIT.set(a[1]).lerp(new T.Color(b[1]), k); U.wKabut.value.copy(LANGIT).convertLinearToSRGB(); U.tint.value.fromArray(a[2]).lerp(new T.Vector3(...b[2]), k); U.malam.value = a[3] + (b[3] - a[3]) * k;
  const s = (jam - 6) / 12 * Math.PI, siang = Math.sin(s) > 0, h = siang ? s : s + Math.PI, t = Math.sin(h); arah.set(Math.cos(h) * 1.18, t * 1.15 + .06, .5).normalize(); U.wSurya.value.copy(siang ? rendah : bulan).lerp(siang ? tinggi : bulan, halus(t, .05, .55)).multiplyScalar(siang ? halus(t, 0, .16) * .8 + halus(t, .1, .6) * .2 : .1 * halus(t, 0, .3));
  for (const l of lampu) { const q = l.userData.pusat; l.userData.putar ? l.position.set(-arah.z, arah.y, arah.x) : l.position.copy(arah); l.position.multiplyScalar(160).add(q); l.color.copy(U.wSurya.value); } U.surya.value.copy(arah); return { kabut: `#${LANGIT.getHexString()}`, gelap: LANGIT.r * .3 + LANGIT.g * .59 + LANGIT.b * .11 < .2 }; }

const KB = 'uniform float kabut; uniform vec3 wKabut; varying vec3 vDunia; float kb(){ return kabut * smoothstep(.68, 1.16, length((vDunia.xz - vec2(-14., 5.)) / vec2(122., 98.))); }';
// di atas pemandangan tersimpan: buang bagian mobil yang tertutup rumah atau pohon
const TUTUP_D = 'uniform highp sampler2D latarD; uniform float pakaiLatar;', TUTUP = 'if (pakaiLatar > .5 && gl_FragCoord.z > texelFetch(latarD, ivec2(gl_FragCoord.xy), 0).r + 2e-7) discard;';
const RINCI = `
flat varying float vId; flat varying vec2 vRumah; varying vec4 vInd; uniform vec3 tint, surya, wSurya, langit; uniform float malam; ${KB}
float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + 1.), f.x), f.y); }
float nat(float f, float l, float t, float px){ float d = min(f, 1. - f) * l; return smoothstep(t - px, t + px, d); }   // garis nat selebar t meter
float jns, dlm; vec3 pn;
// mengembalikan pengali warna dan mengisi pn, kemiringan kecil permukaan
float corak(vec3 q, vec3 n){ vec3 a = abs(n); vec2 uv = a.y > .6 ? q.xz : a.x > a.z ? vec2(q.z, q.y) : q.xy; float px = length(fwidth(q)) * .7, k = 1., m = 1. - smoothstep(.004, .03, px), M = 1. - smoothstep(.03, .2, px); pn = vec3(0.);
  int j = int(jns + .5);
  if (j >= 1 && j <= 3) { vec2 w = j == 1 ? vec2(q.x, a.y > .6 ? q.z : q.y) : j == 2 ? vec2(q.y, a.x > .6 ? q.z : q.x) : vec2(q.z, a.y > .6 ? q.x : q.y); float s = n2(w * vec2(1.4, 16.)); k = 1. + ((n2(w * vec2(6., 230.)) - .5) * .34 + (.5 + .5 * sin(w.y * 90. + s * 14.) - .5) * .2) * m + (s - .5) * .22 * M; }
  else if (j == 5 || j == 6 || j == 7) { float p = j == 5 ? .14 : j == 6 ? .12 : .16; vec2 w = j == 6 ? q.zx : q.xz; float i = floor(w.y / p), o = h1(vec2(i, 3.)) * 2., g = (w.x + o) / 2.; float s = n2(w * vec2(1.6, 14.) + i * 7.); k = (.86 + .28 * h1(vec2(i, floor(g)))) * (1. + ((n2(w * vec2(6., 220.)) - .5) * .3 + (.5 * sin(w.y * 80. + s * 15.)) * .16) * m + (s - .5) * .2 * M); float l = nat(fract(w.y / p), p, .003, px) * nat(fract(g), 2., .003, px); k *= mix(1., mix(.35, 1., l), M); }
  else if (j == 4 || j == 11 || j == 19) { vec2 s = j == 4 ? vec2(1.2, .6) : j == 11 ? vec2(1.) : vec2(.3), w = (j == 19 ? uv : q.xz) / s; if (j == 19 || a.y > .6) { vec2 i = floor(w), f = fract(w); k = .955 + .09 * h1(i) + (n2(uv * 5. + h1(i) * 30.) - .5) * .1; k *= mix(1., mix(.62, 1., nat(f.x, s.x, .003, px) * nat(f.y, s.y, .003, px)), M); } if (j == 11) k *= 1. + (n2(uv * 160.) - .5) * .2 * m; }
  else if (j == 8) { float r = h1(floor(q.zy * vec2(4.6, 5.))); k = .8 + .38 * r; if (a.y > .3) { float f = fract(q.z * 4.6); k *= mix(1., mix(.45, 1., smoothstep(0., .16, f)) * (.82 + .3 * sin(f * 3.14)), M); pn.z = cos(f * 3.14) * .55 * M; } k *= 1. + (n2(q.xz * 40.) - .5) * .2 * m; }
  else if (j == 9) { float c = n2(mat2(.8, .6, -.6, .8) * q.xz * 34.), d = n2(mat2(.54, .84, -.84, .54) * q.xz * 137.); k = 1. + (c - .5) * .5 * M + (d - .5) * .75 * m + (n2(q.xz * 1.1) - .5) * .22; pn = vec3(n2(q.xz * 60. + 9.) - .5, 0., n2(q.xz * 60.) - .5) * .9 * M; }
  else if (j == 10) { float r = floor(q.y / .11), u = uv.x / .34 + h1(vec2(r, 1.)); float b = h1(vec2(floor(u), r)); k = (.76 + .46 * b) * (1. + (n2(uv * 45.) - .5) * .34 * m); float l = nat(fract(u), .34, .005, px) * nat(fract(q.y / .11), .11, .005, px); k *= mix(1., mix(.5, 1., l), M); pn.y = (b - .5) * .5 * M; }
  else if (j == 12) { vec2 w = uv * 260.; k = 1. + (sin(w.x) * sin(w.y) * .16 + (n2(uv * 190.) - .5) * .3) * m + (n2(uv * 7.) - .5) * .1; }
  else if (j == 18) { k = 1. + (n2(uv * 55.) - .5) * .05 * M; pn = (vec3(n2(uv * 38.), n2(uv * 38. + 7.), n2(uv * 38. + 19.)) - .5) * .09 * M; }
  else if (j == 24) { k = 1. + (n2(mat2(.54, .84, -.84, .54) * uv * 130.) - .5) * .5 * m + (n2(mat2(.8, .6, -.6, .8) * uv * 41.) - .5) * .16 * M + (n2(uv * .9) - .5) * .16; }
  else if (j == 26) k = (.25 + .7 * n2(q.xy * 9. + q.z * 7.)) * mix(1., .55 + .9 * n2(q.yz * 31. + q.x * 23.), M);
  else if (j == 17) k = .82 + .36 * h1(floor(q.xz * 9.));
  return k; }
float kilap(){ int j = int(jns + .5); return j == 13 || j == 22 || j == 23 || j == 20 || j == 21 ? 1. : j == 16 ? 1.3 : j == 4 || j == 7 || j == 19 ? .55 : j >= 1 && j <= 3 ? .3 : 0.; }
`;
// cahaya langit sudah tersimpan di tiap titik (_ind.rgb, dikali warna jam); _ind.a = jenis permukaan + 128 bila di dalam ruangan
export function bahan(def = {}, sisi = T.FrontSide) { const m = new T.MeshLambertMaterial({ vertexColors: true, fog: false, side: sisi }); m.defines = def; m.onBeforeCompile = s => { Object.assign(s.uniforms, U);
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 _ind; uniform float angin; flat varying float vId; flat varying vec2 vRumah; varying vec4 vInd; varying vec3 vDunia;').replace('#include <color_vertex>', `vColor = color * color; vInd = vec4(_ind.rgb * _ind.rgb * 2., 0.); vId = floor(_ind.a * 255. + .5);
#ifdef KARTU
vId = 0.;
#endif
#ifdef USE_INSTANCING_COLOR
#ifdef MOBIL
if (vId == 22. || vId == 25.) vColor = instanceColor.xyz;
#else
vColor *= instanceColor.xyz;
#endif
#endif`).replace('#include <project_vertex>', `#ifdef KARTU
{ float g = _ind.a * 255.; transformed.xz += vec2(sin(angin * 1.7 + position.x * .7 + position.z), cos(angin * 1.3 + position.z * .8)) * g * .09 + sin(angin * 5. + position.x * 9. + position.y * 7.) * g * .025; }
#endif
` + '#include <project_vertex>\nvec4 dn = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\ndn = instanceMatrix * dn; vRumah = instanceMatrix[3].xz;\n#else\nvRumah = modelMatrix[3].xz;\n#endif\nvDunia = (modelMatrix * dn).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${RINCI}${def.MOBIL ? TUTUP_D : ''}`)
    .replace('#include <color_fragment>', (def.MOBIL ? TUTUP : '') + '\n#include <color_fragment>\njns = mod(vId, 128.); dlm = step(128., vId); pn = vec3(0.); vec3 nd = normalize(cross(dFdx(vDunia), dFdy(vDunia)));\n#ifdef RINCI\ndiffuseColor.rgb *= corak(vDunia, nd);\n#endif')
    .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(normal + (viewMatrix * vec4(pn, 0.)).xyz);')
    .replace('#include <aomap_fragment>', `reflectedLight.indirectDiffuse = vInd.rgb * tint * diffuseColor.rgb;
if (dlm > .5) reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(1.5, 1.02, .6) * malam * (.35 + 1.3 * min(1., vInd.g));
if (jns == 14.) reflectedLight.indirectDiffuse += vec3(1.7, 1.25, .75) * (.25 + 2.6 * malam);
if (jns == 20.) reflectedLight.indirectDiffuse += vec3(1.6, 1.5, 1.2) * 2.6 * malam LAMPU_MOBIL; if (jns == 21.) reflectedLight.indirectDiffuse += vec3(1.5, .05, .02) * malam LAMPU_MOBIL;
if (jns == 16.) reflectedLight.indirectDiffuse += vec3(.05, .5, .52) * malam;
if (jns == 23.) { float nyala = step(.3, h1(floor(vRumah) + floor(vDunia.y / 3.1) * 5.)); reflectedLight.indirectDiffuse += vec3(1.9, 1.2, .58) * malam * nyala; }

#ifndef HEMAT
{ float kl = kilap(); if (kl > 0.) { vec3 N = inverseTransformDirection(normal, viewMatrix), v = normalize(cameraPosition - vDunia), R = reflect(-v, N); float f = .04 + .96 * pow(1. - max(dot(v, N), 0.), 5.); vec3 lg = mix(langit * .45, langit * 1.9 + wSurya * .16, smoothstep(-.1, .5, R.y)); reflectedLight.indirectDiffuse += lg * f * kl * clamp(vInd.g * 1.4, 0., 1.); reflectedLight.indirectDiffuse += wSurya * 9. * pow(max(dot(R, SURYA), 0.), 260.) * kl * min(1., length(reflectedLight.directDiffuse) * 6.); } }
#endif`.replaceAll('LAMPU_MOBIL', def.MOBIL && !def.PARKIR ? '' : '* 0.').replace('SURYA', def.RUMAH ? 'vec3(-surya.z, surya.y, surya.x)' : 'surya'))
    .replace('#include <tonemapping_fragment>', 'gl_FragColor.rgb = mix(vec3(dot(gl_FragColor.rgb, vec3(.3, .55, .15))), gl_FragColor.rgb, .87);\n#include <tonemapping_fragment>').replace('#include <colorspace_fragment>', '#include <colorspace_fragment>\ngl_FragColor.rgb = mix(gl_FragColor.rgb, wKabut, kb());');
  }; m.customProgramCacheKey = () => 'greenvile' + JSON.stringify(m.defines); return m; }

const DUNIA = 'varying vec3 vDunia; void main(){ vDunia = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vDunia, 1.); }';
export const air = new T.ShaderMaterial({ uniforms: { t: { value: 0 }, ...U }, vertexShader: DUNIA, fragmentShader: `${KB} uniform float t, malam; uniform vec3 surya, wSurya, langit, tint;
  float h(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5); } float n(vec2 q){ vec2 i = floor(q), f = fract(q); f *= f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
  void main(){ vec3 p = vDunia, v = normalize(cameraPosition - p); vec2 q = p.xz * vec2(.55, .9) + t * vec2(.25, .1); float e = .06, a = n(q), k = clamp(60. / distance(cameraPosition, p), .15, 1.);
  vec3 nn = normalize(vec3((a - n(q + vec2(e, 0))) * 1.3 * k, 1., (a - n(q + vec2(0, e))) * 1.3 * k));
  float f = .04 + .96 * pow(1. - max(dot(v, nn), 0.), 5.); vec3 c = mix(vec3(.075, .19, .19) * tint, langit, f * .75 + .08); c += wSurya * pow(max(dot(reflect(-v, nn), surya), 0.), 200.) * .6; gl_FragColor = vec4(c, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb = mix(gl_FragColor.rgb, wKabut, kb()); }` });
// kaca jendela rumah rinci: bening dari depan, memantulkan langit dari samping
export const kaca = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: U, vertexShader: DUNIA, fragmentShader: `varying vec3 vDunia; uniform vec3 langit, wSurya, surya; uniform float malam;
  void main(){ vec3 n = normalize(cross(dFdx(vDunia), dFdy(vDunia))), v = normalize(cameraPosition - vDunia), R = reflect(-v, n); float f = .05 + .95 * pow(1. - abs(dot(v, n)), 4.); float g = smoothstep(.25, .3, fract((vDunia.x + vDunia.z) * .22 + vDunia.y * .3)) * smoothstep(.62, .57, fract((vDunia.x + vDunia.z) * .22 + vDunia.y * .3));
  gl_FragColor = vec4(langit * mix(.5, 1.9, smoothstep(-.1, .5, R.y)) + wSurya * .1, clamp(f * .85 + .05 + g * .06 * (1. - malam), 0., .9));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }` });

// genangan cahaya (tambah) dan bayangan mobil (gelap): bidang datar dengan tepi lembut
export const bidang = (gelap) => new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: gelap ? T.NormalBlending : T.AdditiveBlending, uniforms: U, vertexShader: 'varying vec3 vDunia; varying vec2 v; void main(){ v = uv * 2. - 1.; vDunia = (modelMatrix * instanceMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vDunia, 1.); }',
  fragmentShader: `${KB} ${TUTUP_D} uniform float malam; varying vec2 v; void main(){ ${TUTUP} float a = smoothstep(1., 0., length(v)); ${gelap ? 'gl_FragColor = vec4(vec3(.02, .025, .03), smoothstep(0., .75, a) * .5 * (1. - malam * .5) * (1. - kb()));' : 'gl_FragColor = vec4(vec3(1., .72, .38) * a * a * malam * .55 * (1. - kb()), 1.);'} }` });
export const datar = (w, l, y, z = 0) => new T.PlaneGeometry(w, l).rotateX(-Math.PI / 2).translate(0, y, z);
export function lampuJalan() { const m = new T.InstancedMesh(datar(13, 13, 0), bidang(false), LAMPU.length + 5); LAMPU.forEach(([x, z], i) => m.setMatrixAt(i, new T.Matrix4().makeTranslation(x + (x === -75.2 ? -.9 : 0), .06, z)));
  const cx = (L.x0 + L.x1) / 2, n = LAMPU.length; [[cx, L.z0 + 7.5, 1.7], [cx, L.z1 - 7.5, 1.7], ...[1, 3, 5].map(i => [J.x0 + i * (J.x1 - J.x0) / J.panel, (J.z0 + J.z1) / 2, 1.1])].forEach(([x, z, k], i) => m.setMatrixAt(n + i, new T.Matrix4().makeScale(k, 1, k).setPosition(x, .12, z))); m.frustumCulled = false; m.renderOrder = 2; return m; }

// mobil: tiga bentuk, tiap jalur diikuti terus-menerus; warna bodi per mobil
const CAT = ['#d9d8d3', '#54595c', '#b4b5b2', '#e2e0da', '#3f4a54', '#c4beb1', '#8b8f8f'];
export function lalulintas(model) { const jalur = JALUR.map(j => { const ps = j.buka ? j.titik : [...j.titik, j.titik[0]], s = [0]; for (let i = 1; i < ps.length; i++) s.push(s[i - 1] + Math.hypot(ps[i][0] - ps[i - 1][0], ps[i][1] - ps[i - 1][1])); return { ...j, ps, s, total: s.at(-1) }; });
  const mobil = jalur.flatMap((j, a) => Array.from({ length: j.n }, (_, i) => ({ j, s: (i + .37 * a + (i % 2) * .22) / j.n * j.total, k: (i + a) % 3, a: 0, x: 0, z: 0, v: 1 }))), g = new T.Group(), nama = Object.keys(model), bh = bahan({ MOBIL: 1 }), isi = nama.map((n, k) => mobil.filter(m => m.k === k));
  const badan = nama.map((n, k) => { const m = new T.InstancedMesh(model[n].geometry, bh, isi[k].length); m.userData.asal = model[n].matrixWorld.clone(); isi[k].forEach((q, i) => m.setColorAt(i, new T.Color(CAT[(i * 3 + k * 2) % CAT.length]))); g.add(m); return m; }), bayang = new T.InstancedMesh(datar(2.9, 5.7, .035), bidang(true), mobil.length), sorot = new T.InstancedMesh(datar(4.6, 9, .07, 6), bidang(false), mobil.length); sorot.renderOrder = 2; bayang.renderOrder = 1; g.add(bayang, sorot); g.children.forEach(m => { m.frustumCulled = false; m.instanceMatrix.setUsage(T.DynamicDrawUsage); });
  const M = new T.Matrix4(), P = new T.Matrix4(); const letak = (j, s) => { let i = 1; while (i < j.s.length - 1 && j.s[i] < s) i++; const f = (s - j.s[i - 1]) / (j.s[i] - j.s[i - 1]), p = j.ps[i - 1], q = j.ps[i]; return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]; };
  // mobil berhenti untuk orang di depannya, dan untuk mobil lain yang lebih dulu
  const maju = dt => { mobil.forEach((m, i) => { const { j } = m, fx = Math.sin(m.a), fz = Math.cos(m.a), depan = (x, z, l, w) => { const dx = x - m.x, dz = z - m.z, f = dx * fx + dz * fz; return f > 0 && f < l && Math.abs(dx * fz - dz * fx) < w; }, tahan = isi_.orang && depan(...isi_.orang, 7.5, 1.7) || mobil.some((n, k) => n !== m && (n.j === j || k < i) && depan(n.x, n.z, 8, 1.2)); m.v += ((tahan ? 0 : 1) - m.v) * Math.min(1, dt * (tahan ? 6 : 1.2)); m.s = (m.s + j.laju * m.v * dt) % j.total; const w = s => j.buka ? Math.min(j.total, Math.max(0, s)) : (s + j.total) % j.total, d = letak(j, w(m.s + 1.3)), b = letak(j, w(m.s - 1.3)); m.a = Math.atan2(d[0] - b[0], d[1] - b[1]); m.x = (d[0] + b[0]) / 2; m.z = (d[1] + b[1]) / 2; M.makeRotationY(m.a).setPosition(m.x, .01, m.z); bayang.setMatrixAt(i, M); sorot.setMatrixAt(i, M); }); isi.forEach((ms, k) => { ms.forEach((m, i) => badan[k].setMatrixAt(i, P.makeRotationY(m.a).setPosition(m.x, .01, m.z).multiply(badan[k].userData.asal))); badan[k].instanceMatrix.needsUpdate = true; }); bayang.instanceMatrix.needsUpdate = sorot.instanceMatrix.needsUpdate = true; };
  // parkir(u, y): mobil ikut terangkat bersama rumahnya; y null = disembunyikan
  const bp = bahan({ MOBIL: 1, PARKIR: 1 }), di = new Map(); for (const n of nama) { const us = UNIT.filter((u, i) => PARKIR[u.tipe][2] === n && i % 3 === 1); if (!us.length) continue; const m = new T.InstancedMesh(model[n].geometry, bp, us.length); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; us.forEach((u, i) => { const [x, z] = PARKIR[u.tipe]; di.set(u, [m, i, new T.Matrix4().makeRotationY(i % 4 === 2 ? 0 : Math.PI).setPosition(u.cermin ? -x : x, .05, z).multiply(model[n].matrixWorld)]); m.setColorAt(i, new T.Color(CAT[(i * 2 + n.length) % CAT.length])); }); g.add(m); }
  const parkir = (u, y) => { const p = di.get(u); if (!p) return; y === null ? M.makeScale(0, 0, 0) : M.makeRotationY(u.putar).setPosition(u.x, y, u.z).multiply(p[2]); p[0].setMatrixAt(p[1], M); p[0].instanceMatrix.needsUpdate = true; }; for (const u of di.keys()) parkir(u, 0);
  const isi_ = { g, maju, mobil, parkir, orang: null }; maju(0); return isi_; }
