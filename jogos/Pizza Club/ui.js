"use strict";
/* ============================================================
   ui.js
   Animações das telas, menus, tutorial, configurações, personalizar, conquistas, acessórios e navegação por setas.
============================================================ */

/* =========================================================
   ANIMAÇÕES: abertura (tela inicial + seleção) e vitória final
   Loop único de UI: só desenha quando a tela correspondente está ativa.
========================================================= */
function uiRnd(a,b){ return a+Math.random()*(b-a); }
function uiClamp(v){ return v<0?0:(v>1?1:v); }
function uiEaseOut(p){ return 1-Math.pow(1-p,3); }
function uiBounce(p){
  const n=7.5625,d=2.75;
  if(p<1/d) return n*p*p;
  if(p<2/d){ p-=1.5/d; return n*p*p+.75; }
  if(p<2.5/d){ p-=2.25/d; return n*p*p+.9375; }
  p-=2.625/d; return n*p*p+.984375;
}
function uiHash(a,b){
  let h=(a*374761393+b*668265263)|0;
  h=(h^(h>>>13))*1274126177|0;
  return ((h^(h>>>16))>>>0)/4294967295;
}
function uiSparkle(g,x,y,u,col){
  g.fillStyle=col;
  g.fillRect(x-u,y-u*3,u*2,u*6);
  g.fillRect(x-u*3,y-u,u*6,u*2);
  g.fillStyle="#ffffff";
  g.fillRect(x-u,y-u,u*2,u*2);
}

/* ---------- letras do título "Pizza Club" ondulando ---------- */
try{
  const h=document.querySelector("#screen-start h1.title");
  if(h){
    let n=0;
    const wrap=(node)=>{
      Array.from(node.childNodes).forEach(ch=>{
        if(ch.nodeType===3){
          const frag=document.createDocumentFragment();
          Array.from(ch.textContent).forEach(c=>{
            if(c===" "){ frag.appendChild(document.createTextNode(" ")); return; }
            const sp=document.createElement("span");
            sp.className="ltr"; sp.textContent=c;
            sp.style.animationDelay=(n++*0.09)+"s";
            frag.appendChild(sp);
          });
          node.replaceChild(frag,ch);
        } else if(ch.nodeType===1){ wrap(ch); }
      });
    };
    wrap(h);
  }
}catch(e){}

/* ---------- TELA INICIAL: ingredientes caindo + funcionários andando ---------- */
const startCv=$("start-anim");
const startG=startCv.getContext("2d");
const SA={items:[],walkers:[],ready:false,last:0};
function initStartAnim(){
  SA.items=[];
  for(let i=0;i<18;i++){
    SA.items.push({
      kind:i%4, x:uiRnd(20,940), y:uiRnd(-40,600), vy:uiRnd(.35,.9),
      sway:uiRnd(4,16), ph:uiRnd(0,6.28), s:(i%8===0)?56:40, u:Math.random()<.5?3:4
    });
  }
  SA.walkers=[
    {type:"male",   x:140,  dir:"right", speed:1.5, lane:510, carry:true,  off:0},
    {type:"female", x:820,  dir:"left",  speed:1.2, lane:532, carry:false, off:2}
  ];
  SA.ready=true;
}
function drawStartAnim(now){
  const g=startG;
  const dt=Math.min(50,now-(SA.last||now))/16.67; SA.last=now;
  g.clearRect(0,0,960,600);
  g.imageSmoothingEnabled=false;
  SA.items.forEach(it=>{
    it.y+=it.vy*dt; it.ph+=0.02*dt;
    if(it.y>620){ it.y=-40; it.x=uiRnd(20,940); }
    const x=Math.round(it.x+Math.sin(it.ph)*it.sway), y=Math.round(it.y);
    if(it.kind===0){
      g.save(); g.translate(x,y); g.rotate(it.ph*0.7);
      g.drawImage(PIZZA_FULL,-it.s/2,-it.s/2,it.s,it.s);
      g.restore();
    } else if(it.kind===1){
      uiSparkle(g,x,y,it.u,(Math.floor(now/220+it.ph*5)%2)?"#ffd34a":"#fff2a8");
    } else if(it.kind===2){
      // calabresa
      for(let dy=-2;dy<=2;dy++) for(let dx=-2;dx<=2;dx++){
        const d=dx*dx+dy*dy; if(d>6) continue;
        g.fillStyle = d>3 ? "#4a1410" : "#b8322c";
        g.fillRect(x+dx*4,y+dy*4,4,4);
      }
    } else {
      // azeitona
      g.fillStyle="#34361a"; g.fillRect(x-8,y-4,16,12);
      g.fillStyle="#b9bc4a"; g.fillRect(x-4,y,8,4);
    }
  });
  SA.walkers.forEach(w=>{
    w.x+=w.speed*(w.dir==="right"?1:-1)*dt;
    if(w.x>1040) w.dir="left";
    if(w.x<-80) w.dir="right";
  });
  SA.walkers.slice().sort((a,b)=>a.lane-b.lane).forEach(w=>{
    drawChibiSprite(g,w.x,w.lane,4,w.type,w.dir,now/170+1+w.off,w.carry);
  });
}

/* ---------- SELEÇÃO: o personagem sob o mouse pula e comemora ---------- */
function drawCharCards(now){
  [["card-male","male"],["card-female","female"]].forEach((pair,i)=>{
    const card=$(pair[0]);
    const cv=card.querySelector("canvas");
    if(!cv) return;
    const c=cv.getContext("2d");
    c.imageSmoothingEnabled=false;
    c.clearRect(0,0,cv.width,cv.height);
    const active=card.matches(":hover") || card.classList.contains("selected");
    const jump=active ? Math.abs(Math.sin(now/170+i))*9 : 0;
    const idleBob=active ? 0 : (Math.floor(now/450+i)%2);
    const gy=cv.height*0.86;
    // sombra no chão (encolhe quando o personagem sobe)
    c.fillStyle="rgba(26,15,8,0.35)";
    const sw=Math.round(76-jump*2);
    c.fillRect(Math.round(cv.width/2-sw/2),Math.round(gy-4),sw,8);
    drawChibiSprite(c,cv.width/2,gy-jump-idleBob,5.2,pair[1],"down",active?now/130+1:0,false,{cheer:active,noShadow:true});
  });
}

