// Bahan prosedural: warna dihitung dari posisi titik, jadi tidak butuh file tekstur.
// ---- noise & bahan prosedural ----
const P = new Uint8Array(512); { let s = 7; const a = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1);[a[i], a[j]] = [a[j], a[i]]; } for (let i = 0; i < 512; i++) P[i] = a[i & 255]; }
const h3 = (x, y, z) => P[P[P[x & 255] + (y & 255)] + (z & 255)] / 255;
export function noise(x, y, z) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); x -= X; y -= Y; z -= Z;
  const u = x * x * (3 - 2 * x), v = y * y * (3 - 2 * y), w = z * z * (3 - 2 * z), L = (a, b, t) => a + (b - a) * t;
  return L(L(L(h3(X, Y, Z), h3(X + 1, Y, Z), u), L(h3(X, Y + 1, Z), h3(X + 1, Y + 1, Z), u), v), L(L(h3(X, Y, Z + 1), h3(X + 1, Y, Z + 1), u), L(h3(X, Y + 1, Z + 1), h3(X + 1, Y + 1, Z + 1), u), v), w);
}
const fbm = (x, y, z) => noise(x, y, z) * .55 + noise(x * 2.1, y * 2.1, z * 2.1) * .28 + noise(x * 4.3, y * 4.3, z * 4.3) * .17;
const mix = (o, a, b, t) => { o[0] = a[0] + (b[0] - a[0]) * t; o[1] = a[1] + (b[1] - a[1]) * t; o[2] = a[2] + (b[2] - a[2]) * t; };
const mul = (o, k) => { o[0] *= k; o[1] *= k; o[2] *= k; };
const flat = c => o => { o[0] = c[0]; o[1] = c[1]; o[2] = c[2]; };
// kayu: l = sepanjang serat, a/b = melintang; plank = lebar papan (0 = utuh)
const wood = (axis, dark, light, plank = 0, len = 1.6) => (o, x, y, z, nx, ny, nz) => {
  let l = axis === 0 ? x : axis === 1 ? y : z, a = axis === 0 ? z : x, b = axis === 1 ? z : y, k = 0, gap = 1;
  if (axis !== 1 && Math.abs(ny) < .5) { const t = a; a = b; b = t; }
  if (axis === 1 && Math.abs(nx) > .5) { const t = a; a = b; b = t; }
  if (plank) { const i = Math.floor(a / plank), f = a / plank - i, off = h3(i, 3, 9) * len, j = Math.floor((l + off) / len), g = (l + off) / len - j;
    k = h3(i, j, 5); gap = Math.min(f, 1 - f) * plank < .0022 || Math.min(g, 1 - g) * len < .0018 ? .38 : 1; }
  const w = fbm(l * 1.1 + k * 40, a * 9 + k * 17, b * 9), ring = .5 + .5 * Math.sin((a * 34 + w * 9 + k * 30)), fine = noise(l * 5, a * 210, b * 210);
  mix(o, dark, light, Math.min(1, .15 + ring * .32 + w * .42 + fine * .2)); mul(o, gap * (.84 + k * .3));
};
const cloth = (c, s = 420) => (o, x, y, z) => { const v = .8 + .22 * noise(x * s, y * s, z * s) + .14 * (fbm(x * 5, y * 5, z * 5) - .5); o[0] = c[0] * v; o[1] = c[1] * v; o[2] = c[2] * v; };
const tile = (sx, sz, c, d, grout) => (o, x, y, z) => {
  const i = Math.floor(x / sx), j = Math.floor(z / sz), fx = x / sx - i, fz = z / sz - j, k = h3(i, j, 1), q = fbm(x * 1.7 + k * 30, 2, z * 3.2 + k * 11), v = Math.abs(fbm(x * 2.3 + k * 9, 7, z * 1.1 + k * 21) - .5);
  mix(o, d, c, Math.min(1, .35 + q * .75)); if (v < .018) mul(o, .9 + v * 5); mul(o, .96 + .06 * k + .05 * (noise(x * 140, 0, z * 140) - .5));
  if (Math.min(fx, 1 - fx) * sx < .0016 || Math.min(fz, 1 - fz) * sz < .0016) mul(o, grout); };
