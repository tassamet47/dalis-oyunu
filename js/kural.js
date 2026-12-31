// Oyun kuralları: ekrandan bağımsız, testler de bunu kullanır
import { SAHNE, ILK, TEMPO } from './sahneler.js?v=10';
export const ALAN = 720, SUT = 132, MET = 60, kol = c => (c - 2) * SUT, SINIR = 306;
export const BOLGE = [
  { ad: 'Meridyen Gemisi', art: 'meridian', muz: 'meridian', m: 0, ton: [.05, .42, .45] }, { ad: 'Tuz Yük Gemisi', art: 'saltworks', muz: 'saltworks', m: 300, ton: [.05, .33, .35] },
  { ad: 'Batık Çan', art: 'bellwreck', muz: 'bell', m: 700, ton: [.03, .27, .38] }, { ad: 'Fener Bacası', art: 'lanternvent', muz: 'lantern', m: 1200, ton: [.04, .27, .33] },
  { ad: 'Cam Bahçe', art: 'glassgarden', muz: 'glass', m: 1800, ton: [.05, .25, .38] }, { ad: 'Ay İzi Resifi', art: 'moonwake', muz: 'moonwake', m: 2500, ton: [.04, .16, .42] }];
// Haritalar akış gibi alt alta dizilir: biri bitince sıradaki gelir. Altı çizim bitince aynı çizimler yeni renkle döner, sonu yok
const HTON = [[0, ''], [.95, 'Mavi '], [4.75, 'Yeşil '], [1.9, 'Mor ']];
export const hBoy = n => Math.min(900, 200 + n * 70), hBas = n => { let m = 0; for (let i = 0; i < n; i++) m += hBoy(i); return m; };
export const harita = n => { const tur = n / 6 | 0, h = HTON[tur % 4], b = BOLGE[n % 6]; return { n, i: n % 6, ad: h[1] + b.ad + (tur > 3 ? ' ' + (1 + (tur / 4 | 0)) : ''), muz: b.muz, ton: b.ton, hu: h[0], boy: hBoy(n) }; };
export const bolge = m => { let n = 0, b = 0; while (m >= b + hBoy(n)) b += hBoy(n++); return { n, i: n % 6, p: (m - b) / hBoy(n), kalan: b + hBoy(n) - m }; };
export const hOdul = n => ({ altin: 60 + n * 40, inci: n % 3 === 2 ? 1 : 0 });
// Kartlar: d(sv) tek kısa cümle. es: komboyu açan eş kart
export const KART = {
  mik: { ad: 'Mıknatıs', art: 'card-5', es: 'eld', d: () => 'Altınları kendine çeker' },
  eld: { ad: 'Altın Eldiven', art: 'card-1', es: 'mik', d: n => `Her altın ${n + 1} sayılır` },
  pal: { ad: 'Palet', art: 'card-2', es: 'aki', d: n => `%${n * 8} daha hızlı dalarsın` },
  aki: { ad: 'Uzun Akıntı', art: 'card-4', es: 'pal', d: n => `Akıntı ${n} saniye uzar` },
  tup: { ad: 'Büyük Tüp', art: 'card-3', es: 'bal', d: n => `Nefesin %${[15, 27, 38][n - 1]} yavaş biter` },
  bal: { ad: 'Hava Baloncuğu', art: 'card-6', es: 'tup', d: n => `Baloncuklar +${n * 2} saniye verir` },
  kal: { ad: 'Kalkan', art: 'card-9', es: 'kab', d: n => `${[22, 16, 11][n - 1]} saniyede bir kalkan` },
  kab: { ad: 'Sert Kabuk', art: 'shell', es: 'kal', d: n => `Köpekbalığı ${[2, 3.5, 5][n - 1].toString().replace('.', ',')} sn erken kaçar` },
  kes: { ad: 'Derin Kese', art: 'card-10', es: 'can', d: n => `Her 100 metrede ${[10, 20, 35][n - 1]} altın` },
  can: { ad: 'Çan', art: 'great-bell', es: 'kes', d: n => `${[30, 24, 18][n - 1]} altında bir engelleri altın yapar` },
  ayi: { ad: 'Ay Işığı', art: 'moonwake-card', es: 'pri', d: n => `${[16, 13, 10][n - 1]} saniyede bir engellerden geçersin` },
  pri: { ad: 'İkiz Dalgıç', art: 'prism-bubble', es: 'ayi', d: n => ['İkizin de altın toplar', 'İkizin kupa da toplar', 'İkizin hava da toplar'][n - 1] },
};
export const KOMBO = [
  { a: 'mik', b: 'eld', ad: 'Altın Girdabı', d: '12 saniyede bir bütün altınlar sana akar' }, { a: 'pal', b: 'aki', ad: 'Torpido', d: 'Akıntıda engelleri kırar, altın alırsın' },
  { a: 'tup', b: 'bal', ad: 'İkinci Nefes', d: 'Nefesin bitince bir kez 15 saniye gelir' }, { a: 'kal', b: 'kab', ad: 'Dikenli Kabuk', d: 'Kalkan kırılınca köpekbalığı kaçar, engeller patlar' },
  { a: 'kes', b: 'can', ad: 'Hazine Çanı', d: 'Çan her çaldığında bir sandık düşürür' }, { a: 'ayi', b: 'pri', ad: 'Ay İkizleri', d: 'Ay ışığında altınlar 2 kat sayılır' }];