/* ---------- VITÓRIA: cena em pixel art (inspirada em "YOU WIN!" / "VICTORY ACHIEVED") ---------- */
const FONT5={
  "A":[".###.","#...#","#...#","#####","#...#","#...#","#...#"],
  "I":["#####","..#..","..#..","..#..","..#..","..#..","#####"],
  "O":[".###.","#...#","#...#","#...#","#...#","#...#",".###."],
  "R":["####.","#...#","#...#","####.","#.#..","#..#.","#...#"],
  "T":["#####","..#..","..#..","..#..","..#..","..#..","..#.."],
  "V":["#...#","#...#","#...#","#...#","#...#",".#.#.","..#.."],
  "!":["..#..","..#..","..#..","..#..","..#..",".....","..#.."],
  "Ó":["...#.",".###.","#...#","#...#","#...#","#...#","#...#",".###."]
};
function uiPixText(g,str,cx,y,u,face,shadow,outline){
  const gw=6, total=str.length*gw-1, x0=Math.round(cx-total*u/2);
  const paint=(ox,oy,col)=>{
    g.fillStyle=col;
    for(let i=0;i<str.length;i++){
      let rows=FONT5[str[i]]; if(!rows) continue;
      if(rows.length===7) rows=[".....",...rows];
      for(let r=0;r<8;r++) for(let c=0;c<5;c++){
        if(rows[r][c]==="#") g.fillRect(x0+(i*gw+c)*u+ox,y+r*u+oy,u,u);
      }
    }
  };
  const o=Math.max(2,u>>1);
  paint(u,u,shadow);
  [[-o,-o],[0,-o],[o,-o],[-o,0],[o,0],[-o,o],[0,o],[o,o]].forEach(d=>paint(d[0],d[1],outline));
  paint(0,0,face);
}
function uiGrassBlock(g,x,y,w,h){
  const cell=8;
  for(let cy=y+24;cy<y+h;cy+=cell){
    for(let cx=x;cx<x+w;cx+=cell){
      const r=uiHash((cx/cell)|0,(cy/cell)|0);
      g.fillStyle= r<.16 ? "#7a3a24" : (r<.42 ? "#55291d" : "#3b2018");
      g.fillRect(cx,cy,Math.min(cell,x+w-cx),Math.min(cell,y+h-cy));
    }
  }
  if(h>=100){ g.fillStyle="#1a1530"; g.fillRect(x+16,y+56,w-32,h-56); }
  for(let cx=x;cx<x+w;cx+=cell){
    const r=uiHash((cx/cell)|0,((y/cell)|0)+7), r2=uiHash((cx/cell)|0,((y/cell)|0)+19);
    g.fillStyle="#3fae4a"; g.fillRect(cx,y,Math.min(cell,x+w-cx),16);
    g.fillStyle="#6fd05a"; g.fillRect(cx,y,Math.min(cell,x+w-cx),4);
    if(r<.45){ g.fillStyle="#a6e05a"; g.fillRect(cx+((r2*5)|0)*1,y+4+((r*6)|0)*1,4,4); }
    if(r2<.3){ g.fillStyle="#2f9a46"; g.fillRect(cx+2,y+10,4,4); }
    g.fillStyle="#2b8a74"; g.fillRect(cx,y+16,Math.min(cell,x+w-cx),8);
    if(r2>.55){ g.fillStyle="#3aa08a"; g.fillRect(cx+2,y+18,4,4); }
  }
}
function uiTrophy(g,cx,top,U){
  const x0=cx-9*U;
  const T=(x,y,w,h,c)=>{ g.fillStyle=c; g.fillRect(x0+x*U,top+y*U,w*U,h*U); };
  const K="#1a0f08", Y="#ffc61a", L="#ffe27a", D="#e0980c";
  // alças
  T(0,2,4,5,K); T(1,3,2,3,Y);
  T(14,2,4,5,K); T(15,3,2,3,Y);
  // taça (contorno + miolo)
  T(2,0,14,1,K);
  T(2,1,1,4,K); T(15,1,1,4,K);
  T(3,1,12,4,Y); T(3,1,2,4,L); T(13,1,2,4,D);
  T(3,5,1,2,K); T(14,5,1,2,K);
  T(4,5,10,2,Y); T(4,5,2,2,L); T(12,5,2,2,D);
  T(4,7,1,2,K); T(13,7,1,2,K);
  T(5,7,8,2,Y); T(5,7,2,2,L); T(11,7,2,2,D);
  T(5,9,8,1,K);
  T(6,9,6,1,D);
  T(5,10,8,1,K);
  // brilho
  T(5,2,1,3,"#ffffff");
  // haste
  T(7,10,4,4,K); T(8,10,2,4,Y); T(8,10,1,4,L);
  // base
  T(4,14,10,5,K); T(5,14,8,2,D); T(5,14,8,1,L); T(5,16,8,1,"#e8508a"); T(5,17,8,1,"#1fa8d4");
}
const VIC={t0:0,last:0,conf:[],fw:[],nextFw:0,stars:[]};
const VIC_COLS=["#e8343a","#ffd34a","#58c868","#1fa8d4","#e8508a","#ffffff","#f0a030"];
const vicCv=$("victory-canvas");
const vg=vicCv.getContext("2d");
for(let i=0;i<70;i++) VIC.stars.push({x:uiRnd(18,940),y:uiRnd(18,300),s:Math.random()<.3?4:2,ph:uiRnd(0,6.28)});
function newConfetti(initial){
  return {x:uiRnd(0,960),y:initial?uiRnd(-600,0):uiRnd(-40,-5),vx:uiRnd(-.6,.6),vy:uiRnd(1.2,3.2),
          s:Math.random()<.5?6:8,col:VIC_COLS[(Math.random()*VIC_COLS.length)|0],ph:uiRnd(0,6.28)};
}
function startVictory(){
  VIC.t0=performance.now(); VIC.last=0; VIC.nextFw=700; VIC.fw=[]; VIC.conf=[];
  for(let i=0;i<110;i++) VIC.conf.push(newConfetti(true));
}
function vicBurst(){
  const x=uiRnd(150,810), y=uiRnd(80,260), col=VIC_COLS[(Math.random()*VIC_COLS.length)|0], N=26;
  for(let i=0;i<N;i++){
    const a=i/N*Math.PI*2, sp=uiRnd(1.6,3.4);
    VIC.fw.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:70,col:col});
  }
}
function drawVictory(now){
  const t=Math.max(0,now-VIC.t0);
  const dt=Math.min(50,now-(VIC.last||now))/16.67; VIC.last=now;
  const g=vg;
  g.imageSmoothingEnabled=false;
  g.globalAlpha=1;
  g.fillStyle="#171332"; g.fillRect(0,0,960,600);
  // estrelas
  VIC.stars.forEach(s=>{
    g.globalAlpha=.35+.65*Math.abs(Math.sin(t/600+s.ph));
    g.fillStyle="#ffffff"; g.fillRect(s.x,s.y,s.s,s.s);
  });
  g.globalAlpha=1;
  // fogos de artifício
  if(t>VIC.nextFw){ vicBurst(); VIC.nextFw=t+uiRnd(500,1100); }
  VIC.fw=VIC.fw.filter(p=>p.life>0);
  VIC.fw.forEach(p=>{
    p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=0.05*dt; p.life-=dt;
    g.globalAlpha=Math.max(0,p.life/70);
    g.fillStyle=p.col; g.fillRect(Math.round(p.x),Math.round(p.y),4,4);
  });
  g.globalAlpha=1;
  // plataformas de grama (sobem da base)
  const offG=(1-uiEaseOut(uiClamp(t/800)))*220;
  const offB=(1-uiEaseOut(uiClamp((t-150)/800)))*220;
  const offA=(1-uiEaseOut(uiClamp((t-300)/800)))*220;
  uiGrassBlock(g,360,Math.round(330+offA),240,70);
  uiGrassBlock(g,248,Math.round(390+offB),464,70);
  uiGrassBlock(g,0,Math.round(450+offG),960,150);
  // pizza girando no degrau B
  if(t>900){
    const bob=Math.sin(t/300)*4;
    g.drawImage(PIZZA_FULL,316,Math.round(390+offB-70+bob),64,64);
  }
  // funcionário(a) escolhido(a) no topo: cai, aterrissa e pula comemorando
  if(t>700){
    const fall=-(1-uiBounce(uiClamp((t-700)/900)))*280;
    const jumping=t>1600;
    const j=jumping ? Math.abs(Math.sin((t-1600)/300))*30 : 0;
    const gy=Math.round(330+offA+fall-j);
    const sw=Math.round(64-j*0.8);
    g.fillStyle="rgba(0,0,0,.35)";
    g.fillRect(480-(sw>>1),Math.round(330+offA)-4,sw,8);
    drawChibiSprite(g,480,gy,6,G.character,"down",jumping?t/130+1:0,false,{cheer:t>1500,noShadow:true});
    if(PLAYER.name && t>1500){   // nome do funcionário na plataforma
      g.save(); g.textAlign="center"; g.textBaseline="middle"; g.font="bold 22px monospace"; g.lineJoin="round";
      g.lineWidth=5; g.strokeStyle="#10091f"; g.strokeText(PLAYER.name,480,Math.round(330+offA)+34);
      g.fillStyle="#ffd34a"; g.fillText(PLAYER.name,480,Math.round(330+offA)+34); g.restore();
    }
  }
  // companheiro(a) no degrau B
  if(t>1000){
    const other=G.character==="male"?"female":"male";
    const fall=-(1-uiBounce(uiClamp((t-1000)/800)))*220;
    const jumping=t>1800;
    const j=jumping ? Math.abs(Math.sin((t-1800)/300+1.4))*24 : 0;
    const gy=Math.round(390+offB+fall-j);
    const sw=Math.round(52-j*0.8);
    g.fillStyle="rgba(0,0,0,.35)";
    g.fillRect(650-(sw>>1),Math.round(390+offB)-4,sw,8);
    drawChibiSprite(g,650,gy,5,other,"down",jumping?t/140+3:0,false,{cheer:t>1700,noShadow:true,noCustom:true});
  }
  // troféu flutuando
  if(t>1300){
    const rise=(1-uiEaseOut(uiClamp((t-1300)/900)))*200;
    const ty=Math.round(94+rise+Math.sin(t/380)*5);
    uiTrophy(g,480,ty,5);
    const on=(i)=>Math.sin(t/260+i*2.1)>-0.2;
    if(on(0)) uiSparkle(g,410,ty+22,3,"#ffd34a");
    if(on(1)) uiSparkle(g,556,ty+60,3,"#ffffff");
    if(on(2)) uiSparkle(g,420,ty+84,2,"#ffe27a");
    if(on(3)) uiSparkle(g,548,ty+14,2,"#ffd34a");
  }
  // título
  {
    const drop=(1-uiBounce(uiClamp(t/900)))*-130;
    const face=(Math.floor(t/450)%2)?"#a7e83e":"#8fd12f";
    uiPixText(g,"VITÓRIA!",480,Math.round(22+drop),8,face,"#e8508a","#10091f");
  }
  // confete (na frente de tudo)
  VIC.conf.forEach((c,i)=>{
    c.y+=c.vy*dt; c.x+=c.vx*dt+Math.sin(t/300+c.ph)*0.4;
    if(c.y>610){ VIC.conf[i]=newConfetti(false); return; }
    g.fillStyle=c.col;
    const w=(Math.floor(t/150+c.ph)%2)?c.s:(c.s>>1);
    g.fillRect(Math.round(c.x),Math.round(c.y),w,c.s);
  });
  // moldura neon azul/rosa/verde
  g.fillStyle="#1fa8d4";
  g.fillRect(10,10,940,6); g.fillRect(10,584,940,6); g.fillRect(10,10,6,580); g.fillRect(944,10,6,580);
  g.fillStyle="#7fc12a";
  g.fillRect(22,22,916,2); g.fillRect(22,576,916,2); g.fillRect(22,22,2,556); g.fillRect(936,22,2,556);
  g.fillStyle="#e8508a";
  [[10,10],[938,10],[10,578],[938,578]].forEach(c=>g.fillRect(c[0],c[1],12,12));
}