const plaster = c => (o, x, y, z) => { const v = .965 + .05 * fbm(x * 2.4, y * 2.4, z * 2.4) + .02 * noise(x * 60, y * 60, z * 60); o[0] = c[0] * v; o[1] = c[1] * v; o[2] = c[2] * v; };
const OAK = [[.33, .2, .105], [.6, .42, .255]], TEAK = [[.2, .105, .05], [.43, .255, .135]];
// f0 = pantulan tegak lurus, r = kekasaran pantulan (hanya bila f0 > 0), metal = tanpa warna difus
const M = []; export const id = {}; const mat = (name, alb, f0 = 0, r = .3, x = {}) => { id[name] = M.length; M.push({ name, alb, f0, r, ...x }); };
mat('wall', plaster([.78, .745, .685])); mat('ceil', plaster([.87, .86, .83]));
mat('floor', tile(1.2, .6, [.62, .53, .43], [.45, .37, .285], .62), .045, .09);
mat('oakY', wood(1, ...OAK), .035, .35); mat('oakX', wood(0, ...OAK), .035, .3); mat('oakZ', wood(2, ...OAK), .035, .3);
mat('teakX', wood(0, ...TEAK), .035, .3); mat('teakY', wood(1, ...TEAK), .035, .3); mat('teakZ', wood(2, ...TEAK), .035, .3);
mat('ceilWood', wood(2, [.36, .22, .115], [.62, .43, .26], .12, 2.2)); mat('deck', wood(0, [.27, .165, .095], [.5, .34, .21], .14, 2.4));
mat('sofa', cloth([.72, .665, .575])); mat('cushion', cloth([.76, .7, .6])); mat('terra', cloth([.56, .235, .125])); mat('olive', cloth([.27, .29, .165])); mat('linen', cloth([.86, .83, .765], 260), 0, 0, { thin: .45 });
mat('rug', (o, x, y, z) => { cloth([.74, .69, .6], 170)(o, x, y, z); const u = Math.abs(((x * 2.6 + z * 2.6) % 1 + 1) % 1 - .5), v = Math.abs(((x * 2.6 - z * 2.6) % 1 + 1) % 1 - .5); if (Math.min(u, v) < .035 + .02 * noise(x * 40, 0, z * 40)) mul(o, .68); });
mat('black', flat([.022, .021, .02]), .04, .3); mat('screen', flat([.006, .006, .007]), .05, .03); mat('brass', flat([.83, .6, .32]), .8, .16, { metal: 1 }); mat('steel', flat([.62, .62, .6]), .8, .18, { metal: 1 });
mat('stone', (o, x, y, z) => { const v = Math.abs(fbm(x * 1.6, y * 1.6 + 3, z * 1.6 + x) - .5); mix(o, [.5, .44, .38], [.83, .8, .75], Math.min(1, .25 + v * 9)); }, .045, .07);
mat('cabinet', flat([.61, .6, .53]), .035, .4); mat('ceramic', flat([.8, .76, .69]), .045, .2); mat('clay', plaster([.52, .29, .19])); mat('soil', flat([.07, .045, .03]));
mat('leaf', (o, x, y, z) => { mix(o, [.035, .1, .03], [.1, .23, .06], fbm(x * 6, y * 6, z * 6)); }, .035, .35, { thin: .35 }); mat('hedge', (o, x, y, z) => { mix(o, [.045, .115, .025], [.2, .33, .075], fbm(x * 2.2, y * 2.2, z * 2.2) * 1.1); }, 0, 0, { thin: .4 });
mat('grass', (o, x, y, z) => { mix(o, [.12, .21, .045], [.27, .39, .1], fbm(x * 3, 0, z * 3) * .6 + .5 * noise(x * 60, 0, z * 60)); }); mat('bark', wood(1, [.13, .09, .06], [.27, .2, .14]));
mat('garden', plaster([.78, .74, .67])); mat('water', flat([.05, .24, .27]), .03, .01); mat('paper', flat([.85, .83, .78])); mat('lamp', flat([.9, .85, .75]), 0, 0, { emit: [2.2, 1.65, 1.0] });
mat('rattan', (o, x, y, z) => { mix(o, [.3, .19, .1], [.66, .48, .29], .5 + .5 * Math.sin(y * 420) * Math.sin((x + z) * 260)); mul(o, .8 + .3 * noise(x * 50, y * 50, z * 50)); });
mat('art', (o, x, y, z) => { const u = (z - 1.2) / .95, v = (y - 1.72) / .62; mix(o, [.82, .77, .68], [.86, .82, .74], noise(z * 90, y * 90, 1));
  const s = (cx, cy, rx, ry) => ((u - cx) / rx) ** 2 + ((v - cy) / ry) ** 2 < 1; if (s(-.25, .1, .42, .62)) flat([.6, .28, .155])(o); if (s(.32, -.25, .5, .48)) flat([.24, .28, .19])(o); if (s(.3, .5, .2, .27)) flat([.79, .58, .3])(o); mul(o, .92 + .12 * noise(z * 200, y * 30, 3)); });