export const kombo = k => KOMBO.find(c => c.a === k || c.b === k);
// Kalıcı geliştirmeler
export const GEL = {
  hava: { ad: 'Hava tüpü', art: 'card-3', o: '', b: ' sn nefes', d: n => 30 + n * 3 }, bal: { ad: 'Baloncuk', art: 'card-6', o: '+', b: ' sn nefes', d: n => String(8 + n * .5).replace('.', ',') },
  aki: { ad: 'Akıntı', art: 'card-4', o: '', b: ' sn sürer', d: n => (3 + n * .3).toFixed(1).replace('.', ',').replace(',0', '') }, alt: { ad: 'Altın kesesi', art: 'card-10', o: '', b: ' fazla altın', d: n => '%' + n * 8 },
  kal: { ad: 'Başlangıç kalkanı', art: 'card-9', en: 3, d: n => `${n} kalkanla başla` }, kar: { ad: 'Hazır kart', art: 'pass', en: 3, d: n => `${n} kartla başla` } };
export const enSv = k => GEL[k].en || 8, fiyat = (k, n) => GEL[k].en ? [800, 3000, 9000][n] : [150, 300, 550, 900, 1400, 2100, 3200, 4800][n];
export const DALGIC = [{ id: 'mina', ad: 'Mina', kart: 'mik' }, { id: 'nautilus', ad: 'Nautilus', kart: 'kab' }, { id: 'bell', ad: 'Çan', kart: 'can' }, { id: 'luma', ad: 'Luma', kart: 'aki' }, { id: 'prism', ad: 'Prizma', kart: 'pri' }, { id: 'drift', ad: 'Sürük', kart: 'ayi' }];
// Altıncıdan sonra birleştirme sonsuza dek sürer: aynı çizimler yeni renk ve adla, kartı 2 yıldızla başlar
const EKAD = ['Kor', 'Menekşe', 'Selene', 'Işık', 'Opal', 'Koy'], EKRENK = [[1, .72, .6], [.86, .72, 1.05], [.78, .95, 1.1], [1.1, 1, .66], [.8, 1.1, .92], [.68, .9, 1.05]];
export const tanim = t => t < 6 ? { ...DALGIC[t], t } : { ...DALGIC[3 + (t - 6) % 3], t, ad: EKAD[(t - 6) % 6] + ' ' + (t + 1), renk: EKRENK[(t - 6) % 6], iki: 1 };
// Dalgıcın kendi gelişimi: seviye (dalarak artar) ve üç geliştirme
export const yeniD = t => ({ t, sv: 1, xp: 0, n: 0, h: 0, k: 0 }), SVEN = 30, svXp = sv => 250 + sv * 150;
export const DGEL = { n: { ad: 'Nefes', art: 'card-3', d: n => `+${n * 2} sn` }, h: { ad: 'Hız', art: 'card-2', d: n => `+%${String(n * 2.5).replace('.', ',')}` }, k: { ad: 'Kol boyu', art: 'card-5', d: n => `+%${n * 15} toplama alanı` } }, DEN = 8, dFiyat = n => [120, 220, 380, 600, 900, 1300, 1800, 2500][n];
export const guc = d => ({ hava: Math.min(d.t, 12) * 3 + (d.sv - 1) * .5 + d.n * 2, hiz: d.h * .025, cek: d.k * 9, altin: d.t * .1 + (d.sv - 1) * .02 });
export const xpVer = (d, x) => { let n = 0; if (d.sv >= SVEN) return 0; d.xp += Math.round(x); while (d.sv < SVEN && d.xp >= svXp(d.sv)) { d.xp -= svXp(d.sv); d.sv++; n++; } if (d.sv >= SVEN) d.xp = 0; return n; };
// Birleştirme: aynı iki dalgıç bir üst dalgıç olur, ikisinin en iyi gelişimi korunur
export const birles = (a, b) => { if (!a || !b || a === b || a.t !== b.t) return null; const u = a.sv > b.sv || a.sv === b.sv && a.xp >= b.xp ? a : b; return { t: a.t + 1, sv: u.sv, xp: u.xp, n: Math.max(a.n, b.n), h: Math.max(a.h, b.h), k: Math.max(a.k, b.k) }; };
export const enUst = ek => Math.max(...ek.map(d => d.t)), alimT = ek => Math.max(0, enUst(ek) - 3), alimF = (ek, n) => Math.round(400 * Math.pow(2.1, alimT(ek)) * (1 + n * .12) / 50) * 50;
// Dalış Pası: 15 basamak, ücretsiz yol + inci yolu. Bitince yenisi başlar, süresi yok
export const PASN = 15, PASINCI = 8, pasXp = s => Math.round(s.der / 4 + s.kup * 3 + s.san * 5), adimXp = (no, i) => 90 + i * 22 + Math.min(no, 25) * 80;
export const yeniPas = (no, ust, xp = 0) => ({ no, ust, xp, a: [], i: [], ac: 0 });
export const pasDurum = p => { let x = p.xp, n = 0; while (n < PASN && x >= adimXp(p.no, n)) x -= adimXp(p.no, n++); return { n, x, g: n < PASN ? adimXp(p.no, n) : 0 }; };
const YOL = { a: 'aDiaDasDiaDsaiU', i: 'iaDsaiDaisaDaiU' };
export function pasOdul(p, i, y) { const c = YOL[y][i], t = Math.max(0, p.ust - 3), k = y === 'i' ? 2 : 1; return c === 'a' ? { tur: 'altin', n: Math.round((80 + i * 25) * k * (1 + p.no * .35) / 10) * 10 } : c === 'i' ? { tur: 'inci', n: y === 'i' ? 2 : 1 } : c === 's' ? { tur: 'sv', n: k } : { tur: 'dalgic', t: t + (c === 'U' ? 1 : 0) }; }
export const pasAlinir = p => { const n = pasDurum(p).n, L = []; for (let i = 0; i < n; i++) { if (!p.a.includes(i)) L.push(['a', i]); if (p.ac && !p.i.includes(i)) L.push(['i', i]); } return L; };
// Görevler: üçü bitince sandık açılır, kalıcı altın çarpanı %5 artar
const G = [['der', 1, [120, 220, 350, 500, 700, 950, 1250, 1600], n => `Tek dalışta ${n} metre in`], ['alt', 0, [80, 250, 500, 900, 1500, 2500, 4000, 6000], n => `Toplam ${n} altın topla`], ['kup', 0, [8, 20, 35, 50, 70, 95, 125, 160], n => `${n} kupa topla`],
  ['krt', 1, [2, 3, 5, 6, 8, 9, 11, 13], n => `Tek dalışta ${n} kart seç`], ['aki', 0, [2, 5, 8, 12, 16, 22, 30, 40], n => `${n} kez akıntıya gir`], ['hav', 0, [3, 8, 14, 20, 28, 38, 50, 65], n => `${n} hava baloncuğu al`],
  ['kac', 0, [1, 2, 4, 6, 9, 12, 16, 20], n => `Köpekbalığından ${n} kez kurtul`], ['alt1', 1, [60, 120, 200, 320, 480, 700, 950, 1300], n => `Tek dalışta ${n} altın topla`], ['kmb', 0, [1, 1, 2, 3, 4, 6, 8, 10], n => `${n} kart kombosu aç`],
  ['san', 0, [1, 3, 5, 8, 11, 15, 20, 26], n => `${n} sandık topla`], ['tmz', 1, [100, 180, 280, 400, 550, 700, 900, 1100], n => `Hiç çarpmadan ${n} metre in`], ['dal', 0, [2, 4, 5, 6, 7, 8, 9, 10], n => `${n} kez dal`]];