/* ---------- loop único das animações de interface ---------- */
function uiLoop(now){
  requestAnimationFrame(uiLoop);
  if(G.state==="START"){
    if(!SA.ready) initStartAnim();
    drawStartAnim(now);
  } else if(G.state==="CHAR_SELECT"){
    SA.last=0;
    drawCharCards(now);
  } else if(G.state==="COMPLETE"){
    drawVictory(now);
  } else if(G.state==="CUSTOM"){
    drawCustomPreview(now);
  } else {
    SA.last=0;
  }
}
requestAnimationFrame(uiLoop);

/* =========================================================
   AUDIO TOGGLE
========================================================= */
$("audio-toggle").addEventListener("click",()=>{
  G.soundOn = !G.soundOn;
  $("audio-toggle").textContent = (G.soundOn ? "🔊 Som: ON" : "🔇 Som: OFF");
  if(G.soundOn && G.state !== "COMPLETE"){
    ensureAudio();
  } else {
    stopBGM();
  }
});

// Inicia a música ambiente assim que o usuário interagir pela primeira vez (requisito dos navegadores)
["pointerdown","keydown","touchstart"].forEach(evt=>{
  window.addEventListener(evt, ()=>ensureAudio(), { once:true, passive:true });
});

/* =========================================================
   MENU INICIAL • TUTORIAL • CONFIGURAÇÕES • PERSONALIZAR  (novo)
   Estados novos: TUTORIAL, SETTINGS, CUSTOM (a tela inicial continua sendo "START")
========================================================= */
screens.tutorial = $("screen-tutorial");
screens.settings = $("screen-settings");
screens.custom   = $("screen-custom");

function showMenu(){
  G.state="START";
  hideAllOverlays();
  showScreen("start");
  const b=$("menu-start"); if(b) b.focus({preventScroll:true});
}
function startFromMenu(){
  if(!G.tutorialSeen){ openTutorial("start"); return; }   // tutorial só aparece automaticamente na primeira vez
  goCharSelect();
}

/* ---------- tutorial ---------- */
function openTutorial(from){
  G.state="TUTORIAL"; G.tutFrom=from; G.tutorialSeen=true;
  hideAllOverlays();
  showScreen("tutorial");
  $("btn-tut-ok").textContent = from==="settings" ? "← Voltar" : "Entendi! Jogar ▶";
  $("btn-tut-ok").focus({preventScroll:true});
  announceSeq([
    "Como jogar.",
    "Use as setas ou W, A, S e D para andar. Quando um cliente sentar, chegue perto da mesa e pressione E para anotar o pedido.",
    "Vá até a cozinha, no canto inferior direito, monte o pedido e clique em Pronto. Depois leve a pizza até a mesa e pegue o dinheiro.",
    "Faça a meta de dinheiro antes do tempo acabar. Pressione Enter para continuar."
  ], PR.ORDER);
}
$("btn-tut-ok").addEventListener("click",()=>{
  SFX.click();
  if(G.tutFrom==="settings"){ openSettings(); return; }
  goCharSelect();
});
$("btn-tut-back").addEventListener("click",()=>{ SFX.click(); showMenu(); });

/* ---------- configurações: acessibilidade ---------- */
const CB_LABELS={none:"Normal",protan:"Protanopia",deutan:"Deuteranopia",tritan:"Tritanopia",achro:"Acromatopsia"};
const stageEl=$("stage");
function applyA11y(){
  const cb=CB_LABELS[PREFS.cb]?PREFS.cb:"none";
  const parts=[];
  if(cb!=="none") parts.push("url(#cbf-"+cb+")");
  if(PREFS.contrast) parts.push("contrast(1.3) saturate(1.15)");
  stageEl.style.filter=parts.join(" ");
  stageEl.classList.toggle("bigtext",!!PREFS.bigtext);
  stageEl.classList.toggle("nomotion",!!PREFS.motion);
  $("cfg-cb").value=cb;
  [["contrast","btn-cfg-contrast","Alto contraste"],["bigtext","btn-cfg-bigtext","Texto maior"],["motion","btn-cfg-motion","Reduzir movimento"]].forEach(([k,id,nome])=>{
    const b=$(id), on=!!PREFS[k];
    b.textContent=on?"Ligado ✓":"Desligado";
    b.setAttribute("aria-pressed",on?"true":"false");
    b.setAttribute("aria-label",nome+": "+(on?"ligado":"desligado"));
  });
  if(typeof fitShop==="function") fitShop();
}
function openSettings(){
  G.state="SETTINGS";
  hideAllOverlays();
  showScreen("settings");
  applyA11y();
  $("cfg-music").focus({preventScroll:true});
  announce("Configurações. Aqui você ajusta volume, modo de daltonismo, alto contraste, texto maior, redução de movimento e locução por voz. Use Tab para navegar entre os controles. Pressione Escape para voltar ao menu.", PR.ORDER);
}
$("cfg-cb").addEventListener("change",()=>{ PREFS.cb=$("cfg-cb").value; applyA11y(); savePrefs(); SFX.click(); announce("Modo de daltonismo: "+CB_LABELS[PREFS.cb], PR.ORDER); });
[["contrast","btn-cfg-contrast","Alto contraste"],["bigtext","btn-cfg-bigtext","Texto maior"],["motion","btn-cfg-motion","Reduzir movimento"]].forEach(([k,id,nome])=>{
  $(id).addEventListener("click",()=>{ PREFS[k]=!PREFS[k]; applyA11y(); savePrefs(); SFX.click(); announce(nome+(PREFS[k]?" ligado":" desligado"), PR.ORDER); });
});
$("btn-cfg-reset").addEventListener("click",()=>{ SFX.click(); PREFS.cb="none"; PREFS.contrast=false; PREFS.bigtext=false; PREFS.motion=false; applyA11y(); savePrefs(); });
$("btn-cfg-tut").addEventListener("click",()=>{ SFX.click(); openTutorial("settings"); });
$("btn-cfg-back").addEventListener("click",()=>{ SFX.click(); showMenu(); });

