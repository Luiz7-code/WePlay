"use strict";
/* ============================================================
   audio.js
   Motor de áudio (efeitos retrô), músicas geradas em tempo real e locução por voz.
============================================================ */

/* =========================================================
   AUDIO ENGINE (WebAudio Chiptune & Retro SFX)
   Sons completos para entrega certa, pedido errado, moeda,
   passos, ingredientes, forno, vitória, derrota e música de fundo.
========================================================= */
let audioCtx = null;
const VOL = { music:1, sfx:1 };   // multiplicadores (0 a 1) ajustados em menu → Configurações

function ensureAudio(){
  if(!G.soundOn) return null;
  try{
    if(!audioCtx){
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if(audioCtx.state === "suspended"){
      audioCtx.resume();
    }
    startBGM();
    return audioCtx;
  }catch(e){
    return null;
  }
}

/* =========================================================
   SISTEMA DE MÚSICA v2 — trilhas originais geradas em tempo real (WebAudio)
   • 9 músicas: menu, 5 de jogo, correria, loja e vitória
   • AUTOMÁTICO: muda por fase / situação (menu, fase, tempo acabando, loja, fase concluída)
   • MANUAL: escolha uma música em Configurações (ou tecla N para trocar)
   Reverb + eco + compressor, agendamento com antecedência e crossfade entre músicas.
========================================================= */
const BGM = {};
const MUS = { id:null, S:null, o:null, step:0, pass:0, nextT:0, timer:null, skip:null };
const MUS_ORDER = ["dolce","classica","forno","bossa","swing","funk","tarantella","rush","loja","vitoria"];
const MUS_POOL = ["classica","forno","bossa","swing","funk","tarantella"];   // modo normal: uma música por fase (a clássica abre a fase 1)
const MUS_HARD = ["funk","tarantella","swing","bossa","forno","classica"];   // difícil / giga
const MUS_SONGS = {
 dolce:{nm:"Dolce Vita",em:"🍝",bpm:132,spb:4,bar:12,sty:"waltz",ld:"mando",lv:.15,dv:.1,dly:.18,
  ch:["C","Am","F","G7","C","Am","Dm7","G7"],
  mel:["E5:4 G5:2 E5:2 C5:4","A5:4 G5:2 E5:2 C5:4","A5:4 C6:2 A5:2 F5:4","G5:4 F5:2 D5:2 B4:4","E5:2 G5:2 C6:4 B5:2 G5:2","A5:4 C6:4 E6:4","D6:4 C6:2 A5:2 F5:4","G5:4 B5:4 D6:4"],
  dr:["....z...z..."]},
 classica:{nm:"Clássica Original",em:"🍕",bpm:88,spb:2,bar:64,sty:"calm",ld:"calm",lv:.2,pv:.15,dly:.1,
  ch:["C"],
  mel:["C5:2 E5:2 D5:2 B4:2","C5:4 G4:4","A4:2 C5:2 B4:2 G4:2","A4:4 F4:4","G4:2 B4:2 C5:2 D5:2","E5:2 D5:2 C5:2 B4:2","A4:2 G4:2 B4:2 D5:2","C5:8"],
  pd:"C4 . E4 . C4 . E4 . B3 . D4 . B3 . D4 . A3 . C4 . A3 . C4 . F3 . A3 . F3 . A3 . G3 . B3 . G3 . B3 . A3 . C4 . A3 . C4 . F3 . A3 . G3 . B3 . C4 . E4 . C4 . . .",
  dr:[]},
 forno:{nm:"Forno a Lenha",em:"🔥",bpm:84,spb:4,bar:16,sw:.3,sty:"lofi",ld:"keys",lv:.13,dv:.12,dly:.2,
  ch:["Fmaj7","Dm7","Gm7","C7","Fmaj7","Am7","Bbmaj7","C7"],
  mel:["A5:3 G5:1 F5:4 C5:4 .:4","D5:2 F5:2 A5:4 C6:6 .:2","Bb5:3 A5:1 G5:4 D5:4 .:4","E5:4 G5:4 Bb5:6 .:2","C6:3 A5:1 F5:4 A5:4 .:4","E5:2 G5:2 A5:4 C6:4 E6:4","D6:4 C6:2 Bb5:2 A5:4 F5:4","G5:6 E5:2 D5:4 C5:4"],
  dr:["k...s.....k.s...","h.h.h.h.h.h.h.h."]},
 bossa:{nm:"Bossa Margherita",em:"🌿",bpm:124,spb:4,bar:16,sty:"bossa",ld:"flute",lv:.15,dv:.1,dly:.28,
  ch:["Am7","Dm7","G7","Cmaj7","Fmaj7","Bm7b5","E7","Am7"],
  mel:["E5:3 G5:3 A5:2 C6:4 B5:2 G5:2","A5:3 F5:3 D5:2 F5:4 A5:4","G5:3 B5:3 D6:2 F6:4 D6:4","E6:6 C6:2 B5:4 .:4","A5:3 C6:3 E6:2 F6:4 E6:2 C6:2","D6:3 F6:3 D6:2 B5:4 A5:4","G#5:3 B5:3 D6:2 E6:4 D6:2 B5:2","A5:8 E5:4 .:4"],
  dr:["k.......k.......","r..r..r...r.r...","h.h.h.h.h.h.h.h."]},
 swing:{nm:"Noite na Cantina",em:"🎷",bpm:128,spb:4,bar:16,sw:.62,sty:"swing",ld:"syn",lv:.11,dv:.1,dly:.22,
  ch:["Cmaj7","A7","Dm7","G7","Em7","A7","Dm7","G7"],
  mel:["E5:2 G5:2 B5:2 A5:2 G5:4 E5:4","C#6:4 A5:2 E5:2 G5:4 .:4","F5:2 A5:2 C6:2 D6:2 C6:4 A5:4","B5:2 D6:2 F6:2 D6:2 B5:4 G5:4","G5:2 B5:2 E6:2 D6:2 B5:4 G5:4","E6:2 C#6:2 A5:2 C#6:2 E6:4 G6:4","F6:4 E6:2 D6:2 C6:4 A5:4","G5:2 B5:2 D6:2 F6:2 E6:4 .:4"],
  dr:["d...d.d.d...d.d.","....h.......h..."]},
 funk:{nm:"Pepperoni Funk",em:"🕺",bpm:104,spb:4,bar:16,sty:"funk",ld:"pluck",lv:.14,dv:.15,dly:.15,
  ch:["Em7","Em7","A7","A7","Gmaj7","A7","Bm7","Em7"],
  mel:["E5:2 .:1 G5:1 B5:2 .:2 A5:2 G5:2 E5:2 .:2",".:2 E5:1 G5:1 B5:2 D6:2 E6:4 B5:2 .:2","C#6:2 .:1 E6:1 A5:2 .:2 C#6:2 B5:2 A5:2 .:2",".:2 G5:1 A5:1 C#6:4 B5:2 A5:2 G5:4","B5:2 .:1 D6:1 F#6:4 D6:2 B5:2 G5:4","A5:2 .:1 C#6:1 E6:4 C#6:2 A5:2 G5:4","D6:2 F#6:2 B5:2 .:2 D6:2 C#6:2 B5:4","B5:2 G5:2 E5:4 .:2 E5:1 G5:1 B5:4"],
  dr:["k.....k...k.....","....s.......s...","hhhhhhhhhhhhhhHh"]},
 tarantella:{nm:"Tarantela Turbo",em:"💃",bpm:140,spb:3,bar:6,sty:"tara",ld:"mando",tr:1,lv:.13,dv:.12,dly:.15,
  ch:["Am","Am","E7","E7","Am","Dm","E7","Am"],
  mel:["A5:1 C6:1 E6:1 C6:1 A5:1 E5:1","A5:1 C6:1 E6:1 A6:3","G#5:1 B5:1 E6:1 D6:1 B5:1 G#5:1","B5:1 D6:1 E6:1 G#5:3","A5:1 C6:1 E6:1 C6:1 A5:1 C6:1","D6:1 F6:1 A6:1 F6:1 D6:1 A5:1","E6:1 D6:1 B5:1 G#5:1 B5:1 D6:1","A5:2 E5:1 A5:3"],
  dr:["k..k..","tttttt"]},
 rush:{nm:"Correria 8-bit",em:"⏱️",bpm:148,spb:4,bar:16,sty:"chip",ld:"chip",lv:.09,dv:.15,nb:1,dly:.18,
  ch:["Dm","Bb","F","C","Dm","Bb","Gm","A7"],
  mel:["D6:2 F6:2 A6:2 F6:2 D6:2 F6:2 A6:4","Bb5:2 D6:2 F6:2 D6:2 Bb5:2 D6:2 F6:4","A5:2 C6:2 F6:2 C6:2 A5:2 C6:2 F6:4","G5:2 C6:2 E6:2 C6:2 G5:2 E6:2 G6:4","A6:2 F6:2 D6:2 F6:2 A6:2 F6:2 D6:4","Bb6:2 F6:2 D6:2 F6:2 Bb6:2 F6:2 D6:4","G6:2 D6:2 Bb5:2 D6:2 G6:2 D6:2 Bb5:4","E6:2 C#6:2 A5:2 C#6:2 E6:2 G6:2 A6:4"],
  dr:["k...k...k...k...","....s.......s...","hhhhhhhhhhhhhhhh"]},
 loja:{nm:"Loja Lo-fi",em:"🛒",bpm:78,spb:4,bar:16,sw:.3,sty:"lofi",ld:"keys",lv:.12,dv:.11,dly:.3,
  ch:["Ebmaj7","Cm7","Fm7","Bb7","Ebmaj7","Abmaj7","Gm7","Bb7"],
  mel:["G5:6 .:2 Bb5:4 G5:4","C6:4 Bb5:4 G5:8","Ab5:6 .:2 C6:4 Ab5:4","D6:4 F6:4 Ab5:4 .:4","Bb5:6 G5:2 Eb6:8","C6:4 Eb6:4 Ab5:8","Bb5:6 D6:2 F6:4 D6:4","Ab5:4 F5:4 D5:8"],
  dr:["k.......k..k....","....s.......s...","h.h.h.h.h.h.h.h."]},
 vitoria:{nm:"Fase Concluída!",em:"🏆",bpm:124,spb:4,bar:16,sty:"pop",ld:"syn",lv:.12,dv:.13,dly:.2,
  ch:["C","F","G","C"],
  mel:["C6:2 E6:2 G6:4 E6:2 G6:2 C7:4","A6:4 F6:2 A6:2 C7:4 A6:4","B5:2 D6:2 G6:4 B6:2 D7:2 B6:4","C7:8 G6:4 E6:4"],
  dr:["k...k...k...k...","....s.......s...","h.h.h.h.h.h.h.h."]}
};
var startBGM, stopBGM, musNext, musTick;
(function(){
const NS={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const nm=n=>{const m=/^([A-G])([#b]?)(-?\d)$/.exec(n);return m?12*(+m[3]+1)+NS[m[1]]+(m[2]==="#"?1:m[2]==="b"?-1:0):60;};
const fq=m=>440*Math.pow(2,(m-69)/12);
const QL={"":[0,4,7],m:[0,3,7],"7":[0,4,7,10],maj7:[0,4,7,11],m7:[0,3,7,10],m7b5:[0,3,6,10]};
const chord=s=>{const m=/^([A-G][#b]?)(.*)$/.exec(s),r=nm(m[1]+"3");return{r:r,t:(QL[m[2]]||QL[""]).map(x=>r+x)};};
function prep(S){
  if(S.C)return;
  S.C=S.ch.map(chord);S.L=S.ch.length*S.bar;
  const ev={};let st=0;
  S.mel.join(" ").trim().split(/\s+/).forEach(tk=>{const q=tk.split(":"),l=+(q[1]||1);if(q[0]!==".")ev[st]={m:nm(q[0]),l:l};st+=l;});
  S.M=ev;
  if(S.pd){S.PD={};S.pd.split(" ").forEach((n,i)=>{if(n!==".")S.PD[i]=nm(n);});}
}
/* ---------- síntese ---------- */
let PW={};
function pw(w){const c=audioCtx;if(PW.c!==c)PW={c:c};
  if(!PW[w]){const N=32,re=new Float32Array(N),im=new Float32Array(N);
    for(let n=1;n<N;n++){re[n]=2/(n*Math.PI)*Math.sin(n*Math.PI*w);im[n]=2/(n*Math.PI)*(1-Math.cos(n*Math.PI*w));}
    PW[w]=c.createPeriodicWave(re,im);}
  return PW[w];}
function osc(ty,f,t,e,dst,dt){const o=audioCtx.createOscillator();
  if(typeof ty==="number")o.setPeriodicWave(pw(ty));else o.type=ty;
  o.frequency.setValueAtTime(f,t);if(dt)o.detune.value=dt;o.connect(dst);o.start(t);o.stop(e);return o;}
function gn(t,a,v,hold,e){const g=audioCtx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);
  if(hold)g.gain.setValueAtTime(v,t+hold);g.gain.exponentialRampToValueAtTime(.0001,e);return g;}
function send(g,o,r,y){g.connect(o.d);if(r)g.connect(o.r);if(y)g.connect(o.y);}
function fl(ty,fr,q,dst){const f=audioCtx.createBiquadFilter();f.type=ty;f.frequency.value=fr;f.Q.value=q||.7;f.connect(dst);return f;}
const MV={
 pluck(o,f,t,d,v){const g=gn(t,.004,v,0,t+d),F=fl("lowpass",1,.8,g);
  F.frequency.setValueAtTime(Math.min(f*7,9000),t);F.frequency.exponentialRampToValueAtTime(Math.max(f*1.5,260),t+d*.7);
  send(g,o,1);osc("sawtooth",f,t,t+d+.05,F);osc("triangle",f*2,t,t+d+.05,F,5);},
 keys(o,f,t,d,v){const g=gn(t,.006,v,0,t+d),h=audioCtx.createGain();h.gain.value=.25;h.connect(g);
  send(g,o,1);osc("sine",f,t,t+d+.05,g);osc("triangle",f*2,t,t+d+.05,h,6);},
 bass(o,f,t,d,v){const g=gn(t,.012,v,d*.6,t+d),h=audioCtx.createGain();h.gain.value=.35;h.connect(g);
  send(g,o,0);osc("sine",f,t,t+d+.05,g);osc("triangle",f,t,t+d+.05,h);},
 fbass(o,f,t,d,v){const g=gn(t,.006,v,d*.5,t+d),F=fl("lowpass",1,2.5,g);
  F.frequency.setValueAtTime(f*7,t);F.frequency.exponentialRampToValueAtTime(f*1.6,t+d*.8);
  send(g,o,0);osc("sawtooth",f,t,t+d+.05,F);osc("sine",f,t,t+d+.05,g);},
 flute(o,f,t,d,v){const g=gn(t,.04,v,d*.75,t+d+.06),h=audioCtx.createGain(),lg=audioCtx.createGain();
  h.gain.value=.2;h.connect(g);send(g,o,1,1);
  const a=osc("triangle",f,t,t+d+.1,g);osc("sine",f*2,t,t+d+.1,h);
  lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(7,t+.3);osc("sine",5.3,t,t+d+.1,lg);lg.connect(a.detune);},
 syn(o,f,t,d,v){const g=gn(t,.012,v,d*.7,t+d+.05),F=fl("lowpass",1,1.2,g);
  F.frequency.setValueAtTime(f*5,t);F.frequency.exponentialRampToValueAtTime(f*2.2,t+d);
  send(g,o,1,1);osc("sawtooth",f,t,t+d+.1,F,-7);osc("sawtooth",f,t,t+d+.1,F,7);},
 calm(o,f,t,d,v){const g=gn(t,.08,v,0,t+d);send(g,o,1);osc("sine",f,t,t+d+.05,g);},
 chip(o,f,t,d,v){const g=gn(t,.003,v,d*.8,t+d);send(g,o,0,1);osc(.25,f,t,t+d+.03,g);},
 arp(o,f,t,d,v){const g=gn(t,.002,v,d*.5,t+d);send(g,o,0,0);osc(.125,f,t,t+d+.03,g);},
 pad(o,fs,t,d,v){const g=gn(t,Math.min(.35,d/3),v,d*.6,t+d),F=fl("lowpass",950,.5,g);send(g,o,1);
  fs.forEach(f=>{osc("sawtooth",f,t,t+d+.05,F,-7);osc("sawtooth",f,t,t+d+.05,F,7);});}
};
let NB=null,NBC=null;
function noise(){if(NBC!==audioCtx){const b=audioCtx.createBuffer(1,audioCtx.sampleRate,audioCtx.sampleRate),a=b.getChannelData(0);
  for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;NB=b;NBC=audioCtx;}return NB;}
function nz(o,t,ty,fr,q,v,d,r){const n=audioCtx.createBufferSource(),g=audioCtx.createGain(),F=fl(ty,fr,q,g);
  n.buffer=noise();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);send(g,o,r);
  n.connect(F);n.start(t,Math.random()*.6);n.stop(t+d+.03);}
function sweep(o,t,ty,f0,f1,v,d){const g=audioCtx.createGain(),x=audioCtx.createOscillator();
  x.type=ty;x.frequency.setValueAtTime(f0,t);x.frequency.exponentialRampToValueAtTime(f1,t+d*.6);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);x.connect(g);send(g,o,0);x.start(t);x.stop(t+d+.02);}
const MD={
 k:(o,t,v)=>sweep(o,t,"sine",150,42,v*1.5,.22),
 s:(o,t,v)=>{nz(o,t,"bandpass",1900,.8,v*.9,.14,1);sweep(o,t,"triangle",230,130,v*.6,.1);},
 h:(o,t,v)=>nz(o,t,"highpass",7500,.7,v*.5,.035,0),
 H:(o,t,v)=>nz(o,t,"highpass",6500,.7,v*.45,.16,0),
 r:(o,t,v)=>nz(o,t,"bandpass",3200,3,v*.8,.03,0),
 t:(o,t,v)=>nz(o,t,"highpass",5200,.6,v*.6,.07,1),
 z:(o,t,v)=>nz(o,t,"bandpass",5500,1.2,v*.6,.09,0),
 d:(o,t,v)=>nz(o,t,"highpass",6000,.5,v*.4,.22,1)
};
/* ---------- arranjos (acompanhamento por estilo) ---------- */
const MC={
 waltz(o,S,c,n,s,t,sd){
  if(s===0){MV.bass(o,fq(c.r-12),t,sd*7,.3);MV.pad(o,c.t.slice(0,3).map(x=>fq(x+12)),t,sd*12,.03);}
  if(s===4||s===8)c.t.slice(0,3).forEach((x,i)=>MV.pluck(o,fq(x+12+(i===2?12:0)),t+i*.014,sd*4,.1));},
 lofi(o,S,c,n,s,t,sd){
  if(s===0){c.t.forEach((x,i)=>MV.keys(o,fq(x+12),t+i*.02,sd*9,.07));MV.pad(o,c.t.slice(0,3).map(x=>fq(x+12)),t,sd*16,.028);MV.bass(o,fq(c.r-12),t,sd*6,.3);}
  if(s===10){c.t.slice(1).forEach((x,i)=>MV.keys(o,fq(x+12),t+i*.015,sd*3,.05));MV.bass(o,fq(c.r-12+7),t,sd*3,.22);}},
 bossa(o,S,c,n,s,t,sd){
  const b=[0,6,8,14].indexOf(s);if(b>=0)MV.bass(o,fq(c.r-12+((b&1)?7:0)),t,sd*((b&1)?2:5),.3);
  if([3,6,10,13].indexOf(s)>=0)c.t.slice(1).forEach((x,i)=>MV.pluck(o,fq(x+12),t+i*.01,sd*2.2,.085));},
 tara(o,S,c,n,s,t,sd){
  if(s===0)MV.bass(o,fq(c.r-12),t,sd*2.6,.3);
  if(s===3)MV.bass(o,fq(c.r-12+7),t,sd*2.6,.26);
  if(s%3)c.t.slice(0,3).forEach((x,i)=>MV.pluck(o,fq(x+12),t+i*.008,sd*1.6,.075));},
 funk(o,S,c,n,s,t,sd){
  const m={0:0,3:12,6:0,8:0,10:7,14:10};
  if(s in m)MV.fbass(o,fq(c.r-12+m[s]),t,sd*2.2,.3);
  if([2,6,10,13].indexOf(s)>=0)c.t.slice(1).forEach((x,i)=>MV.pluck(o,fq(x+12),t+i*.006,sd*1.4,.075));},
 swing(o,S,c,n,s,t,sd){
  if(s%4===0){const tg=n.r-12,ap=tg+(c.r>n.r?1:-1),nt=[c.r-12,c.t[1]-12,c.t[2]-12,ap][s/4];MV.bass(o,fq(nt),t,sd*3.6,.3);}
  if(s===6||s===14)c.t.slice(1).forEach((x,i)=>MV.keys(o,fq(x+12),t+i*.01,sd*3,.065));},
 chip(o,S,c,n,s,t,sd){
  const a=[c.t[0],c.t[1],c.t[2],c.t[0]+12][s%4];MV.arp(o,fq(a+24),t,sd*.8,.045);
  if(s%2===0)MV.bass(o,fq(c.r-12+((s%4)?12:0)),t,sd*1.8,.3);},
 calm(o,S,c,n,s,t,sd){const m=S.PD[s];if(m)MV.calm(o,fq(m),t,.85,S.pv);},
 pop(o,S,c,n,s,t,sd){
  if(s===0||s===8)MV.bass(o,fq(c.r-12),t,sd*6,.3);
  if(s===4||s===12){MV.bass(o,fq(c.r-12+7),t,sd*3,.24);c.t.forEach((x,i)=>MV.pluck(o,fq(x+12),t+i*.01,sd*3,.09));}
  if(s===0)MV.pad(o,c.t.map(x=>fq(x+12)),t,sd*16,.03);}
};
const ML={
 calm(o,S,e,t,sd){MV.calm(o,fq(e.m),t,.72,S.lv);},
 mando(o,S,e,t,sd){const iv=S.tr||2;for(let k=0,j=0;k<e.l;k+=iv,j++)MV.pluck(o,fq(e.m),t+k*sd,Math.max(iv*sd*1.5,.2),S.lv*Math.pow(.85,j));},
 keys(o,S,e,t,sd){MV.keys(o,fq(e.m),t,Math.max(e.l*sd*1.1,.35),S.lv);},
 flute(o,S,e,t,sd){MV.flute(o,fq(e.m),t,e.l*sd,S.lv);},
 syn(o,S,e,t,sd){MV.syn(o,fq(e.m),t,e.l*sd,S.lv);},
 chip(o,S,e,t,sd){MV.chip(o,fq(e.m),t,e.l*sd*.95,S.lv);},
 pluck(o,S,e,t,sd){MV.pluck(o,fq(e.m),t,Math.max(e.l*sd,.15),S.lv);}
};
/* ---------- mixagem: compressor + reverb + eco ---------- */
function chain(){const c=audioCtx;if(MUS.ctx===c)return;MUS.ctx=c;
  const m=c.createGain(),lp=c.createBiquadFilter(),cp=c.createDynamicsCompressor();
  m.gain.value=.0001;lp.type="lowpass";lp.frequency.value=20000;
  cp.threshold.value=-20;cp.knee.value=12;cp.ratio.value=3.5;cp.attack.value=.008;cp.release.value=.22;
  m.connect(lp);lp.connect(cp);cp.connect(c.destination);
  const n=c.sampleRate*2,ir=c.createBuffer(2,n,c.sampleRate);
  for(let k=0;k<2;k++){const d=ir.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.8);}
  const rv=c.createConvolver();rv.buffer=ir;const rw=c.createGain();rw.gain.value=.7;rv.connect(rw);rw.connect(m);
  const dl=c.createDelay(1.5),fb=c.createGain(),dw=c.createGain();
  dl.delayTime.value=.3;fb.gain.value=.32;dw.gain.value=.8;dl.connect(fb);fb.connect(dl);dl.connect(dw);dw.connect(m);
  MUS.m=m;MUS.lp=lp;MUS.rv=rv;MUS.dl=dl;}
function levels(){const t=audioCtx.currentTime,du=narratorSpeaking?.35:1,pz=G.paused?.5:1;
  MUS.m.gain.setTargetAtTime(Math.max(.0001,VOL.music*.9*du*pz),t,.12);
  MUS.lp.frequency.setTargetAtTime(G.paused?650:20000,t,.15);}
/* ---------- qual música tocar ---------- */
function pref(){try{return PREFS.song||"auto";}catch(e){return "auto";}}
function key(){return G.state+"|"+G.phase+"|"+((G.rushLeft>0||(G.timeLeft>0&&G.timeLeft<=15))?1:0);}
function want(){
  const p=pref(),s=G.state;
  if(p!=="auto"&&MUS_SONGS[p])return p;
  if(MUS.skip){if(MUS.skip.k===key())return MUS.skip.id;MUS.skip=null;}
  if(s==="PLAYING"||s==="KITCHEN"){
    const pl=(G.hard||G.giga)?MUS_HARD:MUS_POOL, base=pl[((G.phase||1)-1)%pl.length];
    const rushNow=(G.rushLeft>0||(G.timeLeft>0&&G.timeLeft<=15)), age=audioCtx?(audioCtx.currentTime-(MUS.since||0)):999;
    // a música só alterna para a de "correria" (e volta) depois de tocar um bom tempo: menos trocas no automático
    if(rushNow){ if(MUS.id===base && age<50) return base; return "rush"; }
    if(MUS.id==="rush" && age<35) return "rush";
    return base;}
  if(s==="PHASE_COMPLETE")return "vitoria";
  if(s==="SHOP"||s==="LOSE"||s==="HARD_END")return "loja";
  return "dolce";}
function toast(S){const txt=S.em+" "+S.nm,a=document.getElementById("cfg-song-now");
  if(a)a.textContent="♪ Tocando: "+txt;
  let el=document.getElementById("mus-now");
  if(!el){el=document.createElement("div");el.id="mus-now";document.body.appendChild(el);}
  el.textContent="🎵 "+txt;el.classList.add("show");clearTimeout(MUS.tt);MUS.tt=setTimeout(()=>el.classList.remove("show"),3000);}
function sw(id){
  const c=audioCtx,S=MUS_SONGS[id];prep(S);chain();const t=c.currentTime,old=MUS.o;
  if(old){[old.d,old.r,old.y].forEach(g=>{g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(Math.max(g.gain.value,.0001),t);g.gain.linearRampToValueAtTime(.0001,t+.9);});
    setTimeout(()=>{try{old.d.disconnect();old.r.disconnect();old.y.disconnect();}catch(e){}},1500);}
  const o={d:c.createGain(),r:c.createGain(),y:c.createGain()};
  o.d.gain.setValueAtTime(.0001,t);o.d.gain.linearRampToValueAtTime(1,t+.7);o.r.gain.value=.3;o.y.gain.value=S.dly||.22;
  o.d.connect(MUS.m);o.r.connect(MUS.rv);o.y.connect(MUS.dl);
  MUS.o=o;MUS.id=id;MUS.S=S;MUS.step=0;MUS.pass=0;MUS.nextT=t+.1;MUS.since=t;
  MUS.dl.delayTime.setTargetAtTime(60/S.bpm*.75,t,.05);toast(S);}
function stepOne(S,n,T,sd){
  const i=n%S.L,bi=(i/S.bar)|0,s=i%S.bar,c=S.C[bi],nx=S.C[(bi+1)%S.C.length];
  if(i===0&&n>0)MUS.pass++;
  const o=MUS.o,t=T+((S.spb===4&&s%4===2)?(S.sw||0)*sd:0),br=!S.nb&&MUS.pass%4===3,dv=S.dv||.15;
  S.dr.forEach(p=>{const ch=p[s%p.length];if(ch&&ch!=="."&&!(br&&(ch==="k"||ch==="s")))MD[ch](o,t,dv);});
  MC[S.sty](o,S,c,nx,s,t,sd);
  const e=S.M[i];if(e)ML[S.ld](o,S,e,t,sd);}
musTick=function(){
  try{
    const c=audioCtx;if(!c||!G.soundOn||c.state!=="running"||G.state==="COMPLETE")return;
    const w=want();if(w!==MUS.id)sw(w);
    if(!MUS.o)return;levels();
    if(VOL.music<=.001){MUS.nextT=0;return;}
    const S=MUS.S,sd=60/S.bpm/S.spb;
    if(MUS.nextT<c.currentTime)MUS.nextT=c.currentTime+.05;
    while(MUS.nextT<c.currentTime+.35){stepOne(S,MUS.step,MUS.nextT,sd);MUS.step++;MUS.nextT+=sd;}
  }catch(e){}};
startBGM=function(){if(MUS.timer)return;MUS.timer=setInterval(musTick,70);musTick();};
stopBGM=function(){
  const o=MUS.o;MUS.o=null;MUS.id=null;
  if(MUS.timer){clearInterval(MUS.timer);MUS.timer=null;}
  if(o&&audioCtx){const t=audioCtx.currentTime;
    [o.d,o.r,o.y].forEach(g=>{try{g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(Math.max(g.gain.value,.0001),t);g.gain.linearRampToValueAtTime(.0001,t+.4);}catch(e){}});}};
musNext=function(){
  if(pref()!=="auto"){
    const i=MUS_ORDER.indexOf(PREFS.song);PREFS.song=MUS_ORDER[(i+1)%MUS_ORDER.length];
    const el=document.getElementById("cfg-song");if(el)el.value=PREFS.song;savePrefs();
  }else{
    const i=MUS_ORDER.indexOf(MUS.id);MUS.skip={k:key(),id:MUS_ORDER[(i+1)%MUS_ORDER.length]};
  }
  ensureAudio();musTick();};
})();

function playTone(freq, startOffset, duration, type, volume, slideTo){
  const ctxA = ensureAudio();
  if(!ctxA || VOL.sfx <= 0.001) return;
  try{
    const now = ctxA.currentTime + (startOffset || 0);
    const osc = ctxA.createOscillator();
    const gain = ctxA.createGain();
    osc.type = type || "square";
    osc.frequency.setValueAtTime(freq, now);
    if(slideTo){
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
    }
    const vol = (volume || 0.08) * 1.45 * VOL.sfx;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctxA.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }catch(e){}
}

const SFX = {
  // Clique retrô de botão/menu
  click: ()=>{
    playTone(520, 0, 0.06, "square", 0.06, 660);
  },

  // Passo suave pixelado enquanto caminha
  step: ()=>{
    playTone(130 + Math.random()*25, 0, 0.04, "triangle", 0.03, 90);
  },

  // Som de moeda dourada ("ca-ching" 16-bit)
  coin: ()=>{
    playTone(987.77, 0.00, 0.08, "square", 0.08);   // B5
    playTone(1318.51, 0.07, 0.22, "square", 0.09);  // E6
  },

  // Compra desbloqueada na loja
  buy: ()=>{
    playTone(523.25, 0.00, 0.08, "square", 0.08);
    playTone(659.25, 0.08, 0.08, "square", 0.08);
    playTone(987.77, 0.16, 0.08, "square", 0.08);
    playTone(1318.51, 0.24, 0.22, "square", 0.09);
  },

  // Cliente fazendo pedido (campainha do balcão)
  order: ()=>{
    playTone(587.33, 0.00, 0.09, "triangle", 0.09); // D5
    playTone(880.00, 0.09, 0.16, "triangle", 0.09); // A5
  },

  // Cliente entrando na pizzaria (sininho da porta)
  bell: ()=>{
    playTone(1318.51, 0.00, 0.14, "sine", 0.06);
    playTone(1046.50, 0.12, 0.26, "sine", 0.06);
  },

  // Voz do cliente falando (blip de texto)
  blip: ()=>{
    playTone(300 + Math.random()*90, 0, 0.03, "square", 0.025);
  },

  // Cliente mordendo a pizza
  munch: ()=>{
    playTone(190 + Math.random()*40, 0, 0.06, "square", 0.05, 90);
    playTone(150 + Math.random()*30, 0.06, 0.05, "triangle", 0.04, 80);
  },

  // Colocando ingrediente na massa
  place: ()=>{
    playTone(280, 0.00, 0.05, "triangle", 0.08, 420);
  },

  // Pizza certa pronta na cozinha
  ready: ()=>{
    playTone(659.25, 0.00, 0.08, "triangle", 0.08);
    playTone(880.00, 0.08, 0.16, "triangle", 0.09);
  },

  // ENTREGA CERTA: Fanfarra alegre de 4 notas + som brilhante de moeda
  deliverSuccess: ()=>{
    playTone(523.25, 0.00, 0.08, "square", 0.09);   // C5
    playTone(659.25, 0.08, 0.08, "square", 0.09);   // E5
    playTone(783.99, 0.16, 0.08, "square", 0.09);   // G5
    playTone(1046.50,0.24, 0.22, "square", 0.10);   // C6
    playTone(987.77, 0.34, 0.08, "triangle", 0.08); // B5
    playTone(1318.51,0.41, 0.24, "triangle", 0.09); // E6
  },

  // PEDIDO ERRADO: Efeito sonoro estilo "wah-wah" / erro cômico retrô descendente
  deliverWrong: ()=>{
    playTone(349.23, 0.00, 0.14, "triangle", 0.11, 329.63); // F4 -> E4
    playTone(329.63, 0.14, 0.14, "triangle", 0.11, 311.13); // E4 -> Eb4
    playTone(311.13, 0.28, 0.16, "triangle", 0.11, 293.66); // Eb4 -> D4
    playTone(293.66, 0.44, 0.38, "sawtooth", 0.09, 220.00); // D4 -> A3 (queda final)
    playTone(146.83, 0.44, 0.38, "triangle", 0.10, 110.00); // D3 -> A2 (grave de apoio)
  },

  // Alias para compatibilidade
  error: ()=>{
    SFX.deliverWrong();
  },
  deliver: ()=>{
    SFX.deliverSuccess();
  },

  // Vitória de fase
  win: ()=>{
    const notes = [523.25, 659.25, 783.99, 1046.50, 783.99, 1046.50];
    const times = [0.00, 0.11, 0.22, 0.33, 0.48, 0.60];
    const durs  = [0.10, 0.10, 0.10, 0.13, 0.10, 0.32];
    notes.forEach((f,i)=> playTone(f, times[i], durs[i], "square", 0.09));
  },

  // Grande Final do Jogo (fanfarra épica de conclusão com acorde brilhante)
  gameComplete: ()=>{
    stopBGM();
    const fanfare = [
      {f:523.25, t:0.00, d:0.11, type:"square",   v:0.09}, // C5
      {f:659.25, t:0.11, d:0.11, type:"square",   v:0.09}, // E5
      {f:783.99, t:0.22, d:0.11, type:"square",   v:0.09}, // G5
      {f:1046.50,t:0.34, d:0.24, type:"square",   v:0.10}, // C6
      {f:880.00, t:0.60, d:0.14, type:"square",   v:0.09}, // A5
      {f:987.77, t:0.75, d:0.14, type:"square",   v:0.09}, // B5
      {f:1046.50,t:0.92, d:0.55, type:"square",   v:0.11}, // C6 final
      {f:523.25, t:0.92, d:0.55, type:"triangle", v:0.11}, // C5 harmonia
      {f:659.25, t:0.92, d:0.55, type:"triangle", v:0.10}, // E5 harmonia
      {f:783.99, t:0.92, d:0.55, type:"triangle", v:0.10}  // G5 harmonia
    ];
    fanfare.forEach(n=> playTone(n.f, n.t, n.d, n.type, n.v));
  },

  // Game Over / Perda de fase
  lose: ()=>{
    playTone(392.00, 0.00, 0.18, "sawtooth", 0.09, 369.99);
    playTone(349.23, 0.19, 0.18, "sawtooth", 0.09, 329.63);
    playTone(311.13, 0.38, 0.18, "sawtooth", 0.09, 293.66);
    playTone(261.63, 0.57, 0.42, "sawtooth", 0.10, 196.00);
  }
};

/* =========================================================
   ACESSIBILIDADE: locução por voz com fila de prioridades
========================================================= */
const PR = { CRITICAL:1, RESULT:2, ORDER:3, DELIVERY:4, INTERACTION:5, INGREDIENT:6, GUIDANCE:7, INFO:8 };
const INTERRUPT_THRESHOLD = PR.DELIVERY;

let narratorQueue = [];
let narratorSpeaking = false;
let narratorCurrentPriority = null;

function speakNow(text, priority){
  narratorSpeaking = true;
  narratorCurrentPriority = priority;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "pt-BR";
  u.rate = 1.02;
  u.onend = u.onerror = ()=>{
    narratorSpeaking = false;
    narratorCurrentPriority = null;
    if(narratorQueue.length){
      narratorQueue.sort((a,b)=>a.priority-b.priority);
      const next = narratorQueue.shift();
      speakNow(next.text, next.priority);
    }
  };
  window.speechSynthesis.speak(u);
}

function narratorSpeak(text, priority, skipIfBusy){
  if(!G.a11y.narrator || !("speechSynthesis" in window)) return;
  priority = priority || PR.INFO;
  if(!narratorSpeaking){
    speakNow(text, priority);
    return;
  }
  const currentIsSecondary = narratorCurrentPriority === null || narratorCurrentPriority > INTERRUPT_THRESHOLD;
  if(priority <= INTERRUPT_THRESHOLD && currentIsSecondary){
    window.speechSynthesis.cancel();
    narratorQueue = narratorQueue.filter(m=>m.priority <= INTERRUPT_THRESHOLD);
    speakNow(text, priority);
    return;
  }
  if(skipIfBusy) return;
  narratorQueue.push({text,priority});
}

function announce(text, priority, skipIfBusy){
  narratorSpeak(text, priority, skipIfBusy);
}

function announceSeq(lines, priority){
  lines.forEach(line => announce(line, priority));
}