mat('mat', flat([.84, .82, .77])); mat('lemon', flat([.78, .57, .08]), .04, .3); for (const [n, c] of [['b1', [.5, .25, .16]], ['b2', [.2, .25, .24]], ['b3', [.75, .7, .6]], ['b4', [.68, .5, .26]]]) mat(n, flat(c));
mat('genteng', (o, x, y, z) => { const r = Math.floor(y / .16), k = h3(Math.floor((x + z) / .3), r, 7); mix(o, [.29, .115, .062], [.45, .2, .115], k * .6 + .4 * noise(x * 3, y * 3, z * 3)); });
mat('aspal', (o, x, y, z) => { const v = .9 + .2 * noise(x * .7, 1, z * .7); flat([.24, .24, .235])(o); mul(o, v); }); mat('garis', flat([.75, .74, .68])); mat('tanah', (o, x, y, z) => { mix(o, [.15, .195, .095], [.225, .27, .135], fbm(x * .16, 0, z * .16) * .8 + noise(x * 1.7, 2, z * 1.7) * .3); }); mat('pasir', flat([.62, .56, .43]));
mat('rumput', (o, x, y, z) => { mix(o, [.17, .22, .085], [.25, .3, .125], noise(x * 1.3, 2, z * 1.3)); });
mat('daunA', (o, x, y, z) => { mix(o, [.085, .15, .062], [.16, .235, .095], fbm(x * .5, y * .8, z * .5)); }); mat('daunB', (o, x, y, z) => { mix(o, [.14, .2, .075], [.235, .3, .12], fbm(x * .5, y * .8, z * .5)); });
mat('dak', (o, x, y, z) => { const v = .93 + .14 * noise(x * .5, 2, z * .5); flat([.47, .44, .385])(o); mul(o, v); }); mat('kolam', flat([.13, .38, .4])); mat('jendela', flat([.2, .27, .3])); mat('mobil1', flat([.74, .74, .72]), .05, .12); mat('mobil2', flat([.06, .085, .11]), .05, .1); mat('mobil3', flat([.36, .045, .03]), .05, .1);
mat('cermin', flat([.86, .87, .86]), .9, .004, { metal: 1 });
mat('woodfloor', wood(0, [.34, .21, .115], [.6, .42, .255], .16, 1.8), .04, .16);
mat('paving', tile(1, 1, [.62, .59, .54], [.5, .47, .43], .6)); mat('batu', (o, x, y, z) => { const r = Math.floor(y / .11), u = (x + z) / .34 + h3(r, 1, 2), i = Math.floor(u), f = Math.min(u - i, 1 - u + i) * .34, g = Math.min(y / .11 - r, 1 - y / .11 + r) * .11, k = h3(i, r, 4); mix(o, [.42, .37, .31], [.68, .62, .54], k * .7 + .3 * fbm(x * 9, y * 9, z * 9)); if (Math.min(f, g) < .004) mul(o, .5); });
mat('sheet', cloth([.84, .82, .78], 300)); mat('duvet', cloth([.62, .6, .53], 300)); mat('sage', plaster([.5, .53, .43])); mat('kaca', flat([.03, .045, .05]), .1, .02); mat('kaca2', flat([.42, .4, .36]), .1, .02);
mat('lake', (o, x, y, z) => { mix(o, [.055, .16, .17], [.1, .24, .235], fbm(x * .12, 1, z * .4)); }, .06, .12); mat('car', flat([.72, .72, .7]), .05, .08); mat('tileB', tile(.3, .3, [.66, .67, .62], [.58, .6, .55], .7), .045, .1);
mat('art2', (o, x, y, z) => { const u = (z + .8) / .7, v = (y - 5.15) / .42; mix(o, [.8, .75, .66], [.85, .8, .72], noise(z * 90, y * 90, 1)); if (v < -.15 + .22 * Math.sin(u * 2.4 + 1)) flat([.38, .44, .33])(o); if (v < -.5 + .16 * Math.sin(u * 3.1)) flat([.2, .26, .2])(o); if ((u - .35) ** 2 * 2.6 + (v - .45) ** 2 < .055) flat([.72, .36, .2])(o); mul(o, .93 + .1 * noise(z * 200, y * 30, 3)); });
mat('daun2', (o, x, y, z) => { mix(o, [.07, .16, .04], [.26, .4, .1], fbm(x * 1.4, y * 1.4, z * 1.4) * 1.05); }, 0, 0, { thin: .4 });
mat('cat', flat([.8, .8, .8]), .05, .1); mat('lampuD', flat([.82, .85, .86]), .06, .05); mat('lampuB', flat([.42, .02, .015]), .05, .08); mat('ban', flat([.028, .028, .029])); mat('velg', flat([.52, .53, .54]), .4, .2);
mat('lapA', flat([.13, .27, .085])); mat('lapB', flat([.175, .33, .11])); mat('baja', flat([.47, .5, .46])); mat('hijauP', flat([.09, .16, .115]));
mat('baju', flat([.8, .8, .8])); mat('kulit', flat([.5, .29, .185])); mat('rambut', flat([.035, .026, .022])); mat('celana', flat([.085, .1, .135])); mat('sepatu', flat([.72, .7, .66]));
export const mats = M;