/* ---------- personalizar funcionário ---------- */
const CZ_ROWS=[
  {key:"cap",   label:"BONÉ",    pal:["#d62828","#2b6fb3","#2f9e44","#f08a3c","#7950f2","#e8508a","#f1f3f5","#212529"]},
  {key:"shirt", label:"CAMISA",  pal:["#e03131","#1c7ed6","#2f9e44","#f59f00","#7048e8","#e64980","#f1f3f5","#343a40"]},
  {key:"apron", label:"AVENTAL", pal:["#343a40","#c92a2a","#1c7ed6","#2f9e44","#f08a3c","#862e9c","#f1f3f5","#8c5230"]},
  {key:"pants", label:"CALÇA",   pal:["#2b5b9e","#212529","#5c3d2e","#495057","#5c7a2f","#862e9c","#b8a070","#e9ecef"]},
  {key:"skin",  label:"PELE",    pal:["#f7cbb0","#ffe0c8","#ecc08a","#d49a62","#b0733f","#8d5524","#5c3a21"]},
  {key:"hair",  label:"CABELO",  pal:["#6e4223","#1a1a1a","#a8652e","#e0b050","#b8321f","#d86aa8","#3b6fd0","#c9c9c9"]}
];
function refreshCustomUI(){
  savePrefs();
  document.querySelectorAll("#cz-rows .cz-sw").forEach(b=>{
    const row=CZ_ROWS.find(r=>r.key===b.dataset.key);
    b.classList.toggle("sel", (CUSTOM[row.key]||row.pal[0])===b.dataset.col);
  });
}
function buildCustomUI(){
  const box=$("cz-rows"); box.innerHTML="";
  CZ_ROWS.forEach(row=>{
    const line=document.createElement("div"); line.className="cz-row";
    const lb=document.createElement("div"); lb.className="cz-label"; lb.textContent=row.label; line.appendChild(lb);
    row.pal.forEach((col,i)=>{
      const b=document.createElement("button");
      b.type="button"; b.className="cz-sw"; b.style.background=col;
      b.dataset.key=row.key; b.dataset.col=col;
      b.setAttribute("aria-label",row.label+", cor "+(i+1));
      b.addEventListener("click",()=>{ CUSTOM[row.key]= i===0 ? null : col; SFX.click(); refreshCustomUI(); });   // 1ª cor = original
      line.appendChild(b);
    });
    box.appendChild(line);
  });
  refreshCustomUI();
}
function openCustom(){
  G.state="CUSTOM";
  hideAllOverlays();
  showScreen("custom");
  buildAccUI();   // atualiza cadeados conforme as conquistas
  refreshCustomUI();
  announce("Personalizar funcionário. Escolha as cores do boné, da camisa, do avental, da calça, da pele e do cabelo, os acessórios (você pode combinar vários) e digite o nome do funcionário. Pressione Escape para voltar ao menu.", PR.ORDER);
}
function randomizeCustom(){
  CZ_ROWS.forEach(row=>{ const i=(Math.random()*row.pal.length)|0; CUSTOM[row.key]= i===0 ? null : row.pal[i]; });
  { CUSTOM.acc=["glasses","mustache","bow","chef"].filter(()=>Math.random()<0.35); refreshAccUI(); }
  SFX.click(); refreshCustomUI();
}
function resetCustom(){
  CZ_ROWS.forEach(row=>{ CUSTOM[row.key]=null; });
  CUSTOM.acc=[]; refreshAccUI();
  SFX.click(); refreshCustomUI();
}
$("btn-cz-random").addEventListener("click",randomizeCustom);
$("btn-cz-reset").addEventListener("click",resetCustom);
$("btn-cz-turn").addEventListener("click",()=>{ CZV.dir=(CZV.dir+1)%4; SFX.click(); });
$("btn-cz-back").addEventListener("click",()=>{ SFX.click(); showMenu(); });

const czCv=$("cz-preview"), czG=czCv.getContext("2d");
const CZV={dir:0}, CZ_DIRS=["down","right","up","left"];
function drawCustomPreview(now){
  const g=czG, W=czCv.width, H=czCv.height;
  g.imageSmoothingEnabled=false;
  for(let x=0;x<W;x+=28) for(let y=0;y<H;y+=28){
    g.fillStyle=(((x/28)+(y/28))%2===0) ? "#e5ac7e" : "#cc8d60";
    g.fillRect(x,y,28,28);
  }
  const dir=CZ_DIRS[CZV.dir], wf=Math.floor(now/160)+1;   // anda no lugar
  drawChibiSprite(g,Math.round(W*0.27),H-44,6,"male",dir,wf,false);
  drawChibiSprite(g,Math.round(W*0.73),H-44,6,"female",dir,wf,false);
  g.font="bold 12px monospace"; g.textAlign="center"; g.textBaseline="alphabetic";
  [[W*0.27,"FUNCIONÁRIO"],[W*0.73,"FUNCIONÁRIA"]].forEach(p=>{
    g.fillStyle="#1a0f08"; g.fillText(p[1],p[0]+1,H-13);
    g.fillStyle="#fff2d6"; g.fillText(p[1],p[0],H-14);
  });
}
buildCustomUI();

/* ---------- ligações do menu ---------- */
$("menu-start").addEventListener("click",()=>{ SFX.click(); startFromMenu(); });
$("menu-settings").addEventListener("click",()=>{ SFX.click(); openSettings(); });
$("menu-custom").addEventListener("click",()=>{ SFX.click(); openCustom(); });
$("btn-cs-back").addEventListener("click",()=>{ SFX.click(); showMenu(); });
document.querySelectorAll("#start-menu .menu-btn").forEach(b=>{
  b.addEventListener("mouseenter",()=>b.focus({preventScroll:true}));
});

/* teclado: devolve true quando a tecla foi tratada pelo menu */
function menuKeyHandler(e,k){
  const st=G.state;
  if(st==="START"){
    if(e.repeat) return true;
    const btns=Array.from(document.querySelectorAll("#start-menu .menu-btn"));
    const i=btns.indexOf(document.activeElement);
    if(k==="arrowdown"||k==="s"){ e.preventDefault(); btns[i<0?0:(i+1)%btns.length].focus(); SFX.click(); return true; }
    if(k==="arrowup"||k==="w"){ e.preventDefault(); btns[i<=0?btns.length-1:i-1].focus(); SFX.click(); return true; }
    if(k==="enter"||k===" "||k==="e"){ e.preventDefault(); (i<0?btns[0]:btns[i]).click(); return true; }
    return true;   // qualquer outra tecla não faz nada no menu
  }
  if(st==="TUTORIAL"){
    if(k==="escape"){ showMenu(); return true; }
    if(k==="enter"||k===" "||k==="e"){
      const a=document.activeElement;
      if(a && a.tagName==="BUTTON"){ if(k==="e"){ e.preventDefault(); a.click(); } return true; }   // Enter/Espaço já clicam no botão focado
      e.preventDefault(); $("btn-tut-ok").click(); return true;
    }
    return true;
  }
  if(st==="DETAIL_CHOICE"){ if(k==="escape"){ goCharSelect(); } return true; }
  if(st==="SETTINGS"||st==="CUSTOM"||st==="ACHIEVEMENTS"){
    if(k==="escape"){ showMenu(); return true; }
    return true;   // setas continuam funcionando no controle deslizante
  }
  if(st==="CHAR_SELECT" && k==="escape"){ showMenu(); return true; }
  return false;
}

$("menu-start").focus({preventScroll:true});

