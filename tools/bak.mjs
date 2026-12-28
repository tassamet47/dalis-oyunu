// node tools/bak.mjs <klasör> <w> <h> : her ekrandan kare
import { open } from './run.mjs'; const [, , D, w, h] = process.argv, T = await open({ w: +w, h: +h, dpr: 1 }), n = `${D}/g${w}x${h}-`, s = async a => { await T.wait(60); await T.shot(n + a + '.png'); };
const kos = async (sn, us = .9) => T.ev(`(()=>{G.oto(${us});for(let i=0;i<${sn * 60};i++){G.ilerle(1/60);if(G.D?.st==='kart')G.sec(G.D.sec[0]);if(G.D?.st==='bitti'){G.D.st='dal';G.D.hava=30;G.D.kop=0}G.D&&(G.D.hava=Math.max(G.D.hava,12));if(i%4==0)G.ciz(1/15)}G.ciz(.001)})()`);
await T.wait(700); await T.ev('G.elle(true)'); await s('ev'); await T.ev('G.basla();for(let i=0;i<32;i++){G.ilerle(1/60)};G.ciz(.016)'); await s('dal'); await kos(4); await s('ilk'); await kos(9); await s('ilk2');
await T.ev(`G.D.ilk=0;G.D.k={mik:2,eld:1};G.D.kmb=['Altın Girdabı'];G.D.up={};G.hud()`); await kos(3); await s('mik'); await T.ev(`G.D.aki=4;`); await kos(1.4); await s('aki'); await T.ev(`G.D.aki=0;G.D.inv=0;G.D.kop=6;`); await kos(1); await s('kop'); await T.ev(`G.D.kal=1;G.D.ay=3;G.D.k.pri=1;`); await kos(.8); await s('ay');
await T.ev(`G.D.sec=['eld','kal','pal'];G.D.k={mik:2,aki:1};G.D.st='kart';G.kartEkr()`); await T.wait(500); await s('kart'); await T.ev(`G.D.st='dal';document.getElementById('kt').classList.remove('on')`);
console.log(w, h, T.log.join('\n') || 'hata yok'); await T.close();