export const GART = { der: 'dive', alt: 'coin', kup: 'bronze', krt: 'pass', aki: 'card-4', hav: 'card-6', kac: 'shell', alt1: 'card-0', kmb: 'red', san: 'collection', tmz: 'card-9', dal: 'map' };
const SET = [[0, 2, 1], [3, 5, 11], [4, 7, 9], [8, 0, 6]];
export const gorevler = s => SET[s % 4].map(i => { const [k, tek, h, y] = G[i], t = s / 4 | 0, n = h[Math.min(7, Math.floor(s / 4 * 1.0) + (s % 4 > 1 ? 1 : 0))] + Math.max(0, t - 7) * Math.ceil(h[7] / 5); return { k, tek, n, y: y(n.toLocaleString('tr-TR')) }; });
export const sandik = s => ({ altin: 120 + s * 60, inci: 1 });

const kopar = (l, r) => l[r() * l.length | 0];
export function dalis({ up = {}, kart, kartSv = 1, g = { hava: 0, hiz: 0, cek: 0 }, ilk = 0, r = Math.random, sv = 0 } = {}) {
  const D = { t: 0, y: 0, x: 0, hx: 0, vx: 0, v: 0, cep: 0, cepK: 0, cepP: 0, esya: [], br: 0, bx: 0, by: 0, iz: [], gel: [], it: 0, gon: 0, enCep: 0, L: [], id: 0, yaz: 0, sira: 0, tur: -1, son: [], up, k: {}, kmb: [], altin: 0, kupa: 0, kn: 2, kartN: 0, kal: up.kal || 0, inv: 0, yav: 0, aki: 0, kop: 0, ay: 0, tekN: 0, ev: [], st: 'dal', ilk, r, z: { kal: 0, ay: 0, gir: 0 }, canN: 0, yuz: 1, ikinci: 0, dev: 0, hiz: 0, sv, g,
    s: { der: 0, alt: 0, alt1: 0, kup: 0, krt: 0, aki: 0, hav: 0, kac: 0, kmb: 0, san: 0, tmz: 0, dal: 1, inci: 0 }, carp: 0 };
  D.havaEn = 30 + (up.hava || 0) * 3 + g.hava; D.hava = D.havaEn; if (kart) { D.k[kart] = kartSv; D.ilkKart = kart; } D.yaz = 760; D.bek = up.kar || 0; return D;
}
export const sev = m => Math.min(4, m / 170 | 0);
const rnd = (D, l) => kopar(l, D.r);
function dose(D) { // sıradaki sahneyi döşe
  let c, ay = 0; const m = D.yaz / MET, L = sev(m);
  if (D.ilk && D.sira < ILK.length) c = ILK[D.sira]; else {
    const T = TEMPO[L]; D.tur = (D.tur + 1) % T.length; const uy = SAHNE.filter(s => s.tur === T[D.tur] && s.min <= L), taze = uy.filter(s => !D.son.includes(s)); c = rnd(D, taze.length ? taze : uy); D.son.push(c); if (D.son.length > 9) D.son.shift(); ay = D.r() < .5;
  }
  D.sira++; const h = 90 * Math.pow(Math.max(1, hizH(D) / 300), .72);
  for (const s0 of c.r) { const s = ay ? [...s0].reverse().join('') : s0; let i = 0;
    while (i < 5) { const q = s[i]; if (q === '#') { let j = i; while (s[j] === '#') j++; const sol = i === 0, n = j - i; ekle(D, 'kaya', kol(sol ? 0 : 4), D.yaz, { n, yon: sol ? -1 : 1 }); i = j; continue; }
      const T = { o: 'altin', c: 'kupa', R: 'kizil', a: 'hava', '~': 'akinti', '*': 'mayin', m: 'mayin', j: 'deniz', P: 'inci', T: 'sandik' }[q]; if (T) ekle(D, T, kol(i), D.yaz, q === 'm' ? { sal: 105, f: D.r() * 6.3 } : q === 'j' ? { sal: 62, f: D.r() * 6.3 } : {}); i++; }
    D.yaz += h; }
  D.yaz += h * (L > 2 ? 1.6 : 2.2);
}
const ekle = (D, t, x, at, o) => { const e = { id: ++D.id, t, x, hx: x, at, ...o }; D.L.push(e); return e; };
export const hizH = D => (300 + 290 * (1 - Math.exp(-D.t / 100))) * (1 + (D.k.pal || 0) * .08 + D.g.hiz);
export const engel = e => e.t === 'mayin' || e.t === 'deniz' || e.t === 'kaya';
const TOP = { altin: 62, kupa: 74, kizil: 78, hava: 82, akinti: 88, inci: 74, sandik: 82 };
export function carpar(e, x, y, r = 32) { const dy = e.at - y; if (e.t === 'kaya') { const ic = Math.max(0, Math.abs(dy) - 34), kn = e.yon < 0 ? kol(e.n - 1) + 50 : kol(5 - e.n) - 50, dx = e.yon < 0 ? Math.max(0, x - kn) : Math.max(0, kn - x); return dx * dx + ic * ic < r * r * .8; } const R = (e.t === 'deniz' ? 40 : 46) + r, dx = e.x - x; return dx * dx + dy * dy < R * R * .82; }
const sur = (D, k) => D.kmb.includes(k), alt = (D, n) => { D.altin += n; D.s.alt += n; D.s.alt1 += n; };
export const kupaEn = n => Math.min(8, 2 + n);
function al(D, e, ikiz) {
  e.al = 1; const k = D.k;
  if (e.t === 'altin') { const n = (1 + (k.eld || 0)) * (D.ay > 0 && sur(D, 'Ay İkizleri') ? 2 : 1); if (e.v) { koy(D, 'coin', e.v, 1); } else koy(D, 'coin', n, 1); D.ev.push(['altin', e, n, ikiz]); if (k.can && ++D.canN >= [30, 24, 18][k.can - 1]) { D.canN = 0; can(D); } }
  else if (e.t === 'kupa') { D.cepK++; koy(D, 'bronze', 0, 2); D.s.kup++; D.ev.push(['kupa', e]); } else if (e.t === 'kizil') { D.s.kup++; const ls = Object.keys(k).filter(i => k[i] < 3); if (ls.length) { const i = rnd(D, ls); kartAl(D, i, 1); D.ev.push(['kizil', e, i]); } else { koy(D, 'coin', 40, 4); D.ev.push(['altin', e, 40]); } }
  else if (e.t === 'hava') { const n = 8 + (D.up.bal || 0) * .5 + (k.bal || 0) * 2; D.hava = Math.min(D.havaEn, D.hava + n); D.s.hav++; D.ev.push(['hava', e, n]); }
  else if (e.t === 'akinti') { D.aki = 3 + (D.up.aki || 0) * .3 + (k.aki || 0); D.akiT = D.aki; D.s.aki++; D.ev.push(['akinti', e]); } else if (e.t === 'inci') { D.s.inci++; D.ev.push(['inci', e]); } else if (e.t === 'sandik') { const n = 15 + Math.min(60, D.y / MET / 20 | 0); koy(D, 'collection', n, 8); D.s.san++; D.ev.push(['sandik', e, n]); }
}
// Cep: toplananlar arkadan gelen baloncuğa girer. Büyüdükçe genişler ve yavaşlatır, gönderince altını katlanır ve karşılığında hava iner
export const CEP = { esik: [12, 28, 48], kat: [.8, 1, 1.5, 2.2], hava: [0, 2.5, 7.5, 15], en: 5, r0: 46, r1: 104, carp: .72, yavas: .2, it: .75 };
export const kademe = D => CEP.esik.filter(q => D.cepP >= q).length;
function koy(D, t, n, p) { const o = kademe(D); D.cep += n; D.cepP += p; if (D.esya.length < 22) D.esya.push(t); D.enCep = Math.max(D.enCep, D.cep); const k = kademe(D); if (k > o) D.ev.push(['kademe', k]); }
const bosalt = D => { D.cep = D.cepK = D.cepP = 0; D.esya = []; };
export function gonder(D) { if (D.st !== 'dal' || D.cepP < CEP.en || D.gon > 0) return 0; const k = kademe(D), n = Math.round(D.cep * CEP.kat[k]), h = CEP.hava[k] || D.cepP * .08;
  alt(D, n); D.ev.push(['gonder', { x: D.bx, r: D.br, esya: D.esya, k }, n, D.cepK]); D.gel.push({ t: 1.05, h, x: D.bx }); D.kupa += D.cepK; D.s.gon = (D.s.gon || 0) + 1; bosalt(D); D.gon = .35; D.it = CEP.it; if (k && D.kop > 0) kac(D); return n; }