/* =========================================================
   CONQUISTAS (novo) — valem enquanto a página estiver aberta (sem save)
========================================================= */
screens.achievements = $("screen-achievements");
const ACH_LIST=[
  {id:"first",   e:"🍕", n:"Primeira entrega", d:"Entregue seu primeiro pedido certo."},
  {id:"streak5", e:"🎯", n:"Sem errar",        d:"Entregue 5 pedidos certos seguidos."},
  {id:"rich",    e:"💰", n:"Bolso cheio",      d:"Tenha $100 na carteira."},
  {id:"phase",   e:"✅", n:"Fase concluída",   d:"Passe de fase pela primeira vez."},
  {id:"perfect", e:"❤️", n:"Perfeição",        d:"Termine uma fase sem perder nenhuma tentativa."},
  {id:"rush",    e:"🔥", n:"Hora do rush",     d:"Entregue um pedido durante o rush."},
  {id:"shopper", e:"🛍️", n:"Cliente VIP",      d:"Compre uma melhoria na loja."},
  {id:"boss",    e:"🧑‍🍳", n:"Patrão",           d:"Contrate o ajudante."},
  {id:"champ",   e:"🏆", n:"Pizzaiolo campeão",d:"Complete todas as fases."},
  {id:"brave",   e:"💀", n:"Corajoso",         d:"Comece uma partida no modo difícil."}
];
const ACH_DONE={};
const achQueue=[]; let achBusy=false;
function achShowNext(){
  if(achBusy || !achQueue.length) return;
  achBusy=true;
  const a=achQueue.shift(), t=$("ach-toast");
  t.querySelector(".te").textContent=a.e; t.querySelector(".tn").textContent=a.n;
  t.classList.add("show");
  SFX.buy();
  if(a.r) t.querySelector(".tn").textContent = a.n+"  •  🎁 "+rewardName(a.r);
  announce("Conquista desbloqueada: "+a.n+". "+a.d+(a.r ? " Novo item liberado em Personalizar: "+rewardName(a.r)+"." : ""), PR.DELIVERY);
  setTimeout(()=>{ t.classList.remove("show"); setTimeout(()=>{ achBusy=false; achShowNext(); },350); },2800);
}
function unlockAch(id){
  if(ACH_DONE[id]) return;
  const a=ACH_LIST.find(x=>x.id===id); if(!a) return;
  ACH_DONE[id]=true; saveAch(); achQueue.push(a); achShowNext();
}
/* eventos enviados pelo jogo */
function achEvent(ev,x){
  switch(ev){
    case "deliver":
      G.streak=(G.streak||0)+1;
      unlockAch("first");
      if(G.streak>=5) unlockAch("streak5");
      if(G.streak>=15) unlockAch("streak15");
      if(G.rushLeft>0) unlockAch("rush");
      break;
    case "wrong": G.streak=0; G.lostAny=true; break;
    case "money":
      if(G.money>=100) unlockAch("rich");
      if(G.money>=300) unlockAch("rich2");
      if(G.giga && G.money>=500) unlockAch("gigarich");
      break;
    case "phaseWin":
      unlockAch("phase");
      if(G.attempts===G.maxAttempts) unlockAch("perfect");
      if(G.score>=2*PHASES[G.phase].minimumScore) unlockAch("double");
      if(G.giga && G.phase>=3) unlockAch("giga3");
      break;
    case "upgrade":
      unlockAch("shopper");
      if(SHOP.some(it=>it.type==="up" && G.up[it.id]>=it.max)) unlockAch("maxup");
      break;
    case "hire": unlockAch("boss"); if(G.giga && (G.emp.n||0)>=5) unlockAch("gigastaff"); break;
    case "gameWin": unlockAch("champ"); break;
    case "hardWin": unlockAch("hardwin"); break;
    case "hardStart": unlockAch("brave"); break;
    case "gigaStart": unlockAch("gigastart"); break;
    case "gigaWin": unlockAch("gigawin"); if(!G.lostAny) unlockAch("gigaperfect"); break;
    case "critic": unlockAch("critic"); break;
    case "elder": unlockAch("elder"); break;
    case "kids": unlockAch("kids"); break;
    case "bakePerfect": unlockAch("ponto"); ACH_STATS.perfect++; saveAchStats(); if(ACH_STATS.perfect>=10) unlockAch("pizzaiolo"); break;
    case "burnt": unlockAch("queimou"); break;
    case "collect":   // dinheiro recolhido: contadores que valem para todas as partidas
      ACH_STATS.orders++;
      if(x && x.drive){ ACH_STATS.drive++; unlockAch("drive"); if(ACH_STATS.drive>=10) unlockAch("drive10"); }
      saveAchStats();
      if(ACH_STATS.orders>=50) unlockAch("vet");
      if(ACH_STATS.orders>=200) unlockAch("lenda");
      break;
  }
}
function openAchievements(){
  G.state="ACHIEVEMENTS";
  hideAllOverlays();
  showScreen("achievements");
  const grid=$("ach-grid"); grid.innerHTML=""; grid.className = ACH_LIST.length>10 ? "many" : "";
  let n=0;
  ACH_LIST.forEach(a=>{
    const done=!!ACH_DONE[a.id]; if(done) n++;
    const c=document.createElement("div"); c.className="ach-card"+(done?" done":""); c.tabIndex=-1; c.setAttribute("role","listitem"); if(!grid.children.length) c.id="ach-first";
    c.setAttribute("aria-label",a.n+". "+a.d+(a.r?" Recompensa: "+rewardName(a.r)+".":"")+" "+(done?"Desbloqueada.":"Bloqueada."));
    c.addEventListener("focus",()=>{ announce(c.getAttribute("aria-label"), PR.INFO, true); });
    c.addEventListener("click",()=>{ c.focus(); announce(c.getAttribute("aria-label"), PR.INFO, true); });
    c.innerHTML="<div class='ae'>"+a.e+"</div><div class='an'>"+a.n+"</div><div class='ad'>"+a.d+"</div>"+(a.r?"<div class='ar'>🎁 "+rewardName(a.r)+"</div>":"")+"<div class='as'>"+(done?"✔ DESBLOQUEADA":"🔒 BLOQUEADA")+"</div>";
    grid.appendChild(c);
  });
  $("ach-title").textContent="🏆 Conquistas  "+n+"/"+ACH_LIST.length;
  grid.scrollTop=0;
  const first=grid.querySelector(".ach-card"); if(first) first.focus({preventScroll:true});
  announce("Conquistas. Você tem "+n+" de "+ACH_LIST.length+". Use as setas para passar de uma conquista para outra, e Escape para voltar ao menu.", PR.ORDER);
}
$("menu-ach").addEventListener("click",()=>{ SFX.click(); openAchievements(); });
$("btn-ach-back").addEventListener("click",()=>{ SFX.click(); showMenu(); });

/* =========================================================
   ACESSÓRIOS • NOME DO FUNCIONÁRIO • VOLUMES  (novo)
   Nome e volumes ficam salvos no navegador (localStorage).
========================================================= */
const PREF_KEY="pizzaclub_prefs";
const PREFS={ music:100, sfx:100, song:"auto", name:"", custom:{}, acc:[], narrator:false, cb:"none", contrast:false, bigtext:false, motion:false };
let PREFS_RAW={};        // o que estava salvo no navegador (lido uma única vez, aplicado no fim do script)
var PREFS_READY=false;   // só grava depois de restaurar tudo, para não sobrescrever o save com valores padrão
function cleanName(s){ return String(s||"").replace(/[\u0000-\u001f<>]/g,"").replace(/\s+/g," ").trim().slice(0,12); }
function savePrefs(){
  if(!PREFS_READY) return;
  PREFS.custom={}; Object.keys(CUSTOM).forEach(k=>{ if(k!=="acc" && typeof CUSTOM[k]==="string") PREFS.custom[k]=CUSTOM[k]; });
  PREFS.acc=CUSTOM.acc.slice();
  PREFS.narrator=!!G.a11y.narrator;
  try{ localStorage.setItem(PREF_KEY,JSON.stringify(PREFS)); }catch(e){}
}
try{
  const p=JSON.parse(localStorage.getItem(PREF_KEY)||"{}")||{};
  PREFS_RAW=p;
  if(typeof p.music==="number") PREFS.music=Math.max(0,Math.min(100,Math.round(p.music)));
  if(typeof p.sfx==="number")   PREFS.sfx=Math.max(0,Math.min(100,Math.round(p.sfx)));
  if(typeof p.name==="string")  PREFS.name=cleanName(p.name);
  if(typeof p.song==="string" && (p.song==="auto"||MUS_SONGS[p.song])) PREFS.song=p.song;
  if(typeof p.cb==="string" && /^(none|protan|deutan|tritan|achro)$/.test(p.cb)) PREFS.cb=p.cb;
  PREFS.contrast=p.contrast===true; PREFS.bigtext=p.bigtext===true; PREFS.motion=p.motion===true;
}catch(e){}

/* ---------- volumes (música e efeitos) ---------- */
function applyVolume(kind,pct){
  pct=Math.max(0,Math.min(100,Math.round(pct)));
  PREFS[kind]=pct;
  VOL[kind]=Math.pow(pct/100,2);   // curva quadrática: soa mais natural que a linear
  $("cfg-"+kind).value=pct;
  $("cfg-"+kind+"-val").textContent=pct+"%";
}
["music","sfx"].forEach(k=>{
  const el=$("cfg-"+k);
  el.addEventListener("input",()=>{ applyVolume(k,+el.value); savePrefs(); });
  if(k==="sfx") el.addEventListener("change",()=>SFX.click());   // toca um efeito de amostra no novo volume
  applyVolume(k,PREFS[k]);
});

/* ---------- música: escolher trilha (automática ou específica) ---------- */
(function(){
  const sel=$("cfg-song");
  sel.innerHTML='<option value="auto">🎲 Automática (por fase/situação)</option>'+MUS_ORDER.map(id=>'<option value="'+id+'">'+MUS_SONGS[id].em+" "+MUS_SONGS[id].nm+'</option>').join("");
  sel.value=PREFS.song;
  sel.addEventListener("change",()=>{ PREFS.song=sel.value; MUS.skip=null; savePrefs(); SFX.click(); musTick();
    announce(PREFS.song==="auto" ? "Música automática: muda por fase e situação." : "Música: "+MUS_SONGS[PREFS.song].nm, PR.INFO, true); });
  $("btn-cfg-next").addEventListener("click",()=>{ SFX.click(); musNext(); });
  window.addEventListener("keydown",e=>{
    if((e.key==="n"||e.key==="N")&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^(INPUT|SELECT|TEXTAREA)$/.test((e.target&&e.target.tagName)||"")) musNext();
  });
})();

