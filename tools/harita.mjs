// node tools/harita.mjs <klasör> : harita akışı (kaydırma, bitirme, kayıt, renkler)
import { open } from './run.mjs'; const P = process.argv[2], T = await open({ w: 390, h: 844, dpr: 1 }), s = async (a, ms = 350) => { await T.wait(ms); await T.shot(`${P}/h-${a}.png`); }; let kotu = 0; const ok = (a, b) => { if (!b) kotu++; console.log(b ? 'tamam' : 'HATA ', a); };
const cek = async (y0, y1) => { const ev = (type, y) => T.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: 195, y }] }); await ev('touchStart', y0); for (let i = 1; i <= 6; i++) { await ev('touchMove', y0 + (y1 - y0) * i / 6); await T.wait(16); } await ev('touchEnd'); await T.wait(700); };
ok('yeni oyuncu ilk haritada', await T.ev('G.S.hs===0&&G.S.hy===0')); await s('ilk');
await cek(640, 400); ok('yukarı kaydırınca sıradaki (kilitli) görünür', await T.ev(`G.S.hs===1&&document.getElementById('hr').className==='kil'&&G.ekr==='ev'`)); await s('kilit');
await cek(640, 400); ok('kilitliden öteye geçilmez', await T.ev('G.S.hs===1')); await cek(500, 740); ok('aşağı kaydırınca geri', await T.ev('G.S.hs===0'));
await T.press('#e-d'); ok('Dal düğmesi çalışır', await T.ev(`G.ekr!=='ev'`)); await T.ev(`G.elle(true);for(let i=0;i<80;i++)G.ilerle(1/60);G.S.ogr={cep:1,hava:1,pat:1,kop:1,aki:1,cep2:1}`);
const git = m => T.ev(`(()=>{G.D.y=${m}*60;G.D.L=[];G.D.yaz=G.D.y+900;G.D.hava=30;G.D.inv=3;for(let i=0;i<20;i++){G.ilerle(1/60);G.ciz(1/60)}})()`);
const a0 = await T.ev('G.S.altin'); await git(188); await s('gecis'); await git(201); ok('bitince sıradaki harita ve ödül', await T.ev(`G.S.hs===1&&G.S.altin===${a0}+60`)); await s('tamam');
await T.ev(`G.D.y=260*60;G.D.st='bitti';G.sonuc()`); await s('sonuc'); ok('ilerleme kaydedildi', await T.ev(`G.S.hy>=260&&JSON.parse(localStorage.getItem('bubblepocket-dive:v2')).hy>=260`));
await T.ev('G.eve();G.ciz(.02)'); await s('ev2'); await T.ev(`G.basla()`); ok('kaldığı yerden başlar', await T.ev(`Math.abs(G.D.hb-G.S.hy)<.01`)); await T.ev('G.eve()');
await T.ev('G.S.hs=0;G.basla()'); ok('eski harita baştan oynanır', await T.ev('G.D.hb===0')); await T.ev('G.eve()');
for (const n of [2, 5, 6, 9, 12, 14, 18, 22]) { await T.ev(`G.S.hy=G.K.hBas(${n})+90;G.S.hs=${n};G.evCiz();G.C.bgYukle(${n % 6})`); await T.wait(250); await T.ev('for(let i=0;i<90;i++)G.ilerle(1/60);G.ciz(.02)'); await s('r' + n, 60); }
await T.ev(`G.basla();for(let i=0;i<70;i++)G.ilerle(1/60);G.oto(.9);for(let i=0;i<260;i++){G.ilerle(1/60);if(G.D.st==='kart')G.sec(G.D.sec[0]);G.D.hava=30;if(i%4==0)G.ciz(1/15)}`); await s('dalis22');
console.log(kotu ? kotu + ' HATA' : 'hepsi tamam', T.log.join('\n') || 'konsol temiz'); await T.close();