function sac(D) { if (!D.cepP) return; const n = Math.min(9, Math.round(D.cepP / 3)), v = D.cep / 3 / Math.max(1, n); D.ev.push(['sacildi', { x: D.bx, r: D.br, esya: D.esya }, D.cep]); for (let i = 0; i < n; i++) ekle(D, 'altin', Math.max(-264, Math.min(264, D.bx + (D.r() - .5) * 420)), D.y + 330 + i * 46, { v: Math.max(1, Math.round(v)) }); if (D.cepK) ekle(D, 'kupa', kol(1 + (D.r() * 3 | 0)), D.y + 620, {}); bosalt(D); }
const patlat = (D, e, n) => { e.al = 1; for (let i = 0; i < n; i++) ekle(D, 'altin', e.x + (i - (n - 1) / 2) * 34, e.at + (i % 2) * 24, { cek: 1 }); D.ev.push(['patla', e]); };
const gorunen = D => D.L.filter(e => !e.al && engel(e) && e.at > D.y - 260 && e.at < D.y + 1050);
function can(D) { gorunen(D).forEach(e => patlat(D, e, e.t === 'kaya' ? 4 : 3)); if (sur(D, 'Hazine Çanı')) ekle(D, 'sandik', D.r() < .5 ? -132 : 132, D.y + 900, {}); D.ev.push(['can']); }
export function kartAl(D, i, sessiz) { D.k[i] = (D.k[i] || 0) + 1; if (!sessiz) { D.kartN++; D.s.krt++; } if (i === 'kal' && D.k.kal === 1) D.kal = Math.max(D.kal, 1); const c = kombo(i); if (D.k[c.a] && D.k[c.b] && !sur(D, c.ad)) { D.kmb.push(c.ad); D.s.kmb++; D.ev.push(['kombo', c]); return c; } }
export function secenek(D) { // 3 kart: eş tamamlayan ve eldeki kartlar daha olası
  const el = Object.keys(D.k), dolu = el.length >= 6, h = Object.keys(KART).filter(i => (D.k[i] || 0) < 3 && (D.k[i] || !dolu)), c = []; while (c.length < 3 && h.length) { const w = h.map(i => D.k[i] ? 1.5 : D.k[KART[i].es] ? 2.6 : 1); let z = D.r() * w.reduce((a, b) => a + b, 0), j = 0; while ((z -= w[j]) > 0) j++; c.push(...h.splice(Math.min(j, h.length - 1), 1)); } return c;
}
function vur(D, e) {
  if (D.aki > 0 && sur(D, 'Torpido')) { patlat(D, e, 5); return; }
  if (D.kal > 0) { D.kal--; D.inv = 1.4; D.z.kal = 0; D.ev.push(['kirildi', e]); if (sur(D, 'Dikenli Kabuk')) { if (D.kop > 0) kac(D); gorunen(D).filter(q => q.at < D.y + 700).forEach(q => patlat(D, q, 3)); } else if (e.t !== 'kaya') e.al = 1; return; }
  D.carp++; sac(D); if (D.kop > 0) { D.st = 'bitti'; D.neden = 'kopek'; D.ev.push(['yakalandi']); return; }
  D.kop = 7 - (D.k.kab ? [2, 3.5, 5][D.k.kab - 1] : 0); D.yav = 1; D.inv = 1.6; if (e.t !== 'kaya') e.al = 1; D.ev.push(['carpti', e]);
}
function kac(D) { D.kop = 0; D.s.kac++; D.ev.push(['kacti']); };
export function devam(D) { D.st = 'dal'; D.kop = 0; D.inv = 3; D.hava = Math.max(D.hava, D.havaEn * .6); D.dev++; D.L.forEach(e => { if (engel(e) && e.at > D.y - 200 && e.at < D.y + 700) e.al = 1; }); }
export function adim(D, dt) { // hx: parmağın istediği yer
  if (D.st !== 'dal') return; D.t += dt; const m0 = D.y / MET | 0, k = D.k; D.hx = Math.max(-SINIR, Math.min(SINIR, D.hx)); const hed = (D.hx - D.x) * (1 - Math.exp(-dt * 17)), mx = 1900 * dt, x0 = D.x; D.x += Math.max(-mx, Math.min(mx, hed)); D.vx = (D.x - x0) / dt;
  const akt = D.aki > 0 || D.ay > 0 || D.inv > 0, ist = hizH(D) * (D.aki > 0 ? 1.75 : 1) * (D.yav > 0 ? .5 : 1) * (D.it > 0 ? 1.5 : 1) * (D.aki > 0 ? 1 : 1 - CEP.yavas * Math.min(1, D.cepP / CEP.esik[2])); D.v += (ist - D.v) * (1 - Math.exp(-dt * (D.aki > 0 ? 3 : 2.2))); D.y += D.v * dt; const m = D.y / MET; D.s.der = m | 0; if (!D.carp) D.s.tmz = m | 0;
  if (k.kes && (m | 0) / 100 >> 0 > (m0 / 100 >> 0)) { const n = [10, 20, 35][k.kes - 1]; alt(D, n); D.ev.push(['kese', n]); }
  D.hava -= dt * (1.2 + m / 760 + Math.max(0, m - 1500) / 700) * (1 - (k.tup ? [.15, .27, .38][k.tup - 1] : 0)) * (D.aki > 0 ? .4 : 1);
  D.iz.push([D.y, D.x]); while (D.iz.length > 2 && D.iz[1][0] < D.y - 320) D.iz.shift(); D.br += ((D.cepP ? CEP.r0 + (CEP.r1 - CEP.r0) * Math.min(1, D.cepP / CEP.esik[2]) : 0) - D.br) * (1 - Math.exp(-dt * 9)); D.by = D.y - 96 - D.br; { let i = D.iz.length - 1; while (i > 0 && D.iz[i][0] > D.by) i--; D.bx = D.iz[i][1]; }
  if (D.gon > 0) D.gon -= dt; if (D.it > 0) D.it -= dt; for (const g of D.gel) if ((g.t -= dt) <= 0) { D.hava = Math.min(D.havaEn, D.hava + g.h); D.ev.push(['geldi', g]); } if (D.gel.length) D.gel = D.gel.filter(g => g.t > 0);
  for (const q of ['inv', 'yav', 'aki', 'ay']) if (D[q] > 0) { D[q] = Math.max(0, D[q] - dt); if (!D[q]) { D.ev.push([q + '-bitti']); if (q === 'aki' || q === 'ay') D.inv = Math.max(D.inv, .9); } }
  if (D.kop > 0) { D.kop -= dt; if (D.kop <= 0) kac(D); }
  if (k.kal && D.kal < 1) { D.z.kal += dt; if (D.z.kal >= [22, 16, 11][k.kal - 1]) { D.z.kal = 0; D.kal = 1; D.ev.push(['kalkan']); } }
  if (k.ayi) { D.z.ay += dt; if (D.z.ay >= [16, 13, 10][k.ayi - 1]) { D.z.ay = 0; D.ay = 3; D.ev.push(['ay']); } }
  if (sur(D, 'Altın Girdabı')) { D.z.gir += dt; if (D.z.gir >= 12) { D.z.gir = 0; let n = 0; D.L.forEach(e => { if (e.t === 'altin' && e.at < D.y + 1100) { e.cek = 1; n++; } }); D.ev.push(['girdap', n]); } }
  if (D.hava <= 0) { if (D.gel.length) D.hava = .01; else if (sur(D, 'İkinci Nefes') && !D.ikinci) { D.ikinci = 1; D.hava = Math.min(D.havaEn, 15); D.ev.push(['ikinci']); } else { D.hava = 0; D.st = 'bitti'; D.neden = 'hava'; D.ev.push(['nefes']); return; } }
  while (D.yaz < D.y + 1700) dose(D);
  const R = 62 + D.g.cek + (k.mik ? [110, 170, 240][k.mik - 1] : 0) + (D.aki > 0 ? 130 : 0); D.cekR = R;
  for (const e of D.L) { if (e.al) continue; if (e.sal) e.x = e.hx + Math.sin(e.f + e.at * .004 + D.y * .0045) * e.sal;
    const dx = D.x - e.x, dy = D.y - e.at, d = Math.hypot(dx, dy);
    if (engel(e)) { if (e.at < D.y + 200 && e.at > D.y - 200 && carpar(e, D.x, D.y)) { if (D.aki > 0 && sur(D, 'Torpido')) vur(D, e); else if (!akt) { vur(D, e); if (D.st !== 'dal') return; } } else if (!akt && !e.al && D.cepP && Math.abs(e.at - D.by) < 200 && carpar(e, D.bx, D.by, D.br * CEP.carp)) { if (D.kal > 0) { D.kal--; D.z.kal = 0; D.inv = 1.4; D.ev.push(['kirildi', e, 1]); } else { sac(D); D.inv = Math.max(D.inv, .5); } } continue; }
    if (e.t === 'altin' && (e.cek || (d < R && R > 62))) { e.cek = (e.cek || 0) + dt; const h = (420 + e.cek * 2400 + D.v * .6) * dt; if (d < h + 40) { al(D, e); continue; } e.x += dx / d * h; e.at += dy / d * h; e.ac = Math.atan2(dy, dx); }
    if (d < TOP[e.t]) { al(D, e); continue; }
    if (k.pri && Math.hypot(-D.x - e.x, dy) < TOP[e.t] && (e.t === 'altin' || (k.pri > 1 && (e.t === 'kupa' || e.t === 'kizil')) || (k.pri > 2 && e.t === 'hava'))) al(D, e, 1);
  }
  D.L = D.L.filter(e => !e.al && e.at > D.y - 720);
  if (D.kupa >= D.kn || D.bek) { if (D.bek) { if (D.y < 240) return; D.bek--; } else { D.kupa -= D.kn; D.kn = kupaEn(D.kartN + 1); } const c = secenek(D); if (c.length) { D.st = 'kart'; D.sec = c; D.ev.push(['sec']); } else { alt(D, 50); D.ev.push(['kese', 50]); } }
}
export function sec(D, i) { const c = kartAl(D, i); D.st = 'dal'; D.sec = null; D.inv = Math.max(D.inv, 1.3); return c; }
// Test oyuncusu: önündeki yolları dener. us 0..1 ustalık
export function bot(D, us = .8, B = D.bt ||= { t: 0, x: 0 }) {
  B.hd ??= us > .75 ? 3 : us > .5 ? 2 : 1; const kd = kademe(D); if (kd >= B.hd || D.hava < 7 && D.cepP >= 8 || kd && D.kop > 0) gonder(D); B.t -= .016; if (B.t > 0) return B.x; B.t = .34 - us * .27; let en = -1e9, ex = D.hx; const gor = 420 + us * 480;
  for (let x = -SINIR; x <= SINIR; x += 34) { let p = -Math.abs(x - D.x) * .02; for (const e of D.L) { const dy = e.at - D.y; if (e.al || dy < -90 || dy > gor) continue; const yan = Math.max(0, Math.abs(x - D.x) - Math.max(0, dy) * 1.6); const hx = D.x + Math.sign(x - D.x) * Math.min(Math.abs(x - D.x), Math.max(0, dy + 40) * 2.2);
      if (engel(e)) { if (carpar({ ...e, at: D.y }, hx, D.y, 42)) p -= 2400 / (1 + Math.max(0, dy) / 160); else if (D.cepP && carpar({ ...e, at: D.y }, hx, D.y, D.br * CEP.carp + 8)) p -= 900 / (1 + Math.max(0, dy) / 160); } else { const f = Math.abs(e.x - hx); if (f < 60) p += ({ altin: 3, kupa: 26, kizil: 30, hava: D.hava < 22 ? 160 : 40, akinti: 24, inci: 30, sandik: 24 })[e.t] / (1 + Math.max(0, dy) / 300); } } if (p > en) { en = p; ex = x; } }
  B.x = ex + (Math.random() - .5) * (1 - us) * 130; if (Math.random() < (1 - us) * .10) B.t += .45; return B.x;
}