/* ---------- nome do funcionário ---------- */
const czName=$("cz-name");
PLAYER.name=PREFS.name; czName.value=PLAYER.name;
czName.addEventListener("input",()=>{ PLAYER.name=cleanName(czName.value); PREFS.name=PLAYER.name; savePrefs(); });
czName.addEventListener("keydown",(e)=>{ if(e.key==="Enter"){ e.preventDefault(); czName.blur(); SFX.click(); } });
czName.addEventListener("blur",()=>{ czName.value=PLAYER.name; });

/* ---------- acessórios ---------- */
const ACC_OPTS=[
  {k:null,       l:"🚫 Nenhum", n:"nenhum acessório"},
  {k:"glasses",  l:"👓 Óculos", n:"óculos"},
  {k:"mustache", l:"🥸 Bigode", n:"bigode"},
  {k:"bow",      l:"🎀 Laço",   n:"laço"},
  {k:"chef",     l:"👨‍🍳 Touca",  n:"touca de chef"}
];
function refreshAccUI(){
  savePrefs();
  document.querySelectorAll("#cz-acc .cz-opt").forEach(b=>{
    const on=b.dataset.acc ? CUSTOM.acc.indexOf(b.dataset.acc)>=0 : CUSTOM.acc.length===0;
    b.classList.toggle("sel",on); b.setAttribute("aria-pressed",on?"true":"false");
  });
}
function buildAccUI(){
  const box=$("cz-acc"); box.innerHTML="";
  const lb=document.createElement("div"); lb.className="cz-label"; lb.textContent="ACESSÓRIO"; lb.style.paddingTop="6px"; box.appendChild(lb);
  const wrap=document.createElement("div"); wrap.className="cz-opts"; box.appendChild(wrap);
  ACC_OPTS.forEach(o=>{
    const b=document.createElement("button");
    b.type="button"; b.className="cz-opt"; b.textContent=o.l; b.dataset.acc=o.k||"";
    if(o.ach){   // itens de conquista: só o ícone (compacto), nome na dica
      b.classList.add("ico"); b.textContent=o.l.split(" ")[0]; b.title=o.nm;
      if(!ACH_DONE[o.ach]){ b.classList.add("locked"); b.title="🔒 "+o.nm; b.setAttribute("aria-disabled","true"); }
    }
    b.setAttribute("aria-label","Acessório: "+o.n);
    b.addEventListener("click",()=>{
      if(o.ach && !ACH_DONE[o.ach]){ showAccHint(o); return; }   // item ainda bloqueado
      let msg;
      if(!o.k){ CUSTOM.acc=[]; msg="Todos os acessórios removidos."; }
      else{
        const i=CUSTOM.acc.indexOf(o.k);
        if(i>=0){ CUSTOM.acc.splice(i,1); msg=o.n+" removido."; } else {
          if(o.grp) CUSTOM.acc=CUSTOM.acc.filter(k=>{ const q=ACC_OPTS.find(x=>x.k===k); return !(q && q.grp===o.grp); });   // um chapéu / um item de rosto por vez
          CUSTOM.acc.push(o.k); msg=o.n+" adicionado.";
        }
      }
      SFX.click(); refreshAccUI(); announce(msg.charAt(0).toUpperCase()+msg.slice(1), PR.INFO, true);
    });
    wrap.appendChild(b);
  });
  { const hint=document.createElement("div"); hint.className="cz-hint"; hint.id="cz-hint"; hint.setAttribute("aria-live","polite"); wrap.appendChild(hint); }
  refreshAccUI();
}
buildAccUI();

/* =========================================================
   RECOMPENSAS DE CONQUISTAS (novo)
   Cada conquista libera um acessório exclusivo em Personalizar.
   As conquistas agora ficam salvas no navegador (localStorage).
========================================================= */
ACH_LIST.push(
  {id:"hardwin", e:"👑", n:"Lenda do Difícil",  d:"Vença o modo difícil."},
);
const ACH_REWARD={ first:"headband", streak5:"monocle", rich:"goldapron", phase:"partyhat", perfect:"halo",
                   rush:"shades", shopper:"catears", boss:"tophat", champ:"laurel", brave:"eyepatch", hardwin:"crown" };
ACH_LIST.forEach(a=>{ a.r=ACH_REWARD[a.id]; });

/* ===== NOVAS CONQUISTAS (gerais, clientes especiais, modo giga e detalhado) ===== */
ACH_LIST.push(
  {id:"streak15", e:"⚡", n:"Imparável",             d:"Entregue 15 pedidos certos seguidos."},
  {id:"rich2",    e:"💎", n:"Magnata",               d:"Tenha $300 na carteira."},
  {id:"double",   e:"📈", n:"Meta dobrada",          d:"Termine uma fase com o dobro da meta."},
  {id:"maxup",    e:"⭐", n:"Tudo no máximo",        d:"Leve uma melhoria da loja ao nível máximo."},
  {id:"vet",      e:"🎖️", n:"Veterano",              d:"Recolha o dinheiro de 50 pedidos (todas as partidas)."},
  {id:"lenda",    e:"🍕", n:"Lenda da pizzaria",     d:"Recolha o dinheiro de 200 pedidos (todas as partidas)."},
  {id:"critic",   e:"📝", n:"Crítico conquistado",   d:"Sirva um crítico gastronômico e ganhe o pagamento 2x."},
  {id:"elder",    e:"👵", n:"Respeito aos mais velhos", d:"Sirva um cliente idoso e ganhe a gorjeta."},
  {id:"kids",     e:"🎈", n:"Turma completa",        d:"Atenda todas as crianças de uma turma."},
  {id:"ponto",    e:"🔥", n:"No ponto!",             d:"Tire uma pizza perfeita do forno no modo detalhado."},
  {id:"pizzaiolo",e:"👨‍🍳", n:"Pizzaiolo de verdade",  d:"Asse 10 pizzas perfeitas no modo detalhado (todas as partidas)."},
  {id:"queimou",  e:"💨", n:"Cheiro de queimado",    d:"Queime uma pizza no forno."},
  {id:"gigastart",e:"🚀", n:"Decolagem",             d:"Comece uma partida no modo giga."},
  {id:"drive",    e:"🚗", n:"Drive-thru!",           d:"Recolha o dinheiro de um pedido do drive-thru."},
  {id:"drive10",  e:"🏁", n:"Rei da pista",          d:"Recolha 10 pedidos do drive-thru (todas as partidas)."},
  {id:"gigastaff",e:"👥", n:"Time dos sonhos",       d:"Tenha os 5 ajudantes contratados no modo giga."},
  {id:"gigarich", e:"🤑", n:"Magnata do Giga",       d:"Tenha $500 na carteira no modo giga."},
  {id:"giga3",    e:"🛰️", n:"Meio caminho",          d:"Passe da fase 3 do modo giga."},
  {id:"gigawin",  e:"🌌", n:"Mestre do Giga",        d:"Vença o modo giga: complete as 5 fases."},
  {id:"gigaperfect", e:"💫", n:"Giga perfeito",      d:"Vença o modo giga sem perder nenhuma tentativa."}
);
Object.assign(ACH_REWARD,{ gigawin:"antenna", drive:"cap", gigaperfect:"visor", queimou:"horns" });
ACH_LIST.forEach(a=>{ a.r=ACH_REWARD[a.id]; });
/* contadores que valem para todas as partidas (salvos no navegador) */
const ACH_STATS={orders:0,drive:0,perfect:0};
function saveAchStats(){ try{ localStorage.setItem("pizzaclub_ach_stats",JSON.stringify(ACH_STATS)); }catch(e){} }
try{
  const ss=JSON.parse(localStorage.getItem("pizzaclub_ach_stats")||"{}");
  if(ss && typeof ss==="object") Object.keys(ACH_STATS).forEach(k=>{ if(typeof ss[k]==="number" && ss[k]>=0) ACH_STATS[k]=Math.floor(ss[k]); });
}catch(e){}
const ACH_KEY="pizzaclub_ach";
function saveAch(){ try{ localStorage.setItem(ACH_KEY,JSON.stringify(ACH_DONE)); }catch(e){} }
try{
  const sv=JSON.parse(localStorage.getItem(ACH_KEY)||"{}");
  if(sv && typeof sv==="object") Object.keys(sv).forEach(k=>{ if(sv[k]) ACH_DONE[k]=true; });
}catch(e){}

ACC_OPTS.find(o=>o.k==="glasses").grp="face";
ACC_OPTS.find(o=>o.k==="chef").grp="head";
ACC_OPTS.push(
  {k:"headband",  l:"🥋 Faixa na Testa",   n:"faixa na testa",   nm:"Faixa na Testa",   ach:"first",   grp:"head"},
  {k:"monocle",   l:"🧐 Monóculo",         n:"monóculo",         nm:"Monóculo",         ach:"streak5", grp:"face"},
  {k:"goldapron", l:"🥇 Avental Dourado",  n:"avental dourado",  nm:"Avental Dourado",  ach:"rich"},
  {k:"partyhat",  l:"🥳 Chapéu de Festa",  n:"chapéu de festa",  nm:"Chapéu de Festa",  ach:"phase",   grp:"head"},
  {k:"halo",      l:"😇 Auréola",          n:"auréola",          nm:"Auréola",          ach:"perfect", grp:"head"},
  {k:"shades",    l:"😎 Óculos Escuros",   n:"óculos escuros",   nm:"Óculos Escuros",   ach:"rush",    grp:"face"},
  {k:"catears",   l:"🐱 Orelhas de Gato",  n:"orelhas de gato",  nm:"Orelhas de Gato",  ach:"shopper", grp:"head"},
  {k:"tophat",    l:"🎩 Cartola",          n:"cartola",          nm:"Cartola",          ach:"boss",    grp:"head"},
  {k:"laurel",    l:"🌿 Coroa de Louros",  n:"coroa de louros",  nm:"Coroa de Louros",  ach:"champ",   grp:"head"},
  {k:"eyepatch",  l:"🏴‍☠️ Tapa-olho",       n:"tapa-olho",        nm:"Tapa-olho",        ach:"brave",   grp:"face"},
  {k:"crown",     l:"👑 Coroa Dourada",    n:"coroa dourada",    nm:"Coroa Dourada",    ach:"hardwin", grp:"head"},
  {k:"horns",     l:"😈 Chifrinhos",       n:"chifrinhos",       nm:"Chifrinhos",       ach:"queimou", grp:"head"},
  {k:"antenna",   l:"📡 Antena Espacial",  n:"antena espacial",  nm:"Antena Espacial",  ach:"gigawin", grp:"head"},
  {k:"cap",       l:"🧢 Boné de Entregador", n:"boné de entregador", nm:"Boné de Entregador", ach:"drive", grp:"head"},
  {k:"visor",     l:"🥽 Visor Futurista",  n:"visor futurista",  nm:"Visor Futurista",  ach:"gigaperfect", grp:"face"}
);
function rewardName(k){ const o=ACC_OPTS.find(x=>x.k===k); return o ? o.nm : k; }
function showAccHint(o){
  const a=ACH_LIST.find(x=>x.id===o.ach);
  const txt="🔒 "+o.nm+" — conquista \""+(a?a.n:"?")+"\": "+(a?a.d:"");
  const h=$("cz-hint"); if(h) h.textContent=txt;
  announce("Bloqueado. Para liberar "+o.n+", ganhe a conquista "+(a?a.n:"")+". "+(a?a.d:""), PR.INFO, true);
}

buildAccUI();   // reconstrói a lista de acessórios com os itens novos e cadeados

/* ---------- restaura o que ficou salvo: acessibilidade, personalização e locução ---------- */
(function restorePrefs(){
  const p=PREFS_RAW||{};
  applyA11y();
  if(p.custom && typeof p.custom==="object"){
    CZ_ROWS.forEach(row=>{ const c=p.custom[row.key]; if(typeof c==="string" && row.pal.indexOf(c)>0) CUSTOM[row.key]=c; });   // só cores válidas da paleta
  }
  if(Array.isArray(p.acc)){
    const seen={};
    CUSTOM.acc=p.acc.filter(k=>{
      const o=ACC_OPTS.find(x=>x.k===k);
      if(!o || !o.k || seen[k]) return false;
      if(o.ach && !ACH_DONE[o.ach]) return false;                                                          // item de conquista ainda bloqueado
      if(o.grp){ const dup=Object.keys(seen).some(x=>(ACC_OPTS.find(q=>q.k===x)||{}).grp===o.grp); if(dup) return false; }   // um por grupo
      seen[k]=1; return true;
    });
  }
  if(p.narrator===true) G.a11y.narrator=true;
  refreshNarratorButton();
  refreshCustomUI(); refreshAccUI();
  PREFS_READY=true;
})();
$("btn-cfg-narr").addEventListener("click",()=>{ SFX.click(); setNarrator(!G.a11y.narrator); });


/* =========================================================
   CONTROLES ESTILO FLIPERAMA / VIDEOGAME
   Setas (ou WASD / direcional do controle) passam pelas opções uma a uma; Enter / Espaço / A escolhem;
   Backspace / X / B voltam. Vale em todos os menus e na cozinha. Durante o jogo: Espaço / Enter / A também atendem (como o E).
========================================================= */
const NAVX={active:!("ontouchstart" in window),idx:0,scope:null,t:0,itemsT:0,items:[],rep:{},prev:{},padKeys:{},hasPad:false};
const NAV_SEL='button,select,input,.char-card,.ach-card,[role="button"]';
const NAV_PREF={START:"menu-start",TUTORIAL:"btn-tut-ok",LOSE:"btn-retry",PHASE_COMPLETE:"btn-pc-continue",COMPLETE:"btn-play-again",HARD_END:"btn-he-retry",ACHIEVEMENTS:"ach-first",DETAIL_CHOICE:"btn-mode-std"};
const NAV_BACK=["btn-cfg-back","btn-cz-back","btn-ach-back","btn-tut-back","btn-cs-back","btn-mode-back","btn-back-service","btn-he-menu"];
(function(){
  const cur=document.createElement("div"); cur.id="nav-cursor"; document.body.appendChild(cur);
  const hint=document.createElement("div"); hint.id="nav-hint"; document.body.appendChild(hint);
  document.querySelectorAll(".char-card").forEach(e=>{ if(!e.hasAttribute("tabindex")) e.setAttribute("tabindex","0"); });
})();
function navScope(){
  if(G.paused||PizzaCalibracao.aberta) return null;
  const st=G.state;
  if(st==="KITCHEN") return $("kitchen-ui");
  if(st==="PLAYING") return null;
  const a=document.querySelectorAll("#stage .screen.active");
  return a.length ? a[a.length-1] : null;
}
function navItems(sc){
  if(!sc) return [];
  const out=[];
  sc.querySelectorAll(NAV_SEL).forEach(el=>{
    if(el.disabled || el.type==="hidden") return;
    const r=el.getBoundingClientRect(); if(r.width<4||r.height<4) return;
    const cs=getComputedStyle(el); if(cs.visibility==="hidden"||cs.display==="none") return;
    out.push(el);
  });
  return out.sort((a,b)=>{ const ra=a.getBoundingClientRect(), rb=b.getBoundingClientRect(); return (Math.round(ra.top/14)-Math.round(rb.top/14)) || (ra.left-rb.left); });
}
function navReveal(el){
  for(let p=el.parentElement;p&&p!==document.body;p=p.parentElement){
    const cs=getComputedStyle(p);
    if(/(auto|scroll)/.test(cs.overflowY) && p.scrollHeight>p.clientHeight+2){
      const pr=p.getBoundingClientRect(), r=el.getBoundingClientRect();
      if(r.top<pr.top+4) p.scrollTop-=(pr.top+4-r.top); else if(r.bottom>pr.bottom-4) p.scrollTop+=(r.bottom-(pr.bottom-4));
      break;
    }
  }
}
function navFocus(el,quiet){
  if(!el) return;
  try{ el.focus({preventScroll:true}); }catch(err){}
  navReveal(el);
  if(el.id==="card-male") setCharSelectIndex(0); else if(el.id==="card-female") setCharSelectIndex(1);
  if(!quiet) SFX.click();
}
function navPick(items,cur,dir){
  const rc=cur.getBoundingClientRect(), cx=rc.left+rc.width/2, cy=rc.top+rc.height/2, vert=(dir==="up"||dir==="down");
  const rows=[];
  for(const el of items){
    if(el===cur) continue;
    const r=el.getBoundingClientRect(), dx=r.left+r.width/2-cx, dy=r.top+r.height/2-cy;
    const main=dir==="up"?-dy:dir==="down"?dy:dir==="left"?-dx:dx, cross=vert?Math.abs(dx):Math.abs(dy);
    rows.push({el,main,cross});
  }
  if(!rows.length) return null;
  // vertical: visita a linha mais próxima, uma por vez; horizontal: vizinho mais próximo na mesma linha
  const pickFrom=(list,prim)=>{
    if(vert){ const m=Math.min(...list.map(o=>o.main*prim)); const row=list.filter(o=>o.main*prim<=m+10); return row.sort((a,b)=>a.cross-b.cross)[0]; }
    return list.sort((a,b)=>(a.main*prim+a.cross*3)-(b.main*prim+b.cross*3))[0];
  };
  const ahead=rows.filter(o=>o.main>6 && (vert || o.cross<=Math.max(14,rc.height*.6)));
  if(ahead.length){ const o=pickFrom(ahead,1); return o&&o.el; }
  // fim da fila: volta para o começo (a outra ponta)
  const back=rows.filter(o=>o.main<-6 && (vert || o.cross<=Math.max(14,rc.height*.6)));
  if(back.length){ const o=pickFrom(back,1); return o&&o.el; }
  return null;
}
function navCycleSelect(sel,d){
  const n=sel.options.length; if(!n) return;
  let i=sel.selectedIndex;
  for(let k=0;k<n;k++){ i=(i+d+n)%n; if(!sel.options[i].disabled) break; }
  sel.selectedIndex=i; sel.dispatchEvent(new Event("input",{bubbles:true})); sel.dispatchEvent(new Event("change",{bubbles:true}));
}
const NAV_GRIDS={
  "screen-charselect":[["card-male","card-female"],["btn-mode"],["btn-cs-back"]],
  "screen-detail":[["btn-mode-std","btn-mode-det"],["btn-mode-back"]]
};
const NAV_ROWSEL={};
function navGrid(sc,dir){   // grade fixa: ↑↓ trocam de fileira (sem dar a volta), ←→ trocam de opção na fileira
  const rows=NAV_GRIDS[sc.id]; if(!rows) return false;
  const vis=rows.map(r=>r.map(id=>$(id)).filter(el=>el && !el.disabled && el.getBoundingClientRect().width>=4)).filter(r=>r.length);
  if(!vis.length) return false;
  const ae=document.activeElement; const ri=vis.findIndex(r=>r.indexOf(ae)>=0);
  if(ri<0){ navFocus(vis[0][0]); return true; }
  const row=vis[ri], ci=row.indexOf(ae);
  if(dir==="left"||dir==="right"){
    if(row.length>1) navFocus(row[(ci+(dir==="left"?-1:1)+row.length)%row.length]);
    return true;
  }
  const nr=ri+(dir==="down"?1:-1);
  if(nr<0||nr>=vis.length) return true;          // chegou na ponta: fica onde está
  NAV_ROWSEL[sc.id+":"+ri]=ae;
  const tr=vis[nr], mem=NAV_ROWSEL[sc.id+":"+nr];
  navFocus(tr.indexOf(mem)>=0 ? mem : tr[Math.min(ci,tr.length-1)]);
  return true;
}
function navDir(sc,dir){
  if(navGrid(sc,dir)) return;
  const items=navItems(sc);
  if(!items.length){ const g=sc.querySelector("#ach-grid"); if(g&&(dir==="up"||dir==="down")) g.scrollBy(0,dir==="down"?60:-60); return; }
  const ae=document.activeElement, cur=items.indexOf(ae)>=0 ? ae : null;
  if(!cur){ navFocus(items[Math.min(NAVX.idx,items.length-1)]); return; }
  if(dir==="left"||dir==="right"){
    const d=dir==="left"?-1:1;
    if(cur.tagName==="SELECT"){ navCycleSelect(cur,d); SFX.click(); return; }
    if(cur.tagName==="INPUT" && cur.type==="range"){
      const st=+cur.step||1, mn=+cur.min||0, mx=cur.max===""?100:+cur.max;
      cur.value=Math.max(mn,Math.min(mx,(+cur.value)+d*st));
      cur.dispatchEvent(new Event("input",{bubbles:true})); cur.dispatchEvent(new Event("change",{bubbles:true})); SFX.click(); return;
    }
  }
  const nx=navPick(items,cur,dir);
  if(nx){ navFocus(nx); NAVX.idx=items.indexOf(nx); }
}
function navActivate(sc){
  const items=navItems(sc); if(!items.length) return;
  const ae=document.activeElement, cur=items.indexOf(ae)>=0 ? ae : items[Math.min(NAVX.idx,items.length-1)];
  if(cur.tagName==="SELECT"){ navCycleSelect(cur,1); SFX.click(); return; }
  if(cur.tagName==="INPUT" && cur.type==="range") return;
  if(cur.tagName==="INPUT"){ cur.focus(); return; }
  NAVX.idx=items.indexOf(cur); cur.click();
}
function navBack(sc){
  for(const id of NAV_BACK){ const b=$(id); if(b && sc.contains(b) && !b.disabled && b.getBoundingClientRect().width>0){ SFX.click(); b.click(); return true; } }
  return false;
}
window.addEventListener("keydown",(e)=>{
  if(PizzaCalibracao.aberta || !e.key || e.ctrlKey || e.metaKey || e.altKey) return;
  const k=e.key.toLowerCase(), ae=document.activeElement;
  const typingText=!!ae && ((ae.tagName==="INPUT" && ae.type==="text") || ae.tagName==="TEXTAREA");
  const sc=navScope();
  const eat=()=>{ e.preventDefault(); e.stopImmediatePropagation(); ensureAudio(); NAVX.active=true; };
  if(!sc){                                                                       // jogando: Espaço / Enter / Z / J = atender (igual ao E)
    if(G.state==="PLAYING" && !G.paused && !typingText && (k===" "||k==="enter"||k==="z"||k==="j")){ eat(); if(!e.repeat) tryInteract(); }
    return;
  }
  if(typingText && k!=="arrowup" && k!=="arrowdown") return;                    // digitando o nome
  const dirs={arrowup:"up",w:"up",arrowdown:"down",s:"down",arrowleft:"left",a:"left",arrowright:"right",d:"right"};
  if(dirs[k]){
    eat();
    const now=performance.now(); if(e.repeat && now-NAVX.t<110) return; NAVX.t=now;
    navDir(sc,dirs[k]); return;
  }
  if(k===" "||k==="enter"||k==="e"||k==="z"||k==="j"){ eat(); if(!e.repeat) navActivate(sc); return; }
  if(k==="backspace"||k==="x"){ if(navBack(sc)){ eat(); } return; }
},true);
window.addEventListener("keyup",(e)=>{ if(e.key===" " && navScope()){ const ae=document.activeElement; if(!(ae&&ae.tagName==="INPUT"&&ae.type==="text")) e.preventDefault(); } },true);
window.addEventListener("mousemove",(e)=>{ if(Math.abs(e.movementX||0)+Math.abs(e.movementY||0)>2) NAVX.active=false; },{passive:true});
window.addEventListener("pointerdown",()=>{ NAVX.active=false; },true);

/* ---------- controle de videogame (Gamepad API) ---------- */
function navPad(now){ PizzaEntrada.frame(now); }
$("btn-pizza-calibrar").addEventListener("click",()=>{SFX.click();PizzaCalibracao.abrir();});
/* ---------- cursor + foco automático ---------- */
function navFrame(now){
  requestAnimationFrame(navFrame);
  try{ navPad(now); }catch(err){}
  const cur=$("nav-cursor"), hint=$("nav-hint");
  const sc=NAVX.active ? navScope() : null;
  if(!sc){ cur.style.display="none"; hint.style.display="none"; NAVX.scope=null; return; }
  if(sc!==NAVX.scope){ NAVX.scope=sc; NAVX.idx=0; NAVX.itemsT=0; NAVX.fresh=true; }
  if(now-NAVX.itemsT>100){ NAVX.itemsT=now; NAVX.items=navItems(sc); }
  const items=NAVX.items;
  if(!items.length){ cur.style.display="none"; return; }
  let el=document.activeElement;
  if(items.indexOf(el)<0){
    let target=items[Math.min(NAVX.idx,items.length-1)];
    if(NAVX.fresh){ const pid=NAV_PREF[G.state], pe=pid&&$(pid); if(pe && items.indexOf(pe)>=0) target=pe; }
    navFocus(target,true); el=target;
  }
  NAVX.fresh=false;
  NAVX.idx=Math.max(0,items.indexOf(el));
  const r=el.getBoundingClientRect();
  cur.style.display="block"; cur.style.left=(r.left-5)+"px"; cur.style.top=(r.top-5)+"px"; cur.style.width=(r.width+4)+"px"; cur.style.height=(r.height+4)+"px";
  if(PizzaPainel.perfilAtivo())hint.textContent="CONTROLES CALIBRADOS • CONFIGURAÇÕES PARA AJUSTAR";
  else hint.textContent=(NAVX.hasPad?"🎮  ":"")+"↑ ↓ ← →  MOVER   •   ENTER / ESPAÇO  ESCOLHER   •   BACKSPACE  VOLTAR";
  hint.style.display="block";
}
requestAnimationFrame(navFrame);

clearPizza();
