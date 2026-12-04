"use strict";
/* ============================================================
   entities.js
   Elementos do DOM, pixel art, sprites, clientes, gato, clima, mundo, pizza e geração de pedidos.
============================================================ */

/* =========================================================
   DOM refs
========================================================= */
const $ = (id)=>document.getElementById(id);
const screens = {
  start:$("screen-start"), charselect:$("screen-charselect"), shop:$("screen-shop"),
  detail:$("screen-detail"), phaseComplete:$("screen-phase-complete"), lose:$("screen-lose"), complete:$("screen-complete"), hardEnd:$("screen-hard-end")
};
const hud = $("hud");
const kitchenUI = $("kitchen-ui");
const canvas = $("game-canvas");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;
const pizzaCanvas = $("pizza-canvas");
const pctx = pizzaCanvas.getContext("2d");
pctx.imageSmoothingEnabled = false;

function showScreen(name){
  Object.values(screens).forEach(s=>s.classList.remove("active"));
  if(name) screens[name].classList.add("active");
}
function hideAllOverlays(){
  showScreen(null);
  hud.style.display="none";
  kitchenUI.classList.remove("active");
}

/* =========================================================
   PIXEL ART HELPERS & MOEDA DOURADA
========================================================= */
function mkCanvas(w,h){ const c=document.createElement("canvas"); c.width=w; c.height=h; return c; }
function R(g,x,y,w,h,col){ g.fillStyle=col; g.fillRect(x,y,w,h); }
function OR(g,x,y,w,h,fill,line,t){ t=t||3; line=line||"#1a0f08"; R(g,x-t,y-t,w+2*t,h+2*t,line); R(g,x,y,w,h,fill); }
const GFXN={nest:0};
function gfxShade(cv,k,str){str=str==null?1:str;
  const w=cv.width,h=cv.height,g=cv.getContext("2d"),im=g.getImageData(0,0,w,h),d=im.data,s=new Uint8ClampedArray(d);
  const op=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&s[(y*w+x)*4+3]>200;
  const ol=i=>s[i]<45&&s[i+1]<32&&s[i+2]<22;
  const ed=(x,y)=>!op(x,y)||ol((y*w+x)*4);
  const N=[[0,-k],[0,k],[-k,0],[k,0]];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=(y*w+x)*4;if(s[i+3]<200)continue;
    if(ol(i)){let j=-1;for(const[dx,dy]of N){const X=x+dx,Y=y+dy;if(op(X,Y)&&!ol((Y*w+X)*4)){j=(Y*w+X)*4;break;}}
      if(j>=0){d[i]=s[j]*.34+12;d[i+1]=s[j+1]*.34+7;d[i+2]=s[j+2]*.34+5;}
    }else{let a=0;
      if(ed(x,y-k))a+=26;else if(ed(x,y+k))a-=32;
      if(ed(x-k,y))a+=10;else if(ed(x+k,y))a-=16;
      if(a){a*=str;d[i]+=a;d[i+1]+=a;d[i+2]+=a*.8;}}
  }
  g.putImageData(im,0,0);
}
const SPC={};
function drawChibiSprite(context,cx,gy,scale,type,dir,wf,carry,opts){
  const A=arguments;if(GFXN.nest)return _drawChibiSprite_orig.apply(null,A);
  let k;try{k=[scale,type,dir,wf?Math.floor(wf)%4:0,carry?1:0,JSON.stringify(opts||0),JSON.stringify(CUSTOM)].join("|");}catch(e){return _drawChibiSprite_orig.apply(null,A);}
  let e=SPC[k];
  if(!e){if(Object.keys(SPC).length>400)for(const q in SPC)delete SPC[q];
    const w=Math.ceil(56*scale),h=Math.ceil(52*scale),ax=Math.round(w/2),ay=Math.round(h*.88),cv=mkCanvas(w,h);
    GFXN.nest++;try{_drawChibiSprite_orig(cv.getContext("2d"),ax,ay,scale,type,dir,wf,carry,opts);}finally{GFXN.nest--;}
    e=SPC[k]={cv,ax,ay};}
  context.drawImage(e.cv,Math.round(cx)-e.ax,Math.round(gy)-e.ay);
}
let CUTMP=null;
function cuSprite(g,c){
  if(GFXN.nest)return _cuSprite_orig(g,c);
  if(!CUTMP)CUTMP=mkCanvas(170,170);
  const tg=CUTMP.getContext("2d"),ox=c.x,oy=c.y;tg.clearRect(0,0,170,170);
  GFXN.nest++;c.x=85;c.y=140;
  try{_cuSprite_orig(tg,c);}finally{c.x=ox;c.y=oy;GFXN.nest--;}
  gfxShade(CUTMP,2,.45);g.drawImage(CUTMP,Math.round(ox)-85,Math.round(oy)-140);
}
function makeTableCanvas(i){const cv=_makeTableCanvas_orig(i);gfxShade(cv,3);return cv;}
let CNT=null,CNTK="";
function drawCounter(g){
  const k=g.canvas.width+"x"+g.canvas.height+JSON.stringify(COUNTER_RECT);
  if(CNTK!==k){CNTK=k;CNT=mkCanvas(g.canvas.width,g.canvas.height);_drawCounter_orig(CNT.getContext("2d"));gfxShade(CNT,3);}
  g.drawImage(CNT,0,0);
}
function gfxDecor(g,W,FT){
  // tapetes sob as mesas
  const th=(typeof TABLE_H==="number")?TABLE_H:60;
  const GI=(typeof GIGA!=="undefined"&&GIGA);
  TABLE_LIST.forEach(t=>{if(t.drive)return;const w=GI?136:128,h=GI?140:92,x=GI?t.x-38:Math.round(t.x+31-w/2),y=GI?t.y-16:Math.round(t.y+th/2+14-h/2);
    g.fillStyle="rgba(0,0,0,.18)";g.fillRect(x+3,y+4,w,h);
    g.fillStyle="#1a0f08";g.fillRect(x-2,y-2,w+4,h+4);g.fillStyle="#8f1c20";g.fillRect(x,y,w,h);
    g.fillStyle="#f1e3c4";g.fillRect(x+5,y+5,w-10,h-10);g.fillStyle="#b52a2e";g.fillRect(x+9,y+9,w-18,h-18);
    for(let i=0;i<w-18;i+=10){g.fillStyle=(i/10)%2?"#e2565b":"#7c171b";g.fillRect(x+9+i,y+9,5,3);g.fillRect(x+9+i,y+h-12,5,3);}
    for(let i=0;i<h-18;i+=10){g.fillStyle=(i/10)%2?"#e2565b":"#7c171b";g.fillRect(x+9,y+9+i,3,5);g.fillRect(x+w-12,y+9+i,3,5);}});
  // lustres pendentes
  const n=Math.max(3,Math.round(W/240));
  for(let i=0;i<n;i++){const x=Math.round((i+.5)*W/n);
    g.fillStyle="#1a0f08";g.fillRect(x-1,0,2,16);
    g.fillRect(x-12,16,24,3);g.fillRect(x-10,19,20,9);g.fillRect(x-7,28,14,2);
    g.fillStyle="#d62828";g.fillRect(x-11,17,22,2);g.fillRect(x-9,20,18,7);
    g.fillStyle="#f06a6a";g.fillRect(x-9,20,18,2);g.fillStyle="#ffe9a8";g.fillRect(x-5,28,10,2);
    g.fillStyle="rgba(255,225,150,.16)";g.fillRect(x-14,30,28,3);}
}

function makePizzaCanvas(st,N,board){const cv=_makePizzaCanvas_orig(st,N,board);try{if(cv&&cv.width>=40)gfxShade(cv,Math.max(2,Math.round(cv.width/42)));}catch(e){}return cv;}
function gfxBulbs(W){const a=[],cols=["#ff4d4d","#ffd43b","#5ad46a","#4dabf7","#ff922b"],seg=W/8;
  for(let x=10,i=0;x<W;x+=26,i++)a.push({x,y:127+Math.round(4*Math.abs(Math.sin(x/seg*Math.PI))),c:cols[i%5],p:i*1.7});return a;}
function gfxDecor2(g,W){
  // sombras no piso: mesas e balcão
  const th=(typeof TABLE_H==="number")?TABLE_H:60;
  TABLE_LIST.forEach(t=>{if(t.drive)return;g.fillStyle="rgba(30,10,0,.2)";g.fillRect(t.x-14,t.y+th+4,90,9);g.fillStyle="rgba(30,10,0,.14)";g.fillRect(t.x-8,t.y+th+13,78,5);});
  const c=COUNTER_RECT;g.fillStyle="rgba(30,10,0,.28)";g.fillRect(c.x-4,c.y+c.h+4,c.w+8,8);g.fillStyle="rgba(30,10,0,.15)";g.fillRect(c.x+4,c.y+c.h+12,c.w-8,6);
  // marcas de uso e manchas no piso
  const r=gfxRng(21);for(let i=0;i<70;i++){const x=r()*W|0,y=150+r()*400|0;g.fillStyle=r()<.5?"rgba(70,30,10,.10)":"rgba(255,235,200,.07)";g.fillRect(x,y,6+(r()*14|0),2);}
}
const GFXFX={dust:[],acc:0,last:0,bw:0,bulbs:[]};
function gfxFX(W,now){
  const dt=Math.min(.05,now-(GFXFX.last||now));GFXFX.last=now;
  const GI=(typeof GIGA!=="undefined"&&GIGA),sx=GI?588:388,ax=GI?1050:800;
  if(GFXFX.bw!==W){GFXFX.bw=W;GFXFX.bulbs=gfxBulbs(W);}
  ctx.save();ctx.globalCompositeOperation="lighter";
  // reflexo andando na geladeira
  ctx.save();ctx.beginPath();ctx.rect(48,46,98,92);ctx.clip();
  const q=((now*.16)%1)*230-70;ctx.fillStyle="rgba(190,230,255,.10)";
  ctx.beginPath();ctx.moveTo(q,40);ctx.lineTo(q+16,40);ctx.lineTo(q-34,140);ctx.lineTo(q-50,140);ctx.fill();ctx.restore();
  ctx.restore();
  // poeira dos passos
  try{if(player.walking){GFXFX.acc+=dt;if(GFXFX.acc>.09){GFXFX.acc=0;GFXFX.dust.push({x:player.x+player.w/2+(Math.random()-.5)*10,y:player.y+player.h-2,l:0});}}}catch(e){}
  ctx.save();ctx.fillStyle="#e8d2b0";
  GFXFX.dust=GFXFX.dust.filter(d=>{d.l+=dt;if(d.l>.5)return false;ctx.globalAlpha=.4*(1-d.l/.5);const z=2+Math.round(d.l*8);ctx.fillRect(Math.round(d.x-z/2),Math.round(d.y-d.l*18),z,z);return true;});
  ctx.restore();
}

const GCAT={map:[".d.d........","doood.......","dowooooookod","doooooooooKd","dddooooooood",".ddddddddd.."],
 pal:{d:"#1a0f08",o:"#f0952e",k:"#c46a14",K:"#c46a14",w:"#fff2d6"}};
function gfxCat(g){
  const x0=PLANT.x+PLANT.w+6,y0=PLANT.y+PLANT.h-14,now=performance.now()/1000,sc=3,br=Math.sin(now*1.6)>0?0:1;
  g.save();g.fillStyle="rgba(30,10,0,.25)";g.fillRect(x0-2,y0+6*sc-2,12*sc+6,5);
  GCAT.map.forEach((row,ry)=>{for(let cx=0;cx<12;cx++){const ch=row[cx]||".";if(ch===".")continue;
    g.fillStyle=GCAT.pal[ch]||"#f0952e";g.fillRect(x0+cx*sc,y0+ry*sc+((ry>=1&&ry<=3)?-br:0),sc,sc);}});
  g.fillStyle="#ff9db3";g.fillRect(x0+sc,y0+2*sc-br,sc,sc);
  g.font="bold 9px monospace";g.textAlign="center";
  for(let i=0;i<2;i++){const ph=(now*.35+i*.5)%1;g.globalAlpha=.85*(1-ph);g.fillStyle="#fff";g.fillText(i?"z":"Z",x0+4+ph*12,y0-4-ph*16);}
  g.restore();
}
function gfxClockFace(g){
  const cx=598,cy=110,r=11;
  for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const d=dx*dx+dy*dy;
    if(d<=r*r){g.fillStyle=d>(r-3)*(r-3)?"#1a0f08":(d>(r-5)*(r-5)?"#c8242a":"#fff2d6");g.fillRect(cx+dx,cy+dy,1,1);}}
  g.fillStyle="#1a0f08";for(let i=0;i<12;i++){const a=i*Math.PI/6;g.fillRect(cx+Math.round(Math.sin(a)*6.5),cy-Math.round(Math.cos(a)*6.5),1,1);}
}
function gfxFX2(now){
  const GI=(typeof GIGA!=="undefined"&&GIGA);
  ctx.save();
  if(!GI){const d=new Date(),sec=d.getSeconds()+d.getMilliseconds()/1000,mi=d.getMinutes()+sec/60,hr=(d.getHours()%12)+mi/60,cx=598,cy=110;
    const hand=(ang,len,col,w)=>{ctx.fillStyle=col;for(let t=0;t<=len;t++)ctx.fillRect(cx+Math.round(Math.sin(ang)*t),cy-Math.round(Math.cos(ang)*t),w,w);};
    hand(hr*Math.PI/6,4,"#1a0f08",2);hand(mi*Math.PI/30,7,"#1a0f08",1);hand(sec*Math.PI/30,8,"#d62828",1);}
  const c=COUNTER_RECT;ctx.globalCompositeOperation="lighter";
  const g=(now*.25)%1;if(g<.18){const a=Math.sin(g/.18*Math.PI);ctx.globalAlpha=.8*a;ctx.fillStyle="#fff";   // brilho da pizza
    const px=c.x+40,py=c.y-24,L=Math.round(2+a*4);ctx.fillRect(px-L,py,L*2+1,1);ctx.fillRect(px,py-L,1,L*2+1);}
  ctx.restore();
}
/* ===== GFX UPGRADE: texturas, iluminação, partículas ===== */
function gfxRng(seed){let a=seed;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function enhanceBG(){
  const W=BG.width,H=BG.height,g=BG.getContext("2d"),rnd=gfxRng(7),FT=WORLD.floorTop||140;
  gfxShade(BG,3);gfxDecor(g,W,FT);gfxDecor2(g,W);if(!(typeof GIGA!=="undefined"&&GIGA))gfxClockFace(g);  // grão de madeira / reboco
  for(let i=0;i<W*H/38;i++){const x=rnd()*W|0,y=rnd()*H|0;g.fillStyle=rnd()<.5?"rgba(0,0,0,.07)":"rgba(255,235,200,.07)";g.fillRect(x,y,1+(rnd()*2|0),1);}
  // rejunte escurecido + brilho nos ladrilhos do piso
  for(let y=FT;y<H;y+=40){g.fillStyle="rgba(40,15,5,.18)";g.fillRect(0,y,W,2);}
  for(let x=0;x<W;x+=40){g.fillStyle="rgba(40,15,5,.14)";g.fillRect(x,FT,2,H-FT);}
  for(let y=FT;y<H;y+=40)for(let x=0;x<W;x+=40){if(rnd()<.35){g.fillStyle="rgba(255,240,210,.09)";g.fillRect(x+4,y+4,14+(rnd()*10|0),3);}
    if(!(typeof GIGA!=="undefined"&&GIGA)&&rnd()<.25){g.fillStyle="rgba(60,25,10,.10)";g.fillRect(x+2,y+2,38,38);}}
  // reflexo suave do piso (gloss)
  const gl=g.createLinearGradient(0,FT,0,H);gl.addColorStop(0,"rgba(255,230,180,.10)");gl.addColorStop(.35,"rgba(255,230,180,0)");gl.addColorStop(1,"rgba(30,10,0,.16)");
  g.fillStyle=gl;g.fillRect(0,FT,W,H-FT);
  // sombra sob a parede + oclusão ambiente
  const sh=g.createLinearGradient(0,FT,0,FT+34);sh.addColorStop(0,"rgba(30,10,0,.3)");sh.addColorStop(1,"rgba(30,10,0,0)");g.fillStyle=sh;g.fillRect(0,FT,W,34);
  const wl=g.createLinearGradient(0,0,0,FT);wl.addColorStop(0,"rgba(255,220,160,.18)");wl.addColorStop(1,"rgba(60,20,5,.22)");g.fillStyle=wl;g.fillRect(0,0,W,FT);
}
const GFX={t:0,lights:null,key:"",parts:[]};
function gfxBuildLights(W,H){
  const c=mkCanvas(W,H),g=c.getContext("2d");
  g.fillStyle="rgba(24,10,40,.07)";g.fillRect(0,0,W,H);           // penumbra fria
  g.globalCompositeOperation="destination-out";                    // abre buracos de luz
  const n=Math.max(3,Math.round(W/240));
  for(let i=0;i<n;i++){const x=(i+.5)*W/n,y=H*.18;
    const r=g.createRadialGradient(x,y+20,6,x,y+60,W/n*.95);r.addColorStop(0,"rgba(0,0,0,.95)");r.addColorStop(1,"rgba(0,0,0,0)");
    g.fillStyle=r;g.fillRect(0,0,W,H);}
  const k=mkCanvas(W,H),kg=k.getContext("2d");                      // brilho quente aditivo
  for(let i=0;i<n;i++){const x=(i+.5)*W/n,y=H*.18;
    const r=kg.createRadialGradient(x,y+20,4,x,y+70,W/n*.9);r.addColorStop(0,"rgba(255,190,90,.08)");r.addColorStop(1,"rgba(255,140,40,0)");
    kg.fillStyle=r;kg.fillRect(0,0,W,H);}
  return {dark:c,warm:k};
}
function gfxOverlay(W,H){
  const key=W+"x"+H;
  if(GFX.key!==key){GFX.lights=gfxBuildLights(W,H);GFX.key=key;GFX.parts=[];
    for(let i=0;i<46;i++)GFX.parts.push({x:Math.random()*W,y:Math.random()*H,r:.6+Math.random()*1.6,s:4+Math.random()*10,p:Math.random()*6.3});}
  const now=performance.now()/1000,dt=Math.min(.05,now-(GFX.t||now));GFX.t=now;
  ctx.drawImage(GFX.lights.dark,0,0);
  ctx.save();ctx.globalCompositeOperation="lighter";
  ctx.globalAlpha=.9;   // cintilar das lâmpadas
  ctx.drawImage(GFX.lights.warm,0,0);ctx.restore();
  // poeira/partículas flutuando na luz
  ctx.save();
  for(const p of GFX.parts){p.y-=p.s*dt;p.x+=Math.sin(now*.8+p.p)*6*dt;if(p.y<-4){p.y=H+4;p.x=Math.random()*W;}
    ctx.globalAlpha=.25+.25*Math.sin(now*1.7+p.p);ctx.fillStyle="#ffe3a8";ctx.fillRect(p.x|0,p.y|0,p.r>1.2?2:1,p.r>1.2?2:1);}
  ctx.restore();
  try{const c=COUNTER_RECT;ctx.save();ctx.fillStyle="#fff";for(let i=0;i<4;i++){const ph=(now*.45+i/4)%1,z=3+Math.round(ph*5);ctx.globalAlpha=.2*(1-ph);ctx.fillRect(Math.round(c.x+28+Math.sin(ph*6+i*2)*6),Math.round(c.y-30-ph*28),z,z);}ctx.restore();}catch(e){}
  // vinheta suave
  const v=ctx.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,W*.62);v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,"rgba(15,5,0,.14)");
  ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
}

/* =========================================================
   CLIENTES ESPECIAIS
========================================================= */
const SPECIALS={
  critic:{tag:"⭐ CRÍTICO 2x",col:"#7950f2",pay:2,pat:0.6,spd:1,acc:"none",
    names:["Chef Gusto","Dona Helena","Sr. Bonelli","Crítico Rui"],
    st:{hair:"#1a1a1a",shirt:"#2b2b3a",pants:"#15151f"},
    greet:["Surpreenda-me! Quero:","Vou avaliar! Uma de:"],bye:["Aprovado!","Nota 10!"],
    msg:"⭐ Um crítico de pizza chegou! Paga o dobro, mas tem pouca paciência."},
  elder:{tag:"🧓 IDOSO +gorjeta",col:"#2b8a3e",pay:1.8,pat:1.6,spd:0.55,acc:"glasses",
    names:["Vovô Tonico","Vovó Rosa","Seu Zé","Dona Lia"],
    st:{hair:"#dcdcdc",shirt:"#8c6bb1",pants:"#5a4a3a"},shirts:["#8c6bb1","#6a9fb5","#b5886a","#7aa86a"],
    greet:["Meu filho, uma de:","Querido, quero:"],bye:["Deus abençoe!","Que delícia!"],
    msg:"🧓 Chegou um cliente idoso! Anda devagar, tem paciência e deixa gorjeta grande."},
  kids:{tag:"🎈 TURMA",col:"#e8508a",pay:1,pat:1,spd:1.15,acc:"none",
    greet:["Oba! Quero de:","Pizza de:"],bye:["Foi legal!","Tchau, tio!"],
    msg:"🎈 Chegou uma turma de crianças! Sirva todas para ganhar um bônus."}
};
function cuSpecialDeco(g,c,cx,y,by,s,INK){
  if(c.sp==="critic"){
    R(g,cx-10,y-68,20,5,INK); R(g,cx-9,y-67,18,4,"#c8242a"); R(g,cx-13,y-64,26,7,INK); R(g,cx-12,y-63,24,5,"#c8242a");
    R(g,cx-8,y-67,5,1,"#e8586a"); R(g,cx-1,y-70,3,3,INK);
    R(g,cx-8,y-50,7,2,INK); R(g,cx+1,y-50,7,2,INK);                           // sobrancelhas grossas
    const GD="#ffd34a"; R(g,cx+1,y-49,8,1,GD); R(g,cx+1,y-41,8,1,GD); R(g,cx+1,y-49,1,9,GD); R(g,cx+8,y-49,1,9,GD); R(g,cx+9,y-41,1,9,GD);  // monóculo
    R(g,cx-6,y-36,5,5,INK); R(g,cx+1,y-36,5,5,INK); R(g,cx-5,y-35,3,3,"#c8242a"); R(g,cx+2,y-35,3,3,"#c8242a"); R(g,cx-1,y-35,2,3,INK);   // gravata borboleta
  } else if(c.sp==="elder"){
    R(g,cx-8,y-50,6,2,"#f2f2f2"); R(g,cx+2,y-50,6,2,"#f2f2f2");               // sobrancelhas brancas
    if(!c.long){ R(g,cx-7,y-43,14,3,"#ececec"); R(g,cx-8,y-41,3,2,"#ececec"); R(g,cx+5,y-41,3,2,"#ececec"); }   // bigode
    else { R(g,cx-12,y-44,3,3,"#ffd34a"); R(g,cx+9,y-44,3,3,"#ffd34a"); }    // brincos
    if(!c.seated){ R(g,cx+15,by-24,3,24,"#8c5230"); R(g,cx+13,by-26,8,3,"#8c5230"); R(g,cx+15,by-24,1,24,"#b27642"); }   // bengala
  } else if(c.sp==="kids"){
    const col=c.accCol||"#e8508a";
    R(g,cx-2,y-77,4,3,"#ffd34a"); R(g,cx-3,y-74,6,3,col); R(g,cx-5,y-71,10,3,col); R(g,cx-7,y-68,14,3,col);
    R(g,cx-8,y-65,16,2,INK); R(g,cx-1,y-73,2,2,"#ffffff"); R(g,cx-3,y-70,2,2,"#ffffff"); R(g,cx+2,y-67,2,2,"#ffffff");
    R(g,cx-10,y-44,3,3,"#f2a090"); R(g,cx+7,y-44,3,3,"#f2a090");              // bochechas coradas
  }
}
function cuSpecialTag(g,c){
  const S=SPECIALS[c.sp]; if(!S) return;
  g.save(); g.font="bold 10px monospace"; g.textBaseline="alphabetic"; g.textAlign="left";
  const w=Math.ceil(g.measureText(S.tag).width)+10, h=15;
  const side=(c.seat&&c.seat.side<0)?1:-1;                                    // lado oposto ao da barra de paciência
  let x=Math.round(c.x+(side>0?15:-15-w)), y=Math.round(c.y-70);
  x=Math.max(4,Math.min(WORLD.w-w-4,x));
  g.fillStyle="#1a0f08"; g.fillRect(x-2,y-2,w+4,h+4); g.fillStyle=S.col; g.fillRect(x,y,w,h);
  g.fillStyle="#ffffff"; g.fillText(S.tag,x+5,y+11);
  g.restore();
}

/* =========================================================
   GATO PASSEANDO: dorme perto do vaso, acorda, anda pelos corredores livres, senta e volta
========================================================= */
const CAT={st:"sleep",x:0,y:0,dir:1,wf:0,t:0,wait:8,path:[],pose:"sit",last:0};
function catHome(){ return {x:PLANT.x+PLANT.w+24, y:PLANT.y+PLANT.h+2}; }
function catReset(){ CAT.st="sleep"; CAT.wait=20+Math.random()*15; CAT.path=[]; const h=catHome(); CAT.x=h.x; CAT.y=h.y; }
function catBlocked(x,y,m){ for(const o of serviceObstacles){ if(x>o.x-m&&x<o.x+o.w+m&&y>o.y-m&&y<o.y+o.h+m) return true; } return false; }
function catClear(a,b){ const d=Math.hypot(b.x-a.x,b.y-a.y), n=Math.ceil(d/6); for(let i=1;i<n;i++){ if(catBlocked(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n,9)) return false; } return true; }
/* grade de 16px: busca em largura a partir do gato; devolve o caminho até "to" (ou até uma célula livre aleatória) */
function catRoute(from,to){
  const CS=16, gw=Math.ceil(WORLD.w/CS), gh=Math.ceil(WORLD.h/CS), blk=new Uint8Array(gw*gh);
  for(let j=0;j<gh;j++) for(let i=0;i<gw;i++) blk[j*gw+i]=catBlocked(i*CS+CS/2,j*CS+CS/2,12)?1:0;
  const si=Math.min(gw-1,Math.max(0,Math.floor(from.x/CS))), sj=Math.min(gh-1,Math.max(0,Math.floor(from.y/CS)));
  const par=new Int32Array(gw*gh).fill(-2), dist=new Int32Array(gw*gh), q=[sj*gw+si]; par[q[0]]=-1;
  for(let h=0;h<q.length;h++){
    const cur=q[h], ci=cur%gw, cj=(cur/gw)|0;
    for(let dj=-1;dj<=1;dj++) for(let di=-1;di<=1;di++){
      if(!di&&!dj) continue; const ni=ci+di, nj=cj+dj; if(ni<0||nj<0||ni>=gw||nj>=gh) continue;
      const nx=nj*gw+ni; if(par[nx]!==-2||blk[nx]) continue;
      if(di&&dj&&(blk[cj*gw+ni]||blk[nj*gw+ci])) continue;                     // sem cortar quinas
      par[nx]=cur; dist[nx]=dist[cur]+1; q.push(nx);
    }
  }
  let goal=-1;
  if(to){ goal=Math.floor(to.y/CS)*gw+Math.floor(to.x/CS); if(par[goal]===-2){ let b=1e9; q.forEach(k=>{ const d=Math.hypot((k%gw)*CS-to.x,((k/gw)|0)*CS-to.y); if(d<b){ b=d; goal=k; } }); } }
  else { const c=q.filter(k=>dist[k]>=10&&dist[k]<=70); if(!c.length) return []; goal=c[(Math.random()*c.length)|0]; }
  const cells=[]; for(let k=goal;k>=0;k=par[k]) cells.push({x:(k%gw)*CS+CS/2,y:((k/gw)|0)*CS+CS/2}); cells.reverse();
  if(to) cells.push({x:to.x,y:to.y});
  const out=[]; let a={x:from.x,y:from.y}, i=0;                                 // alisa o caminho (só pontos de virada)
  while(i<cells.length){ let j=cells.length-1; while(j>i && !catClear(a,cells[j])) j--; out.push(cells[j]); a=cells[j]; i=j+1; }
  return out;
}
function catTick(now){
  const dt=Math.min(.1,CAT.last?now-CAT.last:0); CAT.last=now;
  if(G.state!=="PLAYING"||G.paused) return;
  if(PREFS.motion){ if(CAT.st!=="sleep") catReset(); return; }
  if(CAT.st==="sleep"){ CAT.wait-=dt; if(CAT.wait<=0){ const h=catHome(); CAT.x=h.x; CAT.y=h.y; CAT.path=catRoute(h,null); if(CAT.path.length){ CAT.st="wake"; CAT.t=2.5; CAT.pose="sit"; } else CAT.wait=10; } return; }
  if(CAT.st==="wake"){ CAT.t-=dt; if(CAT.t<=0) CAT.st="walk"; return; }
  if(CAT.st==="sit"){ CAT.t-=dt; CAT.wf+=dt*3; if(CAT.t<=0){ CAT.path=catRoute({x:CAT.x,y:CAT.y},catHome()); CAT.st="back"; } return; }
  const w=CAT.path[0];                                                            // walk / back
  if(!w){ if(CAT.st==="back"){ catReset(); CAT.wait=35+Math.random()*25; } else { CAT.st="sit"; CAT.t=4+Math.random()*5; CAT.pose=Math.random()<.5?"groom":"sit"; } return; }
  const dx=w.x-CAT.x, dy=w.y-CAT.y, d=Math.hypot(dx,dy), sp=64*dt;
  if(Math.abs(dx)>.5) CAT.dir=Math.sign(dx);
  CAT.wf+=dt*9;
  if(d<=sp){ CAT.x=w.x; CAT.y=w.y; CAT.path.shift(); } else { CAT.x+=dx/d*sp; CAT.y+=dy/d*sp; }
}
function catSortY(){ return CAT.st==="sleep" ? PLANT.y+PLANT.h+1 : CAT.y+1; }
function catDraw(g){
  if(CAT.st==="sleep"){ gfxCat(g); return; }
  const pose=(CAT.st==="walk"||CAT.st==="back")?"walk":(CAT.st==="sit"?CAT.pose:"sit"), fr=Math.floor(CAT.wf), O="#f0952e",D="#c46a14",W="#fff2d6",K="#1a0f08",P="#ff9db3", r=[];
  if(pose==="walk"){
    const a=fr%2, legs=a?[[-5,0],[-3,1],[2,1],[4,0]]:[[-5,1],[-3,0],[2,0],[4,1]];
    legs.forEach(l=>r.push([l[0],-4,1,4-l[1],O]));
    r.push([-5,-7,10,4,O],[-3,-7,1,2,D],[0,-7,1,2,D],[4,-9,4,5,O],[4,-11,1,2,O],[7,-11,1,2,O],[7,-8,1,1,K],[8,-7,1,1,P],
           [-6,-7,1,2,O],[-7,-9,1,3,O],[a?-8:-6,-10,1,1,O]);
  } else {
    r.push([-6,-2,5,2,O],[-7,-4,1,3,O],[-2,-7,5,7,O],[-2,-5,5,1,D],[1,-5,2,4,W],[1,-1,2,1,W],
           [-1,-12,5,5,O],[-1,-14,1,2,O],[3,-14,1,2,O],[2,-10,1,1,K],[4,-9,1,1,P]);
    if(pose==="groom") r.push([2,-8-(fr%2),2,2,W]);
  }
  const sc=3;
  g.save(); g.translate(Math.round(CAT.x),Math.round(CAT.y)); g.fillStyle="rgba(26,15,8,.28)"; g.fillRect(-14,-2,28,5);
  const X=q=>CAT.dir>0?q[0]:-(q[0]+q[2]);
  g.fillStyle=K; r.forEach(q=>g.fillRect(X(q)*sc-1,q[1]*sc-1,q[2]*sc+2,q[3]*sc+2));
  r.forEach(q=>{ g.fillStyle=q[4]; g.fillRect(X(q)*sc,q[1]*sc,q[2]*sc,q[3]*sc); });
  g.restore();
}

/* =========================================================
   DIA -> NOITE ao longo das fases  +  CLIMA na rua do drive-thru (giga)
========================================================= */
const DAYC={cur:0,tgt:0,last:0,night:null,nk:""};
const WX={type:"clear",drops:[],flakes:[],puddles:[]};
function dayTarget(){
  const p=G.phase||1, n=PHASE_COUNT;
  const k=(isFinite(n)&&n>1)?(p-1)/(n-1):(((p-1)%5)/4);
  return Math.max(0,Math.min(1,k));
}
function visPhase(n,retry){
  DAYC.tgt=dayTarget(); if(n===1||!DAYC.last) DAYC.cur=DAYC.tgt;
  catReset();
  if(!G.giga){ WX.type="clear"; return; }
  if(!retry){ const r=Math.random(); WX.type=(n<=1)?"clear":(r<.4?"rain":(r<.65?"snow":"clear")); }
  const W=WORLD.w, H=WORLD.h, y0=GIGA_WALL+28, rnd=Math.random;
  WX.drops=[]; for(let i=0;i<120;i++) WX.drops.push({x:rnd()*W,y:y0+rnd()*(H-y0),v:300+rnd()*120});
  WX.flakes=[]; for(let i=0;i<90;i++) WX.flakes.push({x:rnd()*W,y:y0+rnd()*(H-y0),v:22+rnd()*28,ph:rnd()*6.3,s:rnd()<.35?3:2});
  WX.puddles=[]; for(let i=0;i<7;i++) WX.puddles.push({x:60+((i*197+43)%(W-200)),y:y0+16+((i*29)%(H-y0-34)),w:46+((i*13)%34)});
  if(WX.type!=="clear" && !retry){
    const txt=WX.type==="rain"?"🌧️ Começou a chover lá fora! O drive-thru está molhado.":"❄️ Está nevando lá fora! O drive-thru ficou branquinho.";
    setTimeout(()=>{ if(G.state==="PLAYING") showMessage(txt,2400,false,PR.INFO); },2600);
  }
}
function visNightCanvas(W,H){
  const k=W+"x"+H; if(DAYC.nk===k) return; DAYC.nk=k;
  const c=mkCanvas(W,H), g=c.getContext("2d");
  g.fillStyle="rgba(12,18,56,1)"; g.fillRect(0,0,W,H);                       // véu azul uniforme (sem lado claro e lado escuro)
  g.globalCompositeOperation="destination-out";
  const r=g.createRadialGradient(W/2,H*.5,H*.15,W/2,H*.5,W*.72);            // meio um pouco mais claro, bordas mais escuras: simétrico e suave
  r.addColorStop(0,"rgba(0,0,0,.34)"); r.addColorStop(1,"rgba(0,0,0,0)");
  g.fillStyle=r; g.fillRect(0,0,W,H);
  DAYC.night=c;
}
function visFX(){
  const now=performance.now()/1000, dt=Math.min(.1,DAYC.last?now-DAYC.last:0); DAYC.last=now;
  const W=canvas.width, H=canvas.height, still=!!PREFS.motion;
  DAYC.cur+=(DAYC.tgt-DAYC.cur)*Math.min(1,dt*.25);                              // transição lenta entre as fases
  const k=DAYC.cur, ss=x=>x*x*(3-2*x);
  const aw=.14*Math.sin(Math.PI*Math.min(1,Math.max(0,k)*1.5)), nf=ss(Math.max(0,Math.min(1,(k-.3)/.7)));
  if(aw>.004){ ctx.fillStyle="rgba(255,150,60,"+aw.toFixed(3)+")"; ctx.fillRect(0,0,W,H); }          // fim de tarde
  if(nf>.01){
    visNightCanvas(W,H);
    ctx.save(); ctx.globalAlpha=nf*.42; ctx.drawImage(DAYC.night,0,0);
    ctx.globalCompositeOperation="lighter";                                      // brilho quente e simétrico das luminárias (bem sutil)
    const n=Math.max(3,Math.round(W/240));
    for(let i=0;i<n;i++){ const x=(i+.5)*W/n, y=H*.18+34, gr=ctx.createRadialGradient(x,y,4,x,y,110); gr.addColorStop(0,"rgba(255,200,120,"+(nf*.13).toFixed(3)+")"); gr.addColorStop(1,"rgba(255,200,120,0)"); ctx.fillStyle=gr; ctx.fillRect(x-115,y-115,230,230); }
    ctx.restore();
  }
  if(!G.giga) return;
  const y0=GIGA_WALL+28;
  if(nf>.01){                                                                    // luz dos postes sobre a rua
    ctx.save(); ctx.globalCompositeOperation="lighter";
    [120,400,680,960].forEach(lx=>{ const gr=ctx.createRadialGradient(lx,y0+8,4,lx,y0+30,120); gr.addColorStop(0,"rgba(255,214,120,"+(nf*.5).toFixed(3)+")"); gr.addColorStop(1,"rgba(255,214,120,0)"); ctx.fillStyle=gr; ctx.fillRect(lx-130,y0-30,260,H-y0+30); });
    ctx.restore();
  }
  if(WX.type==="clear") return;
  ctx.save(); ctx.beginPath(); ctx.rect(0,y0,W,H-y0); ctx.clip();
  if(WX.type==="rain"){
    ctx.fillStyle="rgba(15,30,70,.26)"; ctx.fillRect(0,y0,W,H-y0);
    WX.puddles.forEach((p,i)=>{
      ctx.fillStyle="rgba(140,170,220,.30)"; ctx.fillRect(p.x,p.y,p.w,6); ctx.fillRect(p.x+4,p.y-3,p.w-8,3); ctx.fillRect(p.x+4,p.y+6,p.w-8,3);
      ctx.fillStyle="rgba(255,255,255,.18)"; ctx.fillRect(p.x+8,p.y+1,Math.round(p.w*.4),1);
      if(!still){ const t=(now*.8+i*.37)%1, r=4+t*10; ctx.fillStyle="rgba(220,235,255,"+(.5*(1-t)).toFixed(3)+")"; ctx.fillRect(Math.round(p.x+p.w/2-r),p.y+2,Math.round(r*2),1); }
    });
    ctx.fillStyle="rgba(195,218,255,.7)";
    WX.drops.forEach(d=>{ if(!still){ d.y+=d.v*dt; d.x-=d.v*dt*.16; if(d.y>H){ d.y=y0-8; d.x=Math.random()*(W+60); } } ctx.fillRect(Math.round(d.x),Math.round(d.y),1,8); });
  } else {
    ctx.fillStyle="rgba(235,245,255,.10)"; ctx.fillRect(0,y0,W,H-y0);
    WX.flakes.forEach(f=>{ if(!still){ f.y+=f.v*dt; f.x+=Math.sin(now*1.2+f.ph)*14*dt; if(f.y>H){ f.y=y0-4; f.x=Math.random()*W; } } ctx.fillStyle="rgba(255,255,255,.88)"; ctx.fillRect(Math.round(f.x),Math.round(f.y),f.s,f.s); });
  }
  ctx.restore();
  if(WX.type==="snow"){                                                          // neve acumulada: calçada, letreiro e janela
    ctx.fillStyle="#f4f8ff"; ctx.fillRect(0,y0+2,W,3); for(let x=0;x<W;x+=24) ctx.fillRect(x,y0-1,14,3);
    const dt2=TABLE_LIST[TABLE_LIST.length-1]; if(dt2&&dt2.drive){ ctx.fillRect(dt2.x-38,dt2.y-29,136,4); ctx.fillRect(dt2.x-22,dt2.y-3,104,3); }
  }
}
function drawScene(){
  drawScene_orig();
  try{gfxOverlay(canvas.width,canvas.height);}catch(e){}
  try{visFX();}catch(e){}
  try{gfxFX(canvas.width,performance.now()/1000);gfxFX2(performance.now()/1000);}catch(e){}
}

// Matriz 16x16 da moeda dourada pixel art
function makeCoinCanvas(){
  const cv = mkCanvas(16,16);
  const g = cv.getContext("2d");
  const art = [
    ".....OOOOOO.....",
    "...OOYYYYYYOO...",
    "..OYYYYLLYYYYO..",
    ".OYYYLLLLLLYYYO.",
    ".OYYLLGGGGLLYYO.",
    "OYYLLGGLLGGLLYYO",
    "OYYLGGLLLLGGLYYO",
    "OYYLGGLLLLGGLYYO",
    "OYYLGGLLLLGGLYYO",
    "OYYLGGLLLLGGLYYO",
    "OYYLLGGLLGGLLYYO",
    ".OYYLLGGGGLLYYO.",
    ".OYYYLLLLLLYYYO.",
    "..OYYYYDDYYYYO..",
    "...OODDDDDDOO...",
    ".....OOOOOO....."
  ];
  const pal = {
    "O": "#1a0f08",
    "Y": "#ffb703",
    "L": "#ffe66d",
    "G": "#f48c06",
    "D": "#d97706"
  };
  for(let y=0; y<16; y++){
    for(let x=0; x<16; x++){
      const ch = art[y][x];
      if(pal[ch]){
        g.fillStyle = pal[ch];
        g.fillRect(x, y, 1, 1);
      }
    }
  }
  return cv;
}
const COIN_CANVAS = makeCoinCanvas();

["hud-coin-icon","k-coin-icon","shop-coin-icon"].forEach(id=>{
  const el = $(id);
  if(el){
    const c = el.getContext("2d");
    c.imageSmoothingEnabled = false;
    c.drawImage(COIN_CANVAS, 0, 0, el.width, el.height);
  }
});

/* =========================================================
   CONFIGURAÇÕES E PERSONALIZAÇÃO (valores lidos pelo jogo)
   (a velocidade do funcionário agora é fixa: 3.1 px/quadro + Tênis Turbo)
   CUSTOM.*       → cores escolhidas em menu → Personalizar (null = cor original)
========================================================= */
const SETTINGS = { };
const CUSTOM = { cap:null, shirt:null, pants:null, apron:null, skin:null, hair:null, acc:[] };   // acc: lista de acessórios ativos (glasses, mustache, bow, chef)
const PLAYER = { name:"" };   // nome digitado em menu → Personalizar (aparece no HUD e na vitória)
function shadeHex(hex,amt){
  const n=parseInt(hex.slice(1),16), r=n>>16, g=(n>>8)&255, b=n&255;
  const f=(v)=>Math.max(0,Math.min(255,Math.round(amt<0 ? v*(1+amt) : v+(255-v)*amt)));
  return "#"+((1<<24)|(f(r)<<16)|(f(g)<<8)|f(b)).toString(16).slice(1);
}

/* =========================================================
   SPRITE SHEET CHIBI 16-BIT
   Personagens em grade de pixels nítida com contorno preto,
   4 direções (down, up, left, right) e animação de passos!
   Alinhamento exato na sola dos pés (groundY) para contato firme no piso.
========================================================= */
function _drawChibiSprite_orig(context, cx, groundY, scale, type, dir, walkFrame, carrying, opts){
  context.save();
  context.imageSmoothingEnabled = false;
  const gx = Math.round(cx);
  const gy = Math.round(groundY);
  context.translate(gx, gy);
  const cheer = !!(opts && opts.cheer);        // braços para cima (comemoração)
  const noShadow = !!(opts && opts.noShadow);  // sombra desenhada por quem chama

  const stepPhase = walkFrame ? Math.floor(walkFrame) % 4 : 0; // 0: idle, 1: passo esq, 2: idle, 3: passo dir
  const bobY = (stepPhase === 1 || stepPhase === 3) ? -1 : 0;

  // Sombra de contato rente às solas dos sapatos no piso (y = 0 é o plano do chão)
  const shadowShrink = (stepPhase === 1 || stepPhase === 3) ? 1 : 0;
  context.fillStyle = (noShadow ? "rgba(26,15,8,0)" : "rgba(26,15,8,0.42)");
  context.fillRect(
    Math.round((-7 + shadowShrink) * scale),
    Math.round(-1.5 * scale),
    Math.round((14 - shadowShrink * 2) * scale),
    Math.round(2.5 * scale)
  );
  context.fillStyle = (noShadow ? "rgba(26,15,8,0)" : "rgba(26,15,8,0.24)");
  context.fillRect(
    Math.round((-8 + shadowShrink) * scale),
    Math.round(-1 * scale),
    Math.round((16 - shadowShrink * 2) * scale),
    Math.round(1.5 * scale)
  );

  // Grade 16x18 pixels ancorada na base dos sapatos (y=17 fica exatamente em groundY)
  const px = (x, y, col)=>{
    context.fillStyle = col;
    context.fillRect(
      Math.round((x - 8) * scale),
      Math.round((y - 17 + bobY) * scale),
      Math.ceil(scale),
      Math.ceil(scale)
    );
  };
  const rectPx = (x, y, w, h, col)=>{
    for(let yy=0; yy<h; yy++) for(let xx=0; xx<w; xx++) px(x+xx, y+yy, col);
  };

  const C_OUT   = "#1a0f08"; // contorno preto nítido
  const cz = (opts && opts.noCustom) ? {} : CUSTOM;   // cores do menu → Personalizar
  const C_SKIN  = cz.skin || "#f7cbb0"; // pele
  const C_SHAD  = cz.skin ? shadeHex(cz.skin,-0.16) : "#dfa17d"; // sombra pele
  const C_CAP   = cz.cap || "#d62828"; // boné vermelho
  const C_CAP_D = cz.cap ? shadeHex(cz.cap,-0.32) : "#9b1717"; // aba/sombra boné
  const C_LOGO  = "#ffd43b"; // detalhe dourado
  const C_HAIR  = cz.hair || (type === "female" ? "#5c3317" : "#6e4223");
  const C_HAIR_D = cz.hair ? shadeHex(cz.hair,-0.3) : "#45240e"; // cabelo atrás/sombra
  const C_SHIRT = cz.shirt || "#e03131"; // camisa vermelha
  const C_APRON = (cz.acc && cz.acc.indexOf("goldapron") >= 0) ? "#ffd43b" : (cz.apron || "#343a40"); // avental escuro (dourado se o item estiver ativo)
  const C_PANTS = cz.pants || "#2b5b9e"; // calça jeans azul
  const C_SHOE  = "#4a2c18"; // sapato marrom

  if(dir === "down" || dir === "up"){
    // --- CABEÇA E BONÉ ---
    rectPx(4, 0, 8, 1, C_OUT);
    rectPx(3, 1, 10, 1, C_OUT);
    rectPx(4, 1, 8, 2, C_CAP);
    if(dir === "down"){
      px(7, 1, C_LOGO); px(8, 1, C_LOGO);
      rectPx(3, 3, 10, 1, C_CAP_D);
      rectPx(2, 3, 1, 1, C_OUT); rectPx(13, 3, 1, 1, C_OUT);
    } else {
      rectPx(3, 2, 10, 2, C_CAP_D);
      px(7, 3, C_OUT); px(8, 3, C_OUT);
    }

    // Rosto / Cabelo
    rectPx(2, 4, 1, 5, C_OUT);
    rectPx(13, 4, 1, 5, C_OUT);
    rectPx(3, 4, 10, 5, dir === "down" ? C_SKIN : C_HAIR);
    rectPx(4, 9, 8, 1, C_OUT);

    if(dir === "down"){
      rectPx(3, 4, 2, 1, C_HAIR);
      rectPx(11, 4, 2, 1, C_HAIR);
      if(type === "female"){
        rectPx(3, 5, 1, 4, C_HAIR);
        rectPx(12, 5, 1, 4, C_HAIR);
        rectPx(14, 5, 2, 3, C_HAIR);
        px(14, 4, C_OUT); px(15, 4, C_OUT); px(16, 5, C_OUT); px(16, 6, C_OUT); px(16, 7, C_OUT); px(14, 8, C_OUT); px(15, 8, C_OUT);
      }
      // Olhos pixelados
      rectPx(5, 6, 1, 2, C_OUT);
      rectPx(10, 6, 1, 2, C_OUT);
      px(4, 8, C_SHAD); px(11, 8, C_SHAD);
    } else {
      rectPx(3, 8, 10, 1, C_HAIR_D);
      if(type === "female"){
        rectPx(6, 5, 4, 4, C_HAIR_D);
      }
    }

    // --- TRONCO, BRAÇOS E AVENTAL ---
    rectPx(3, 10, 10, 4, C_SHIRT);
    rectPx(2, 10, 1, 3, C_OUT);
    rectPx(13, 10, 1, 3, C_OUT);

    if(dir === "down"){
      rectPx(5, 10, 6, 4, C_APRON);
      px(6, 10, C_SHIRT); px(9, 10, C_SHIRT);
    }

    // Braços animados
    if(cheer){
      // comemorando: braços para cima
      rectPx(-1, 2, 4, 9, C_OUT);  rectPx(0, 3, 2, 5, C_SKIN);  rectPx(0, 8, 2, 3, C_SHIRT);
      rectPx(13, 2, 4, 9, C_OUT);  rectPx(14, 3, 2, 5, C_SKIN); rectPx(14, 8, 2, 3, C_SHIRT);
    } else {
    const leftArmY  = stepPhase === 1 ? 11 : 10;
    const rightArmY = stepPhase === 3 ? 11 : 10;
    rectPx(1, leftArmY, 2, 3, C_SKIN);
    px(1, leftArmY-1, C_OUT); px(0, leftArmY, C_OUT); px(0, leftArmY+1, C_OUT); px(0, leftArmY+2, C_OUT); px(1, leftArmY+3, C_OUT);
    rectPx(13, rightArmY, 2, 3, C_SKIN);
    px(14, rightArmY-1, C_OUT); px(15, rightArmY, C_OUT); px(15, rightArmY+1, C_OUT); px(15, rightArmY+2, C_OUT); px(14, rightArmY+3, C_OUT);
    }

    // --- PERNAS E SAPATOS ---
    rectPx(3, 14, 10, 1, C_OUT);
    if(stepPhase === 1){
      rectPx(4, 14, 3, 2, C_PANTS);
      rectPx(3, 16, 4, 1, C_SHOE);
      rectPx(3, 17, 4, 1, C_OUT);
      rectPx(9, 14, 3, 1, C_PANTS);
      rectPx(9, 15, 3, 1, C_SHOE);
      rectPx(9, 16, 3, 1, C_OUT);
    } else if(stepPhase === 3){
      rectPx(4, 14, 3, 1, C_PANTS);
      rectPx(4, 15, 3, 1, C_SHOE);
      rectPx(4, 16, 3, 1, C_OUT);
      rectPx(9, 14, 3, 2, C_PANTS);
      rectPx(9, 16, 4, 1, C_SHOE);
      rectPx(9, 17, 4, 1, C_OUT);
    } else {
      rectPx(4, 14, 3, 2, C_PANTS);
      rectPx(9, 14, 3, 2, C_PANTS);
      rectPx(3, 16, 4, 1, C_SHOE);
      rectPx(9, 16, 4, 1, C_SHOE);
      rectPx(3, 17, 4, 1, C_OUT);
      rectPx(9, 17, 4, 1, C_OUT);
      px(7, 15, C_OUT); px(8, 15, C_OUT);
    }

    // --- CAIXA DE PIZZA COMPACTA NAS MÃOS (menor que o entregador) ---
    if(carrying && dir === "down"){
      rectPx(3, 10, 10, 4, C_OUT);
      rectPx(4, 10, 8, 1, "#c87d32");
      rectPx(4, 11, 8, 2, "#f4a261");
      rectPx(5, 11, 6, 1, "#ffd43b");
      px(6, 11, "#d62828"); px(9, 11, "#2f9e44");
      rectPx(4, 13, 8, 1, "#b5651d");
    }
  } else {
    // --- VISÃO LATERAL (left / right) ---
    const isLeft = dir === "left";
    const fx = (x)=> isLeft ? (15 - x) : x;
    const pxs = (x, y, col)=> px(fx(x), y, col);
    const rectPxs = (x, y, w, h, col)=>{
      for(let yy=0; yy<h; yy++) for(let xx=0; xx<w; xx++) pxs(x+xx, y+yy, col);
    };

    // Boné com aba apontando para frente
    rectPxs(4, 0, 7, 1, C_OUT);
    rectPxs(3, 1, 9, 2, C_CAP);
    rectPxs(3, 3, 11, 1, C_CAP_D);
    pxs(2, 1, C_OUT); pxs(2, 2, C_OUT); pxs(12, 1, C_OUT); pxs(14, 3, C_OUT);
    pxs(10, 1, C_LOGO);

    // Cabeça perfil
    rectPxs(3, 4, 9, 5, C_SKIN);
    rectPxs(2, 4, 1, 5, C_OUT);
    rectPxs(12, 4, 1, 5, C_OUT);
    rectPxs(3, 9, 9, 1, C_OUT);

    // Cabelo atrás e costeleta
    rectPxs(3, 4, 3, 4, C_HAIR);
    if(type === "female"){
      rectPxs(0, 5, 2, 4, C_HAIR);
      pxs(1, 4, C_OUT); pxs(0, 9, C_OUT); pxs(1, 9, C_OUT);
    }
    // Olho lateral
    rectPxs(10, 6, 1, 2, C_OUT);

    // Tronco lateral
    rectPxs(4, 10, 7, 4, C_SHIRT);
    rectPxs(8, 10, 3, 4, C_APRON);
    rectPxs(3, 10, 1, 4, C_OUT);
    rectPxs(11, 10, 1, 4, C_OUT);

    // Braço balançando
    const armShift = stepPhase === 1 ? -1 : (stepPhase === 3 ? 1 : 0);
    rectPxs(6 + armShift, 10, 3, 3, C_SKIN);
    pxs(6 + armShift, 13, C_OUT); pxs(7 + armShift, 13, C_OUT); pxs(8 + armShift, 13, C_OUT);

    // Pernas andando
    if(stepPhase === 1 || stepPhase === 3){
      rectPxs(3, 14, 3, 2, C_PANTS);
      rectPxs(2, 16, 4, 1, C_SHOE);
      rectPxs(2, 17, 4, 1, C_OUT);

      rectPxs(9, 14, 3, 2, C_PANTS);
      rectPxs(9, 16, 4, 1, C_SHOE);
      rectPxs(9, 17, 4, 1, C_OUT);
    } else {
      rectPxs(5, 14, 5, 2, C_PANTS);
      rectPxs(5, 16, 6, 1, C_SHOE);
      rectPxs(5, 17, 6, 1, C_OUT);
    }

    // Caixa compacta projetada à frente quando lateral
    if(carrying){
      rectPxs(9, 10, 7, 4, C_OUT);
      rectPxs(10, 10, 5, 1, "#c87d32");
      rectPxs(10, 11, 5, 2, "#f4a261");
      rectPxs(11, 11, 3, 1, "#ffd43b");
      pxs(12, 11, "#d62828");
    }
  }

  // --- ACESSÓRIOS (menu → Personalizar): óculos, bigode, laço ou touca de chef ---
  if(cz.acc && cz.acc.length){
    const hasAcc = (k)=> cz.acc.indexOf(k) >= 0;
    const A_FRONT = (dir === "down"), A_BACK = (dir === "up");
    const ax = (x)=> dir === "left" ? (15 - x) : x;
    const aR = (x, y, w, h, col)=>{ for(let yy=0; yy<h; yy++) for(let xx=0; xx<w; xx++) px(ax(x+xx), y+yy, col); };
    const A_OUT="#1a0f08", A_FRAME="#3b5bdb", A_LENS="#f1f8ff", A_PINK="#e8508a", A_PINK_D="#a02060", A_WHITE="#ffffff", A_GREY="#ced4da";

    if(hasAcc("chef")){
      aR(3,-7,10,1,A_OUT);
      aR(2,-6,1,1,A_OUT); aR(13,-6,1,1,A_OUT); aR(3,-6,10,1,A_WHITE);
      aR(1,-5,1,3,A_OUT); aR(14,-5,1,3,A_OUT); aR(2,-5,12,3,A_WHITE);
      aR(2,-2,12,1,A_OUT);
      aR(2,-1,1,4,A_OUT); aR(13,-1,1,4,A_OUT); aR(3,-1,10,4,A_WHITE);
      aR(3,3,(A_FRONT||A_BACK)?10:11,1,A_GREY);
      aR(12,-5,1,3,A_GREY); aR(12,-1,1,4,A_GREY);   // sombra
      aR(6,-5,1,2,A_GREY); aR(9,-5,1,2,A_GREY); aR(5,0,1,3,A_GREY);   // dobras
    }
    if(hasAcc("glasses") && !A_BACK){
      if(A_FRONT){
        [4,9].forEach(x0=>{   // aro de 3x4 em volta de cada olho (olhos em x=5 e x=10)
          aR(x0,5,3,1,A_FRAME); aR(x0,8,3,1,A_FRAME);
          aR(x0,6,1,2,A_FRAME); aR(x0+2,6,1,2,A_FRAME);
        });
        aR(7,6,2,1,A_FRAME);   // ponte
        aR(3,6,1,1,A_FRAME); aR(12,6,1,1,A_FRAME);   // hastes
      } else {
        aR(8,5,4,1,A_FRAME); aR(8,8,4,1,A_FRAME);
        aR(8,6,1,2,A_FRAME); aR(11,6,1,2,A_FRAME);
        aR(9,6,1,2,A_LENS);
        aR(4,6,4,1,A_FRAME);   // haste
      }
    }
    if(hasAcc("mustache") && !A_BACK){
      if(A_FRONT){ aR(4,8,8,1,C_HAIR_D); aR(6,7,4,1,C_HAIR_D); }
      else { aR(7,8,5,1,C_HAIR_D); aR(9,7,3,1,C_HAIR_D); }
    }
    if(hasAcc("bow")){
      const bx = (A_FRONT || A_BACK) ? 10 : 2;
      aR(bx,-1,5,1,A_OUT); aR(bx,2,5,1,A_OUT); aR(bx-1,0,1,2,A_OUT); aR(bx+5,0,1,2,A_OUT);
      aR(bx,0,2,2,A_PINK); aR(bx+2,0,1,2,A_PINK_D); aR(bx+3,0,2,2,A_PINK);
    }
  }

  // --- ACESSÓRIOS DESBLOQUEADOS POR CONQUISTAS (menu → Personalizar) ---
  if(cz.acc && cz.acc.length){
    const has2 = (k)=> cz.acc.indexOf(k) >= 0;
    const B_FRONT = (dir === "down"), B_BACK = (dir === "up"), B_SIDE = !B_FRONT && !B_BACK;
    const bx = (x)=> dir === "left" ? (15 - x) : x;
    const bR = (x, y, w, h, col)=>{ for(let yy=0; yy<h; yy++) for(let xx=0; xx<w; xx++) px(bx(x+xx), y+yy, col); };
    const mR = (x, y, w, h, col)=>{ bR(x, y, w, h, col); bR(16-x-w, y, w, h, col); };   // desenha e espelha (lado esquerdo e direito)
    const K_OUT="#1a0f08", GOLD="#ffd43b", GOLD_D="#e0a800", GOLD_L="#fff3a0", DARK="#212529", WHITE="#f8f9fa";
    const HC = cz.hair || (type === "female" ? "#5c3317" : "#6e4223");

    if(has2("crown")){   // Coroa Dourada
      bR(3,-5,1,1,K_OUT); bR(7,-5,2,1,K_OUT); bR(12,-5,1,1,K_OUT);
      bR(2,-4,1,1,K_OUT); bR(3,-4,1,1,GOLD); bR(4,-4,3,1,K_OUT); bR(7,-4,2,1,GOLD); bR(9,-4,3,1,K_OUT); bR(12,-4,1,1,GOLD); bR(13,-4,1,1,K_OUT);
      bR(2,-3,1,3,K_OUT); bR(13,-3,1,3,K_OUT);
      bR(3,-3,10,2,GOLD); bR(3,-1,10,1,GOLD_D); bR(2,0,12,1,K_OUT);
      bR(4,-3,1,2,GOLD_L); bR(5,-2,1,1,"#e03131"); bR(10,-2,1,1,"#e03131"); bR(7,-2,2,1,"#1c7ed6");
    }
    if(has2("antenna")){   // Antena Espacial
      const RED2="#e03131";
      bR(6,-8,4,1,K_OUT); bR(5,-7,1,2,K_OUT); bR(10,-7,1,2,K_OUT); bR(6,-7,4,2,RED2); bR(7,-7,1,1,"#ffa8a8"); bR(6,-5,4,1,K_OUT);
      bR(6,-4,1,2,K_OUT); bR(7,-4,2,2,"#adb5bd"); bR(9,-4,1,2,K_OUT);
      bR(3,-2,10,1,K_OUT); bR(3,-1,10,1,"#adb5bd"); bR(3,0,10,1,K_OUT);
    }
    if(has2("cap")){   // Boné de Entregador
      const CB="#1c7ed6", CB_D="#1864ab";
      bR(7,-4,2,1,CB_D); bR(4,-3,8,1,K_OUT); bR(3,-2,1,2,K_OUT); bR(12,-2,1,2,K_OUT);
      bR(4,-2,8,2,CB); if(!B_BACK){ bR(5,-2,2,1,"#74c0fc"); bR(7,-2,2,1,GOLD); }
      bR(3,0,10,1,K_OUT);
      if(B_FRONT){ bR(3,1,10,1,CB_D); bR(3,2,10,1,K_OUT); }
      else if(B_SIDE){ bR(10,0,5,1,CB_D); bR(10,1,5,1,K_OUT); }
    }
    if(has2("visor")){   // Visor Futurista
      if(B_FRONT){ bR(2,4,12,1,DARK); bR(2,5,1,3,DARK); bR(13,5,1,3,DARK); bR(3,5,10,3,"#0b7285"); bR(4,6,8,1,"#22b8cf"); bR(4,5,3,1,"#99e9f2"); bR(2,8,12,1,DARK); }
      else if(B_BACK){ bR(2,5,12,1,DARK); }
      else { bR(3,4,9,1,DARK); bR(3,5,5,1,DARK); bR(8,5,4,3,"#0b7285"); bR(9,6,3,1,"#22b8cf"); bR(8,5,2,1,"#99e9f2"); bR(8,8,4,1,DARK); }
    }
    if(has2("tophat")){   // Cartola
      bR(4,-8,8,1,K_OUT); bR(3,-7,1,5,K_OUT); bR(12,-7,1,5,K_OUT);
      bR(4,-7,8,5,"#2b2f36"); bR(5,-7,1,3,"#495057");
      bR(4,-5,8,2,"#c92a2a"); bR(7,-5,2,2,GOLD);
      bR(1,-2,14,1,K_OUT); bR(1,-1,1,1,K_OUT); bR(2,-1,12,1,"#2b2f36"); bR(14,-1,1,1,K_OUT); bR(1,0,14,1,K_OUT);
    }
    if(has2("partyhat")){   // Chapéu de Festa
      const cols=["#e8508a","#4dabf7","#ffd43b"];
      const rows=[[-7,7,2],[-6,7,2],[-5,6,4],[-4,6,4],[-3,5,6],[-2,5,6],[-1,4,8]];
      bR(7,-8,2,1,K_OUT);
      rows.forEach(r=>{
        bR(r[1]-1,r[0],1,1,K_OUT); bR(r[1]+r[2],r[0],1,1,K_OUT);
        for(let i=0;i<r[2];i++) bR(r[1]+i,r[0],1,1,cols[(i-r[0]+30)%3]);
      });
    }
    if(has2("catears")){   // Orelhas de Gato
      const PINK="#f4a6c0";
      mR(3,-4,1,1,K_OUT);
      mR(2,-3,1,1,K_OUT); mR(3,-3,1,1,HC); mR(4,-3,1,1,K_OUT);
      mR(2,-2,1,1,K_OUT); mR(3,-2,1,1,PINK); mR(4,-2,1,1,HC); mR(5,-2,1,1,K_OUT);
      mR(2,-1,1,1,K_OUT); mR(3,-1,1,1,PINK); mR(4,-1,2,1,HC); mR(6,-1,1,1,K_OUT);
    }
    if(has2("horns")){   // Chifrinhos
      const RED="#e03131";
      mR(1,-5,1,1,K_OUT);
      mR(0,-4,1,1,K_OUT); mR(1,-4,1,1,RED); mR(2,-4,1,1,K_OUT);
      mR(1,-3,1,1,K_OUT); mR(2,-3,1,1,RED); mR(3,-3,1,1,K_OUT);
      mR(1,-2,1,1,K_OUT); mR(2,-2,2,1,RED); mR(4,-2,1,1,K_OUT);
      mR(2,-1,1,1,K_OUT); mR(3,-1,2,1,RED); mR(5,-1,1,1,K_OUT);
    }
    if(has2("laurel")){   // Coroa de Louros
      const L=[[2,0,"#2f9e44"],[1,1,"#69db7c"],[2,1,"#2f9e44"],[1,2,"#2f9e44"],[0,2,"#1f7a33"],[1,3,"#69db7c"],[0,4,"#2f9e44"],[1,4,"#2f9e44"],[0,5,"#69db7c"],[1,5,"#2f9e44"],[0,6,"#2f9e44"],[1,6,"#1f7a33"],[1,7,"#2f9e44"],[1,8,"#1f7a33"]];
      L.forEach(p=>{ bR(p[0],p[1],1,1,p[2]); if(!B_SIDE) bR(15-p[0],p[1],1,1,p[2]); });
    }
    if(has2("halo")){   // Auréola
      bR(4,-5,8,1,K_OUT); bR(3,-4,1,1,K_OUT); bR(4,-4,8,1,GOLD); bR(12,-4,1,1,K_OUT); bR(4,-3,8,1,K_OUT);
      bR(5,-4,2,1,GOLD_L);
    }
    if(has2("headband")){   // Faixa na testa
      if(B_FRONT){ bR(3,4,10,2,WHITE); bR(7,4,2,2,"#e03131"); }
      else if(B_BACK){ bR(3,4,10,2,WHITE); bR(7,6,2,2,WHITE); bR(6,7,1,2,WHITE); bR(9,7,1,2,WHITE); }
      else { bR(3,4,9,2,WHITE); bR(8,4,2,2,"#e03131"); bR(0,5,3,1,WHITE); bR(0,6,2,1,WHITE); }
    }
    if(has2("shades") && !B_BACK){   // Óculos Escuros
      if(B_FRONT){ bR(4,5,3,3,DARK); bR(9,5,3,3,DARK); bR(7,6,2,1,DARK); bR(3,6,1,1,DARK); bR(12,6,1,1,DARK); bR(4,5,1,1,"#5c7cfa"); bR(9,5,1,1,"#5c7cfa"); }
      else { bR(9,5,3,3,DARK); bR(8,6,1,1,DARK); bR(3,6,5,1,DARK); bR(9,5,1,1,"#5c7cfa"); }
    }
    if(has2("monocle") && !B_BACK){   // Monóculo
      bR(9,5,3,1,GOLD_D); bR(9,8,3,1,GOLD_D); bR(9,6,1,2,GOLD_D); bR(11,6,1,2,GOLD_D);
      if(B_FRONT) bR(12,9,1,3,GOLD);
    }
    if(has2("eyepatch")){   // Tapa-olho
      if(B_FRONT){ bR(3,4,10,1,DARK); bR(4,5,3,3,DARK); }
      else if(B_BACK){ bR(3,4,10,1,DARK); }
      else { bR(3,4,9,1,DARK); bR(9,5,3,3,DARK); }
    }
    if(has2("goldapron") && B_FRONT){   // Avental Dourado: detalhes
      bR(6,12,4,1,GOLD_D); bR(7,10,2,1,GOLD_D); bR(5,10,1,4,GOLD_L);
    }
  }

  context.restore();
}

function renderCharCard(canvasEl, type){
  const c = canvasEl.getContext("2d");
  c.imageSmoothingEnabled = false;
  c.clearRect(0,0,canvasEl.width,canvasEl.height);
  drawChibiSprite(c, canvasEl.width/2, canvasEl.height*0.86, 5.2, type, "down", 0, false);
}
renderCharCard(document.querySelector("#card-male canvas"), "male");
renderCharCard(document.querySelector("#card-female canvas"), "female");

/* =========================================================
   WORLD / ROOM DEFINITIONS (service area)
========================================================= */
const WORLD = { w:960, h:600, floorTop:140 };


const TABLE_W = 60, TABLE_H = 110;
const TABLES_NORMAL = [ {x:150,y:290}, {x:450,y:360}, {x:720,y:270} ];
/* modo difícil: 6 mesas em 2 fileiras, com corredor livre no meio para andar */
/* modo giga: 3x3 mesas (+ drive-thru como "mesa" 10, no canto inferior direito) */
const TABLES_GIGA = [330,650,970].reduce((a,x)=>{ [250,430,610].forEach(y=>a.push({x:x,y:y})); return a; },[]).concat([{x:1180,y:712,drive:true}]);
const GIGA_WALL = 744;   // topo da parede que separa o salão da rua do drive-thru
const GIGA_PLANTS = [{x:486,y:162},{x:828,y:162},{x:1300,y:672}];
const GIGA_BENCH = {x:14,y:420,w:36,h:120};   // banco de espera encostado na parede esquerda   // vasos fixos: ladeiam o balcão e fecham o canto inferior direito
let GIGA=false;
const TABLES_HARD = [ {x:120,y:250}, {x:400,y:250}, {x:680,y:250}, {x:120,y:436}, {x:400,y:436}, {x:680,y:436} ];
let TABLE_LIST = TABLES_NORMAL;
const COUNTER_RECT = {x:340,y:170,w:280,h:55};
const PLANT = {x:14,y:524,w:46,h:64};
const serviceObstacles = [];
let TABLE_ZONES = [];
const NAMES_NORMAL = ["mesa 1, à esquerda","mesa 2, no centro","mesa 3, à direita"];
const NAMES_GIGA = ["mesa 1, fileira de cima à esquerda","mesa 2, fileira do meio à esquerda","mesa 3, fileira de baixo à esquerda","mesa 4, fileira de cima no centro","mesa 5, no centro","mesa 6, fileira de baixo no centro","mesa 7, fileira de cima à direita","mesa 8, fileira do meio à direita","mesa 9, fileira de baixo à direita","drive-thru"];
const NAMES_HARD = ["mesa 1, em cima à esquerda","mesa 2, em cima no centro","mesa 3, em cima à direita","mesa 4, embaixo à esquerda","mesa 5, embaixo no centro","mesa 6, embaixo à direita"];
let TABLE_NAMES = NAMES_NORMAL;
function buildObstacles(){
  serviceObstacles.length=0;
  serviceObstacles.push({x:0,y:0,w:WORLD.w,h:150, wall:true}, COUNTER_RECT, PLANT);
  if(GIGA){ serviceObstacles.push({x:0,y:GIGA_WALL+4,w:WORLD.w,h:WORLD.h-GIGA_WALL-4, wall:true});   // pista do drive-thru
    GIGA_PLANTS.forEach(p=>serviceObstacles.push({x:p.x,y:p.y,w:46,h:64}));
    serviceObstacles.push({x:GIGA_BENCH.x,y:GIGA_BENCH.y,w:GIGA_BENCH.w,h:GIGA_BENCH.h}); }
  TABLE_LIST.forEach(t=>{
    if(t.drive){ serviceObstacles.push({x:t.x-20,y:t.y+6,w:100,h:52}); return; }
    serviceObstacles.push({x:t.x,y:t.y,w:TABLE_W,h:TABLE_H});
    [10,64].forEach(oy=>{
      serviceObstacles.push({x:t.x-26,y:t.y+oy,w:22,h:28});
      serviceObstacles.push({x:t.x+TABLE_W+4,y:t.y+oy,w:22,h:28});
    });
  });
  // Zona de interação em volta de cada mesa (atender, entregar a pizza e pegar o dinheiro)
  TABLE_ZONES = TABLE_LIST.map(t=>t.drive ? {x:t.x-50,y:t.y-60,w:160,h:118} : ({x:t.x-44,y:t.y-44,w:TABLE_W+88,h:TABLE_H+88}));
}
buildObstacles();
const DOOR_X = -40;        // porta de entrada: fora da tela, à esquerda
const AISLE_Y = 248;       // corredor por onde os clientes caminham (linha dos pés)
const CUST_PRICE = 10;     // dinheiro que o cliente deixa na mesa
const kitchenDoorZone = {x:850,y:420,w:90,h:100};

/* Player entity */
const player = {
  x:120, y:420, w:34, h:46, speed:3.1, dir:"down", walking:false
};

function resetPlayerPosition(){
  if(G.giga){ player.x = 640; player.y = 372; } else if(G.hard){ player.x = 560; player.y = 374; } else { player.x = 120; player.y = 420; }
  player.dir="down"; player.walking=false;
  doorLocked = false;
}

function rectsOverlap(a,b){
  return a.x < b.x+b.w && a.x+a.w > b.x && a.y < b.y+b.h && a.y+a.h > b.y;
}


/* =========================================================
   PIZZA PIXEL ART (Alta densidade de pixels - 84x84)
========================================================= */
function _makePizzaCanvas_orig(st, N, board){
  N=N||84;
  const cv=mkCanvas(N,N), g=cv.getContext("2d");
  const c0=(N-1)/2;
  const Rb=N/2-0.5;
  const R0=board ? N/2-5 : N/2-1.5;
  const rIn=R0-8.5;
  const px=(x,y,col)=>{ g.fillStyle=col; g.fillRect(x,y,1,1); };
  const hs=(x,y)=>(((x*73856093)^(y*19349663))>>>0)%12;
  for(let y=0;y<N;y++){
    for(let x=0;x<N;x++){
      const dx=x-c0, dy=y-c0, d=Math.sqrt(dx*dx+dy*dy), a=Math.atan2(dy,dx);
      const Re=R0+Math.sin(a*12)*0.8;
      if(d>Re+0.5){
        if(board && d<=Rb){
          if(d>Rb-1.4) px(x,y,"#1a0f08");
          else px(x,y, hs(x,y)<3 ? "#d49448" : (hs(x,y)<6 ? "#b8762e" : "#a36322"));
        }
        continue;
      }
      if(d>Re-1.3){ px(x,y,"#1a0f08"); continue; }
      if(d>rIn+1.2){
        const lump=Math.sin(a*16)>0.5;
        px(x,y, lump ? "#f5c482" : (hs(x,y)<3 ? "#e69e5c" : "#d98845"));
        continue;
      }
      if(d>rIn){ px(x,y,"#8c4a20"); continue; }
      let c="#f0c984";
      if(st.molho) c = hs(x,y)<2 ? "#b8322c" : (hs(x,y)<4 ? "#e66456" : "#d6453a");
      if(st.queijo && d<rIn-2.8){
        c = hs(x,y)<2 ? "#fff08a" : (hs(x,y)<5 ? "#ffd43b" : "#f5b82e");
        const k=Math.round(a/(Math.PI/4));
        const df=Math.abs(a-k*Math.PI/4)*d;
        if(df<0.65) c="#c48223";
      }
      px(x,y,c);
    }
  }
  const s=R0/32, m=rIn*0.88;
  if(st.calabresa){
    [[-.5,-.42],[.36,-.55],[-.62,.1],[.08,-.02],[.62,.08],[-.25,.6],[.42,.55]].forEach(p=>{
      const cx=Math.round(c0+p[0]*m), cy=Math.round(c0+p[1]*m), rr=5.8*s;
      for(let yy=-8;yy<=8;yy++){
        for(let xx=-8;xx<=8;xx++){
          const dd=Math.sqrt(xx*xx+yy*yy);
          if(dd>rr) continue;
          let col = dd>rr-1.3 ? "#3b0e0b" : "#b82923";
          if(dd<=rr-1.3 && xx<0 && yy<0 && dd>rr-3.5) col="#e0564a";
          if(dd<=rr-2.5 && ((xx+yy)%3===0)) col="#f2a69e"; // pontinhos da calabresa
          px(cx+xx,cy+yy,col);
        }
      }
    });
  }
  if(st.azeitona){
    [[-.12,-.72],[.66,-.28],[-.7,-.22],[.26,.22],[-.3,.3],[.7,.3],[.05,.74],[-.55,.5]].forEach(p=>{
      const cx=Math.round(c0+p[0]*m), cy=Math.round(c0+p[1]*m);
      R(g,cx-3,cy-2,6,4,"#1f2410");
      R(g,cx-2,cy-1,4,2,"#4f5922");
      R(g,cx-1,cy-1,2,2,"#c9cf55");
    });
  }
  return cv;
}
const PIZZA_FULL = makePizzaCanvas({molho:true,queijo:true,calabresa:true,azeitona:true},84,false);
try{
  ["start-pizza","complete-pizza"].forEach(id=>{
    const sp=document.getElementById(id);
    if(sp){
      const sctx = sp.getContext("2d");
      sctx.imageSmoothingEnabled = false;
      sctx.drawImage(PIZZA_FULL,0,0,sp.width,sp.height);
    }
  });
}catch(e){}

/* ---------- móveis e decoração pixel art (Referência 1: toldo listrado, prateleiras, trepadeiras) ---------- */
function drawFridge(g,x,y){
  OR(g,x,y,100,100,"#454b5b","#1a0f08",4);
  R(g,x+4,y+2,92,6,"#2a2f3b");
  const cols=["#e8f1ff","#f0a030","#a050c8","#e8f1ff","#d84040","#58c868"];
  for(let i=0;i<2;i++){
    const dx=x+6+i*46;
    OR(g,dx,y+12,40,80,"#3d79b8","#1a0f08",3);
    for(let r=0;r<4;r++){
      const ry=y+16+r*19;
      for(let b=0;b<5;b++){
        R(g,dx+3+b*7,ry+2,5,11,cols[(r*3+b+i)%cols.length]);
        R(g,dx+3+b*7,ry,5,3,"#223");
      }
      R(g,dx+2,ry+14,36,2,"#9ab8dd");
    }
    R(g,dx+(i?3:34),y+40,3,24,"#dfe4ee");
  }
}
function drawJuke(g,x,y){
  OR(g,x+4,y,48,14,"#c8343a","#1a0f08",3);
  OR(g,x,y+14,56,66,"#c8343a","#1a0f08",3);
  R(g,x+8,y+20,40,36,"#f6c244");
  R(g,x+8,y+20,40,5,"#ffe08a");
  for(let i=0;i<4;i++) R(g,x+12+i*9,y+28,5,26,i%2?"#e8873a":"#f09a3e");
  R(g,x+8,y+60,8,6,"#58d0ff"); R(g,x+24,y+60,8,6,"#ff6ab0"); R(g,x+40,y+60,8,6,"#7dff9a");
  R(g,x+4,y+72,48,4,"#7a1e22");
}
// Prateleira de madeira com potes e mini-vasos (inspirada na imagem 1)
function drawWallShelf(g,x,y){
  OR(g,x,y+28,74,7,"#8c5230","#1a0f08",2);
  OR(g,x,y+60,74,7,"#8c5230","#1a0f08",2);
  R(g,x+6,y+35,5,25,"#5e351e");
  R(g,x+63,y+35,5,25,"#5e351e");
  // Potes superiores
  OR(g,x+8,y+12,14,15,"#3b76b8","#1a0f08",2); R(g,x+10,y+9,10,3,"#dfe4ee");
  OR(g,x+28,y+10,16,17,"#f4a261","#1a0f08",2); R(g,x+31,y+7,10,3,"#ffd43b");
  // Mini vaso com planta
  OR(g,x+52,y+17,14,10,"#c84b31","#1a0f08",2);
  R(g,x+50,y+10,18,7,"#2f9e44"); R(g,x+53,y+7,12,4,"#51cf66");
  // Pães e molhos na prateleira inferior
  OR(g,x+8,y+48,18,11,"#d97724","#1a0f08",2); R(g,x+11,y+50,12,2,"#ffd43b");
  OR(g,x+30,y+48,18,11,"#d97724","#1a0f08",2); R(g,x+33,y+50,12,2,"#ffd43b");
  OR(g,x+54,y+44,10,15,"#d62828","#1a0f08",2); R(g,x+56,y+41,6,3,"#fff");
}
// Toldo listrado vermelho e branco (inspirado na imagem 1)
function drawAwning(g,x,y,w){
  const stripeW = 20;
  const cols = Math.floor(w / stripeW);
  R(g,x-3,y-3,cols*stripeW+6,26,"#1a0f08");
  for(let i=0;i<cols;i++){
    const isRed = i%2===0;
    R(g,x+i*stripeW,y,stripeW,16, isRed ? "#d62828" : "#f8f5f0");
    R(g,x+i*stripeW,y+12,stripeW,4, isRed ? "#9b1717" : "#dcd4c8");
    // Borda ondulada inferior
    R(g,x+i*stripeW+2,y+16,stripeW-4,5, isRed ? "#9b1717" : "#dcd4c8");
    R(g,x+i*stripeW+2,y+21,stripeW-4,2, "#1a0f08");
  }
}
// Trepadeira verde na parede (inspirada na imagem 1)
function drawWallVine(g,x,y){
  const leaves = [[0,0],[8,2],[16,0],[4,8],[12,10],[20,6],[2,16],[10,18],[6,26]];
  leaves.forEach((l,i)=>{
    R(g,x+l[0]-1,y+l[1]-1,8,7,"#1a0f08");
    R(g,x+l[0],y+l[1],6,5, i%2===0 ? "#2f9e44" : "#51cf66");
  });
}
function drawPoster(g,x,y){
  OR(g,x,y,58,46,"#ffffff","#1a0f08",3);
  const cs=["#e8343a","#3d79b8","#f6c244","#d86aa8","#58c868","#6a4fb8"];
  for(let r=0;r<4;r++) for(let c=0;c<5;c++) R(g,x+c*11+1,y+r*11+1,10,10,cs[(r*5+c*3+r)%cs.length]);
}
function drawArcade(g,x,y){
  OR(g,x,y,54,88,"#4aa25a","#1a0f08",3);
  OR(g,x+6,y+8,42,28,"#12301a","#0a1c10",2);
  R(g,x+10,y+12,18,3,"#8dff9a"); R(g,x+10,y+19,26,3,"#8dff9a"); R(g,x+10,y+26,12,3,"#8dff9a");
  R(g,x+4,y+44,46,12,"#2e7a3c");
  R(g,x+10,y+47,6,6,"#e8343a"); R(g,x+22,y+47,6,6,"#f6c244"); R(g,x+34,y+47,6,6,"#3d79b8");
  R(g,x+4,y+60,46,24,"#2e7a3c");
}
function drawSign(g,x,y){
  OR(g,x,y,184,38,"#c8242a","#1a0f08",4);
  R(g,x+4,y+4,176,30,"#9b1717"); R(g,x+6,y+6,172,2,"#ffd34a"); R(g,x+6,y+30,172,2,"#ffd34a");
  g.font="bold 21px monospace"; g.textAlign="center"; g.textBaseline="middle";
  g.fillStyle="#1a0f08"; g.fillText("PIZZA CLUB",x+94,y+21);
  g.fillStyle="#ffd34a"; g.fillText("PIZZA CLUB",x+92,y+19);
  g.textBaseline="alphabetic";
}
function drawPlant(g,x,y){
  OR(g,x+8,y+40,30,22,"#b8542c","#1a0f08",3); R(g,x+8,y+40,30,5,"#d8703c");
  [[x+4,y+8,10,34],[x+16,y,12,40],[x+30,y+10,10,32],[x+10,y+18,8,24],[x+26,y+20,8,22]].forEach((l,i)=>{
    OR(g,l[0],l[1],l[2],l[3],i%2?"#3e9a4a":"#256a30","#1a0f08",2);
  });
}
function drawKitchenDoor(g){
  const z=kitchenDoorZone;
  g.save(); g.translate(z.x-850,0);
  OR(g,922,396,38,150,"#7a4a2b","#1a0f08",4);
  R(g,926,400,30,142,"#9a6236"); R(g,926,400,4,142,"#b27642");
  OR(g,930,412,22,26,"#bfe3f0","#1a0f08",3); R(g,934,420,6,6,"#e8f6fb");
  R(g,934,476,6,8,"#ffd34a");
  OR(g,884,364,72,24,"#c8242a","#1a0f08",3);
  g.font="bold 12px monospace"; g.textAlign="center"; g.fillStyle="#ffd34a"; g.fillText("COZINHA",920,381);
  g.restore();
  OR(g,z.x+4,z.y+4,z.w-8,z.h-8,"#a8262c","#1a0f08",3);
  R(g,z.x+10,z.y+10,z.w-20,2,"#ffd34a"); R(g,z.x+10,z.y+z.h-12,z.w-20,2,"#ffd34a");
  R(g,z.x+16,z.y+46,40,8,"#ffd34a"); R(g,z.x+54,z.y+38,8,24,"#ffd34a");
  R(g,z.x+62,z.y+42,8,16,"#ffd34a"); R(g,z.x+70,z.y+46,6,8,"#ffd34a");
}

/* ---------- personagens (clientes) ---------- */
const KID_STYLES=[
  {hair:"#2b1b12",shirt:"#f08a3c",pants:"#3a3f6b"},
  {hair:"#6b3f1f",shirt:"#3f7fbf",pants:"#2b2f55"},
  {hair:"#1a1a1a",shirt:"#8fa4c4",pants:"#3a3a3a"},
  {hair:"#d86aa8",shirt:"#e8c040",pants:"#4a3a6b"},
  {hair:"#8c3b1e",shirt:"#2f9e44",pants:"#26324d"},
  {hair:"#3d2514",shirt:"#d63636",pants:"#303846"},
  {hair:"#c98a2c",shirt:"#7950f2",pants:"#2b2f55"},
  {hair:"#1f1f24",shirt:"#15aabf",pants:"#3a2e25"}
];
const TABLE_PIZZAS = [
  makePizzaCanvas({molho:true,queijo:true,calabresa:true,azeitona:true},56,false),
  makePizzaCanvas({molho:true,queijo:true,calabresa:true,azeitona:false},56,false),
  makePizzaCanvas({molho:true,queijo:true,calabresa:false,azeitona:true},56,false)
];
function drawKidFull(g,cx,by,st,happy){
  g.fillStyle="rgba(26,15,8,.28)"; g.fillRect(cx-14,by-3,28,6);
  OR(g,cx-9,by-14,7,12,st.pants,"#1a0f08",2); OR(g,cx+2,by-14,7,12,st.pants,"#1a0f08",2);
  OR(g,cx-12,by-34,24,22,st.shirt,"#1a0f08",3);
  R(g,cx-15,by-32,3,14,"#f7cbb0"); R(g,cx+12,by-32,3,14,"#f7cbb0");
  OR(g,cx-11,by-58,22,22,"#f7cbb0","#1a0f08",3);
  R(g,cx-11,by-58,22,8,st.hair); R(g,cx-11,by-52,4,8,st.hair); R(g,cx+7,by-52,4,8,st.hair);
  R(g,cx-6,by-46,3,4,"#1a0f08"); R(g,cx+3,by-46,3,4,"#1a0f08");
  if(happy){
    R(g,cx-5,by-40,10,3,"#a02020");
    const heart=["0110110","1111111","1111111","0111110","0011100","0001000"];
    heart.forEach((row,ry)=>{ for(let rx=0;rx<7;rx++){ if(row[rx]==="1") R(g,cx-10+rx*3,by-82+ry*3,3,3,"#e8343a"); } });
  } else {
    R(g,cx-2,by-40,4,2,"#a05030");
  }
}
function drawKidSeated(g,cx,top,st){
  OR(g,cx-9,top+20,18,14,st.shirt,"#1a0f08",3);
  OR(g,cx-9,top,18,18,"#f7cbb0","#1a0f08",3);
  R(g,cx-9,top,18,7,st.hair); R(g,cx-9,top+6,3,6,st.hair); R(g,cx+6,top+6,3,6,st.hair);
  R(g,cx-5,top+10,2,3,"#1a0f08"); R(g,cx+3,top+10,2,3,"#1a0f08");
}
function drawTableCup(g,x,y,col){
  OR(g,x,y,7,9,col,"#1a0f08",2);
  R(g,x+1,y-2,5,2,"#f4f0ea");
  R(g,x+4,y-5,2,4,"#ffd43b"); // canudo
}

/* ---------- mesas com toalha xadrez, cadeiras e clientes ---------- */
function drawChair(g,x,y,side){
  if(side<0){ OR(g,x+6,y+4,16,22,"#c8343a","#1a0f08",3); OR(g,x,y,6,28,"#b8742c","#1a0f08",2); }
  else      { OR(g,x,y+4,16,22,"#c8343a","#1a0f08",3); OR(g,x+16,y,6,28,"#b8742c","#1a0f08",2); }
}
function _makeTableCanvas_orig(tableIndex){
  if(TABLE_LIST[tableIndex] && TABLE_LIST[tableIndex].drive) return mkCanvas(2,2);
  // Mesa VAZIA: só cadeiras e toalha xadrez. Os clientes (e a pizza) são desenhados em tempo real.
  const cv=mkCanvas(130,164), g=cv.getContext("2d");
  const ox=34, oy=36;
  const chairYs=[oy+10, oy+64];
  chairYs.forEach(cy=>{ drawChair(g,ox-26,cy,-1); drawChair(g,ox+TABLE_W+4,cy,1); });

  // Sombra da mesa no piso
  R(g,ox-2,oy+TABLE_H,TABLE_W+4,10,"rgba(26,15,8,.25)");
  OR(g,ox,oy,TABLE_W,TABLE_H,"#f4f0ea","#1a0f08",3);
  for(let r=0;r<10;r++){
    const hh=Math.min(12,TABLE_H-r*12);
    if(hh<=0) continue;
    for(let c=0;c<5;c++) if((r+c)%2===0) R(g,ox+c*12,oy+r*12,12,hh,"#c8242a");
  }
  R(g,ox,oy+TABLE_H-4,TABLE_W,4,"rgba(0,0,0,.22)");
  R(g,ox+6,oy+TABLE_H,6,8,"#3a2a20"); R(g,ox+TABLE_W-12,oy+TABLE_H,6,8,"#3a2a20");

  // Porta-guardanapo no centro da mesa
  OR(g,ox+TABLE_W/2-5,oy+TABLE_H/2-6,10,12,"#f4f0e6","#1a0f08",2);
  R(g,ox+TABLE_W/2-3,oy+TABLE_H/2-2,6,2,"#d8453a");
  return cv;
}
let TABLE_CANVASES = TABLE_LIST.map((t,i)=>makeTableCanvas(i));

/* ---------- balcão de atendimento ---------- */
function _drawCounter_orig(g){
  const c=COUNTER_RECT;
  R(g,c.x-4,c.y-4,c.w+8,c.h+8,"#1a0f08");
  R(g,c.x,c.y,c.w,20,"#f5deb3"); R(g,c.x,c.y,c.w,4,"#fff4db");
  R(g,c.x,c.y+20,c.w,c.h-20,"#8c5230");
  for(let i=1;i<4;i++) R(g,c.x+i*70-2,c.y+20,4,c.h-20,"#63371e");
  R(g,c.x,c.y+c.h-5,c.w,5,"#4a2714");
  OR(g,c.x+80,c.y+26,120,20,"#2b1508","#1a0f08",2);
  g.font="bold 11px monospace"; g.textAlign="center"; g.fillStyle="#ffd34a";
  g.fillText("BALCÃO",c.x+140,c.y+40);
  g.imageSmoothingEnabled=false;
  g.drawImage(PIZZA_FULL,c.x+10,c.y-34,48,48);
  OR(g,c.x+232,c.y-14,34,24,"#58606e","#1a0f08",2); R(g,c.x+238,c.y-10,22,9,"#7dff9a");
  OR(g,c.x+70,c.y-10,14,18,"#f4f0e6","#1a0f08",2); R(g,c.x+73,c.y-6,8,2,"#d8453a");
  OR(g,c.x+92,c.y-10,14,18,"#f4f0e6","#1a0f08",2); R(g,c.x+95,c.y-6,8,2,"#f0a030");
}

/* ---------- porta de entrada (lado esquerdo): por onde os clientes entram e saem ---------- */
function drawEntrance(g){
  const dy=AISLE_Y;
  OR(g,0,dy-76,16,92,"#7a4a2b","#1a0f08",3);
  R(g,4,dy-70,8,80,"#bfe3f0"); R(g,4,dy-70,3,80,"#e8f6fb");
  R(g,4,dy-34,8,3,"#7a4a2b");
  OR(g,0,dy-96,58,16,"#c8242a","#1a0f08",3);
  g.font="bold 9px monospace"; g.textAlign="center"; g.fillStyle="#ffd34a"; g.fillText("ENTRADA",29,dy-84);
  OR(g,20,dy-12,46,22,"#a8262c","#1a0f08",3);
  R(g,26,dy-6,34,2,"#ffd34a"); R(g,26,dy+2,34,2,"#ffd34a");
}

/* ---------- cenário pré-renderizado (piso quadriculado terracota + toldo + prateleiras) ---------- */
let BG=null;
function buildBackground(){buildBackground_orig();try{enhanceBG();}catch(e){}}
function buildBackground_orig(){
  const W=WORLD.w, H=WORLD.h;
  BG=mkCanvas(W,H);
  const g=BG.getContext("2d");
  // Parede texturizada
  R(g,0,0,W,140,"#e6b88a");
  g.fillStyle="#cf9c6b";
  for(let y=58;y<124;y+=14){ for(let x=((y/14)%2)*24+6;x<W;x+=48) g.fillRect(x,y,12,3); }
  // Tijolinhos superiores
  R(g,0,0,W,36,"#efd2aa");
  for(let r=0;r<3;r++){
    const y=r*12;
    for(let x=-(r%2)*24;x<W;x+=48){ R(g,x+2,y+2,44,8,"#c47f4f"); R(g,x+2,y+2,44,2,"#d6935f"); }
  }
  R(g,0,36,W,4,"#8f5a38");
  R(g,0,126,W,14,"#5a2d1a"); R(g,0,136,W,4,"#1a0f08");

  // Piso de ladrilhos terracota quadriculados (inspirado na imagem 1!)
  const tileSize = 40;
  for(let y=140; y<H; y+=tileSize){
    const row = Math.floor((y-140)/tileSize);
    for(let x=0; x<W; x+=tileSize){
      const col = Math.floor(x/tileSize);
      const isLight = (row + col) % 2 === 0;
      R(g, x, y, tileSize, tileSize, GIGA ? (isLight ? "#e9b88c" : "#dba577") : (isLight ? "#e5ac7e" : "#cc8d60"));
      // Rejunte e brilho sutil de pixel art
      R(g, x, y, tileSize, 2, isLight ? "#f2c199" : "#dba074");
      R(g, x, y+tileSize-2, tileSize, 2, "#a86c43");
      R(g, x+tileSize-2, y, 2, tileSize, "#a86c43");
    }
  }

  // Decoração da parede
  if(!GIGA){
  drawFridge(g,46,36);
  drawJuke(g,166,56);
  drawWallShelf(g,244,44);
  drawSign(g,388,42);
  drawAwning(g,380,86,200); // Toldo listrado vermelho e branco sobre o balcão!
  drawPoster(g,616,54);
  drawWallShelf(g,694,44);
  drawArcade(g,800,48);
  drawWallVine(g,18,38);
  drawWallVine(g,344,38);
  drawWallVine(g,588,38);
  drawWallVine(g,874,38);
  } else {
  // parede simétrica em torno do letreiro central (x = 680)
  drawFridge(g,46,36);  drawJuke(g,172,56);  drawWallShelf(g,255,44); drawPoster(g,355,54); drawWallShelf(g,440,44);
  drawSign(g,588,42); drawAwning(g,580,86,200);
  drawWallShelf(g,846,44); drawPoster(g,947,54); drawWallShelf(g,1031,44); drawArcade(g,1134,48); drawFridge(g,1214,36);
  [20,550,790,1318].forEach(x=>drawWallVine(g,x,38));
  // vasos que ladeiam o balcão e o do canto inferior direito
  GIGA_PLANTS.forEach(p=>drawPlant(g,p.x,p.y));
  { const b=GIGA_BENCH; R(g,b.x-2,b.y+b.h-2,b.w+8,8,"rgba(30,10,0,.22)");
    OR(g,b.x,b.y,b.w,b.h,"#8c5230","#1a0f08",3); R(g,b.x+3,b.y+3,10,b.h-6,"#5e351e");
    OR(g,b.x+14,b.y+8,b.w-18,b.h-16,"#c8343a","#1a0f08",2);
    for(let i=1;i<3;i++) R(g,b.x+14,b.y+8+i*Math.round((b.h-16)/3)-1,b.w-18,2,"#8f1c20");
    R(g,b.x+17,b.y+11,3,b.h-22,"#e2565b"); }
  // parede da loja, divisa com a rua do drive-thru
  const WY=GIGA_WALL;
  R(g,0,WY+4,W,24,"#e6b88a"); R(g,0,WY,W,4,"#5a2d1a");
  for(let r=0;r<2;r++){ for(let x=-(r%2)*24;x<W;x+=48){ R(g,x+2,WY+6+r*10,44,8,"#c47f4f"); R(g,x+2,WY+6+r*10,44,2,"#d6935f"); } }
  R(g,0,WY+24,W,4,"#1a0f08");
  // rua
  R(g,0,WY+28,W,H-WY-28,"#4a4a52"); R(g,0,WY+28,W,6,"#8a8a94"); R(g,0,WY+34,W,3,"#1a0f08");
  for(let x=10;x<W;x+=70) R(g,x,WY+84,38,5,"#f1e27a");
  g.font="bold 12px monospace"; g.textAlign="left"; g.fillStyle="#ffd34a"; g.fillText("➜ DRIVE-THRU ➜",40,WY+60);
  [120,400,680,960].forEach(lx=>{ R(g,lx-1,WY+5,3,8,"#1a0f08"); R(g,lx-9,WY+12,18,5,"#2a2a32"); R(g,lx-9,WY+12,18,1,"#4a4a58"); R(g,lx-6,WY+17,12,3,"#f3e3b0"); });
  // janela do drive-thru (canto inferior direito)
  const dt=TABLES_GIGA[TABLES_GIGA.length-1], wx=dt.x-20, wy=dt.y;
  OR(g,wx,wy,100,58,"#c8242a","#1a0f08",3); OR(g,wx+14,wy+14,72,26,"#bfe3f0","#1a0f08",3); R(g,wx+18,wy+18,22,4,"#e8f6fb");
  R(g,wx+10,wy+44,80,6,"#8c5230");
  OR(g,wx-16,wy-26,132,22,"#ffd34a","#1a0f08",3);
  g.font="bold 13px monospace"; g.textAlign="center"; g.fillStyle="#7a1b1b"; g.fillText("DRIVE-THRU",wx+50,wy-10);
  }
  drawKitchenDoor(g);
  drawEntrance(g);
}
buildBackground();

let dinerAnimTick = 0;
/* =========================================================
   SISTEMA DE CLIENTES
   entra pela porta → senta numa mesa vazia → pedido (balão de fala) → espera → recebe → come → deixa o dinheiro na mesa → vai embora
========================================================= */
const CUST_SPEED = 2.3;
const CUST_BITE = 30;               // frames por mordida
const CUST_EATEN = [3,6,8];          // fatias (de 8) já comidas após cada mordida
const CUST_NAMES = ["Bia","Caio","Lia","Théo","Duda","Nando","Maya","Pedro","Zeca","Lara","Rafa","Nina"];
const CUST_TXT = {
  greet:["Oi! Eu queria uma pizza com:","Boa tarde! Quero uma pizza com:","Tô com fome! Uma pizza com:","Olá! Me vê uma pizza com:"],
  thanks:["Obrigado!","Que delícia!","Nhami!","Adorei!"],
  bye:["Tchau!","Volto logo!","Até mais!","Nota 10!"],
  wrong:["Não era isso!","Esse não é o meu!","Ei, errou!"],
  late:["Demorou demais!","Cansei de esperar!","Vou embora!","Que demora!"]
};
const CUST_CAPS = ["#d62828","#2b6fb3","#2f9e44","#7950f2","#f08a3c"];
const cuPick = a=>a[(Math.random()*a.length)|0];
const cuShuffle = a=>a.slice().sort(()=>Math.random()-.5);

/* ícones pixel art 7x7 dos ingredientes (usados no balão do pedido) */
const CU_ICONS = {
  refri:{pal:{y:"#ffd43b",w:"#ffffff",r:"#d62828",d:"#8f1616"},map:["...y...","..yw...",".wwwww.",".rrrrr.",".rwrwr.","..rrr..","..ddd.."]},
  suco:{pal:{g:"#2f9e44",w:"#ffffff",o:"#f4772e",d:"#b34a10"},map:["..g....",".wwwww.",".ooooo.",".owooo.",".ooooo.","..ooo..","..ddd.."]},
  milkshake:{pal:{r:"#d62828",w:"#ffffff",p:"#f4a0c0",d:"#b85a80"},map:["...r...",".wwwww.",".ppppp.",".ppwpp.",".ppppp.","..ppp..","..ddd.."]},
  molho:{pal:{r:"#d62828",d:"#8f1616",g:"#2f9e44",h:"#ff8a8a"},
    map:["..g.g..",".rrrrr.","rrhrrrr","rrrrrrr","rrrrrrd",".rrrrd.","..ddd.."]},
  queijo:{pal:{y:"#ffd43b",d:"#d99b00",o:"#b87800"},
    map:["y......","yyy....","yoyyy..","yyyyyy.","yyyoyyy","yyyyyyy","ddddddd"]},
  calabresa:{pal:{r:"#b83a24",d:"#6e1d10",h:"#e0674c"},
    map:[".ddddd.","drrrrrd","drhrrrd","drrrrrd","drrrhrd","drrrrrd",".ddddd."]},
  azeitona:{pal:{d:"#1f3d1f",g:"#3d7a3d",r:"#d62828"},
    map:[".ddddd.","dgggggd","dgrrrgd","dgrdrgd","dgrrrgd","dgggggd",".ddddd."]}
};
function cuIcon(g,key,x,y,u){
  const ic=CU_ICONS[key]; if(!ic) return;
  ic.map.forEach((row,ry)=>{ for(let rx=0;rx<7;rx++){ const ch=row[rx]; if(ch!=="."&&ic.pal[ch]) R(g,x+rx*u,y+ry*u,u,u,ic.pal[ch]); } });
}

/* pizza com fatias já comidas (8 fatias, sentido horário a partir do topo) */
function cuPizzaBite(base,eaten){
  const N=base.width, cv=mkCanvas(N,N), g=cv.getContext("2d");
  g.imageSmoothingEnabled=false; g.drawImage(base,0,0);
  if(eaten<=0) return cv;
  const id=g.getImageData(0,0,N,N), d=id.data, c0=(N-1)/2;
  for(let y=0;y<N;y++) for(let x=0;x<N;x++){
    let a=Math.atan2(y-c0,x-c0)+Math.PI/2; if(a<0) a+=Math.PI*2;
    if(Math.floor(a/(Math.PI/4))<eaten) d[(y*N+x)*4+3]=0;
  }
  g.putImageData(id,0,0);
  return cv;
}

/* fatia na mão (ponta para cima) */
function cuSlice(g,x,y,order){
  const ws=[2,4,6,7,9,10,12,13,13];
  for(let r=0;r<9;r++) R(g,x-(ws[r]>>1)-2,y-9+r*2,ws[r]+4,2,"#1a0f08");
  for(let r=0;r<9;r++){
    const w=ws[r], col = r>=7 ? "#d9a066" : (order&&order.queijo ? "#ffd43b" : "#d62828");
    R(g,x-(w>>1),y-9+r*2,w,2,col);
  }
  if(order&&order.calabresa){ R(g,x-1,y-3,3,3,"#a6321f"); R(g,x+2,y+3,3,3,"#a6321f"); }
  if(order&&order.azeitona){ R(g,x-4,y+2,2,2,"#2f5a2f"); R(g,x+1,y-1,2,2,"#2f5a2f"); }
}

/* balão de fala pixel art: cauda para baixo, apontando para a cabeça do cliente */
function cuBubbleBox(g,x,y,w,h,tipX){
  const INK="#1a0f08", FILL="#fffaf0";
  R(g,x-3,y-3,w+6,h+6,INK);
  R(g,x,y,w,h,FILL);
  R(g,x,y+h-3,w,3,"#ecd9b0");
  const t=Math.round(Math.min(Math.max(tipX-2,x+6),x+w-10));
  R(g,t,y+h,4,3,FILL);
  R(g,t-3,y+h+3,10,3,INK); R(g,t,y+h+3,4,3,FILL);
  R(g,t,y+h+6,4,3,INK);
}
function cuAnchor(c){ return {x:Math.round(c.x), y:Math.round(c.y-72)}; }   // logo acima da cabeça
function cuBubblePos(c,w,h){
  const a=cuAnchor(c);
  return { x:Math.round(Math.min(Math.max(a.x-w/2,10),WORLD.w-w-10)), y:a.y-10-h, tip:a.x };
}
function cuSayBubble(g,c){
  g.save();
  g.font="bold 11px monospace"; g.textAlign="left"; g.textBaseline="alphabetic";
  const tw=Math.ceil(g.measureText(c.say.text).width), w=tw+16, h=22;
  const p=cuBubblePos(c,w,h);
  cuBubbleBox(g,p.x,p.y,w,h,p.tip);
  g.fillStyle=c.say.col||"#1a0f08"; g.fillText(c.say.text,p.x+8,p.y+15);
  g.restore();
}
function cuOrderBubble(g,c){
  const items=Object.keys(c.order).filter(k=>c.order[k]);
  const name=c.name+":", full=name+" "+c.greet;
  g.save();
  g.font="bold 11px monospace"; g.textAlign="left"; g.textBaseline="alphabetic";
  const cellW=56;
  const w=Math.ceil(Math.max(g.measureText(full).width, items.length*cellW))+20, h=56;
  const p=cuBubblePos(c,w,h), x=p.x, y=p.y;
  cuBubbleBox(g,x,y,w,h,p.tip);
  const n=Math.floor(c.typed), sub=full.slice(0,n);
  const red=sub.slice(0,name.length), rest=sub.slice(name.length);
  g.fillStyle="#a02020"; g.fillText(red,x+10,y+16);
  g.fillStyle="#1a0f08"; g.fillText(rest,x+10+g.measureText(red).width,y+16);
  if(c.state==="ordering" && n<full.length && Math.floor(c.t/8)%2){
    g.fillRect(x+10+g.measureText(sub).width+1,y+8,2,9);
  }
  if(n>=full.length){
    const count=c.state==="waitFood" ? items.length : Math.min(items.length,Math.ceil(c.iconT/16));
    g.font="bold 9px monospace"; g.textAlign="center";
    for(let i=0;i<count;i++){
      const cx=x+10+i*cellW+cellW/2;
      const pop = (c.state==="ordering" && i===count-1) ? Math.max(0,3-((c.iconT-i*16)>>1)) : 0;
      cuIcon(g,items[i],Math.round(cx-7),y+22-pop,2);
      g.fillStyle="#4e3620"; g.fillText(ING_INFO[items[i]].label,cx,y+50);
    }
  }
  g.restore();
}
/* barra de paciência (modo difícil): vertical, no lado de fora da cadeira */
const PAT_STATES=["entering","sitting","waiting","ordering","waitFood"];
function cuPatBar(g,c){
  const f=Math.max(0,Math.min(1,c.pat/c.patMax)), H=40, W=6;
  const x=Math.round(c.x+(c.seat.side<0?-27:21)), y=Math.round(c.y-58);
  let col=f>.5?"#51cf66":(f>.25?"#ffd43b":"#ff4d4d");
  if(f<.25 && Math.floor(c.t/8)%2) col="#ffffff";
  R(g,x-2,y-2,W+4,H+4,"#1a0f08"); R(g,x,y,W,H,"#4a2a1a");
  const h=Math.round(H*f);
  R(g,x,y+H-h,W,h,col);
}
function cuAttention(g,c){
  const bob=Math.round(Math.sin(c.t/9)*2);
  const p=cuBubblePos(c,22,22);
  g.save();
  cuBubbleBox(g,p.x,p.y+bob,22,22,p.tip);
  g.fillStyle="#d62828"; g.font="bold 15px monospace"; g.textAlign="center"; g.textBaseline="alphabetic";
  g.fillText("!",p.x+11,p.y+bob+17);
  g.restore();
}

/* dinheiro deixado na mesa (cédula + moeda) */
function cuMoney(g,x,y,age){
  y-=Math.max(0,8-(age>>1));          // "pulinho" quando o dinheiro cai na mesa
  OR(g,x-14,y,26,13,"#4fae5a","#1a0f08",2);
  R(g,x-11,y+3,20,2,"#7ad486"); R(g,x-3,y+5,6,5,"#1f6b2a"); R(g,x-1,y+4,2,7,"#1f6b2a");
  OR(g,x+6,y+7,11,11,"#ffd43b","#1a0f08",2); R(g,x+9,y+9,4,7,"#d99b00");
}
/* balãozinho "$" flutuando sobre a mesa quando há dinheiro para pegar */
function cuMoneyTag(g,ti,s){
  const t=TABLE_LIST[ti], bob=Math.round(Math.sin(s.age/9)*2);
  const x=t.x+TABLE_W/2-11, y=t.y-34+bob;
  g.save();
  cuBubbleBox(g,x,y,22,22,t.x+TABLE_W/2);
  g.fillStyle="#1f8a35"; g.font="bold 15px monospace"; g.textAlign="center"; g.textBaseline="alphabetic";
  g.fillText("$",x+11,y+17);
  g.restore();
}

/* posição da mão que leva a fatia à boca */
function cuHand(c){
  const P=CUST_BITE, et=Math.max(1,c.et), k=Math.floor((et-1)/P), ph=((et-1)%P)/P, s=c.face||1;
  const H0={x:c.x+10*s,y:c.y-12}, H1={x:c.x+3*s,y:c.y-37};
  if(k>=CUST_EATEN.length) return {x:H0.x,y:H0.y,slice:false,chew:false};
  let t;
  if(ph<0.28) t=ph/0.28; else if(ph<0.62) t=1; else if(ph<0.9) t=1-(ph-0.62)/0.28; else t=0;
  t=t*t*(3-2*t);
  return {x:H0.x+(H1.x-H0.x)*t, y:H0.y+(H1.y-H0.y)*t, slice:ph<0.3, chew:ph>=0.3&&ph<0.62};
}
function cuArm(g,sx,sy,hx,hy){
  const SKIN="#f7cbb0", INK="#1a0f08";
  for(let pass=0;pass<2;pass++){
    for(let i=0;i<=7;i++){
      const x=Math.round(sx+(hx-sx)*i/7), y=Math.round(sy+(hy-sy)*i/7);
      if(pass===0) R(g,x-3,y-3,6,6,INK); else R(g,x-2,y-2,4,4,SKIN);
    }
  }
}

/* carro do drive-thru: o motorista aparece de peito para cima, atrás da lataria */
function _cuSprite_orig(g,c){
  if(!(c.seat && c.seat.drive)) return cuSpriteKid(g,c);
  const sv=c.seated; c.seated=false;
  cuSpriteKid(g,c);
  c.seated=sv;
  const x=Math.round(c.x)-56, y=Math.round(c.y), col=c.carCol||"#2b6fb3";
  R(g,x+4,y,108,6,"rgba(0,0,0,.28)");
  OR(g,x+12,y-8,20,14,"#222","#1a0f08",2); OR(g,x+80,y-8,20,14,"#222","#1a0f08",2);
  OR(g,x,y-34,112,28,col,"#1a0f08",3);
  R(g,x+4,y-30,104,4,"rgba(255,255,255,.35)");
  R(g,x+50,y-30,3,20,"rgba(0,0,0,.25)");
  R(g,x+104,y-24,6,6,"#ffe066"); R(g,x+2,y-24,4,6,"#e8343a");
}
function cuSpriteKid(g,c){
  const st=c.st, INK="#1a0f08", SKIN="#f7cbb0";
  const cx=Math.round(c.x+((c.shake>0 && !PREFS.motion) ? Math.sin(c.shake*1.1)*2 : 0));
  const step=c.walking ? (Math.floor(c.walk)%2) : 0;
  const sit=!!c.seated;
  const idle=(!c.walking && (c.state==="waiting"||c.state==="waitFood")) ? (Math.floor(c.t/28)%2) : 0;
  const by=c.y, y=by+(c.walking ? (step?-1:0) : -idle);
  const eating=(c.state==="eating"), hand=eating ? cuHand(c) : null;
  const waving=(c.state==="finishing");
  const s=(sit && c.face) ? c.face : 1;      // lado do corpo voltado para a mesa

  if(sit){
    OR(g,s===1?cx-4:cx-10,y-14,14,9,st.pants,INK,2);     // pernas dobradas apontando para a mesa
  } else {
    g.fillStyle="rgba(26,15,8,.28)"; g.fillRect(cx-14,by-3,28,6);
    const lA=c.walking?(step?4:0):0, lB=c.walking?(step?0:4):0;
    OR(g,cx-9,by-14-lA,7,12,st.pants,INK,2); OR(g,cx+2,by-14-lB,7,12,st.pants,INK,2);
  }
  OR(g,cx-12,y-34,24,22,st.shirt,INK,3);

  // braços
  const sw=c.walking?(step?-2:2):0;
  if(eating||waving){
    if(s===1) R(g,cx-15,y-32+sw,3,14,SKIN); else R(g,cx+12,y-32-sw,3,14,SKIN);
    const sx=(s===1)?cx+12:cx-12;
    if(eating) cuArm(g,sx,y-30,hand.x,hand.y);
    else cuArm(g,sx,y-30,cx+s*(19+((Math.floor(c.ft/7)%2)?3:-1)),y-56);
  } else {
    R(g,cx-15,y-32+sw,3,14,SKIN);
    R(g,cx+12,y-32-sw,3,14,SKIN);
  }

  // cabeça e cabelo
  OR(g,cx-11,y-58,22,22,SKIN,INK,3);
  R(g,cx-11,y-58,22,8,st.hair); R(g,cx-11,y-52,4,8,st.hair); R(g,cx+7,y-52,4,8,st.hair);
  if(c.long){ R(g,cx-12,y-52,4,22,st.hair); R(g,cx+8,y-52,4,22,st.hair); }

  // acessórios
  if(c.acc==="cap"){ R(g,cx-12,y-63,24,7,c.accCol); R(g,cx-14,y-57,28,3,INK); R(g,cx-4,y-61,8,2,"#ffffff"); }
  if(c.acc==="beanie"){ R(g,cx-12,y-64,24,10,c.accCol); R(g,cx-12,y-60,24,2,"#ffffff"); R(g,cx-3,y-69,6,5,"#ffffff"); }
  if(c.acc==="bow"){ R(g,cx+5,y-63,9,6,"#e8508a"); R(g,cx+8,y-61,3,2,"#a02060"); }
  if(c.acc==="glasses"){
    R(g,cx-9,y-48,7,6,INK); R(g,cx-8,y-47,5,4,"#cfe9ff");
    R(g,cx+2,y-48,7,6,INK); R(g,cx+3,y-47,5,4,"#cfe9ff");
    R(g,cx-2,y-47,4,2,INK);
  }

  // olhos
  const ex=c.dir*2, blink=(dinerAnimTick%170)<6;
  if(blink){ R(g,cx-6+ex,y-45,3,1,INK); R(g,cx+3+ex,y-45,3,1,INK); }
  else { R(g,cx-6+ex,y-46,3,4,INK); R(g,cx+3+ex,y-46,3,4,INK); }
  if(c.angry>0){
    R(g,cx-8,y-51,3,2,INK); R(g,cx-5,y-49,3,2,INK);
    R(g,cx+5,y-51,3,2,INK); R(g,cx+2,y-49,3,2,INK);
  }

  // boca
  const happy=(c.state==="receiving"||c.state==="finishing");
  if(c.angry>0){ R(g,cx-4,y-39,8,2,"#7a3a20"); R(g,cx-5,y-38,2,2,"#7a3a20"); R(g,cx+3,y-38,2,2,"#7a3a20"); }
  else if(c.talking && Math.floor(c.t/5)%2){ R(g,cx-3,y-41,6,4,"#5a1010"); }
  else if(eating && hand.chew){
    R(g,cx-9,y-43,3,3,"#f2a090"); R(g,cx+6,y-43,3,3,"#f2a090");
    if(Math.floor(c.et/5)%2) R(g,cx-3,y-41,6,4,"#5a1010"); else R(g,cx-3,y-40,6,2,"#a05030");
  }
  else if(happy||eating){ R(g,cx-5,y-40,10,3,"#a02020"); }
  else R(g,cx-2,y-40,4,2,"#a05030");

  if(hand && hand.slice) cuSlice(g,Math.round(hand.x),Math.round(hand.y)-4,c.order);

  if(c.sp) cuSpecialDeco(g,c,cx,y,by,s,INK);
  // coração (feliz), ao lado da cabeça / marca de raiva
  if(happy){
    const heart=["0110110","1111111","1111111","0111110","0011100","0001000"];
    const hx=cx+s*20-10, hy=y-66-(Math.floor(c.t/10)%2);
    heart.forEach((row,ry)=>{ for(let rx=0;rx<7;rx++){ if(row[rx]==="1") R(g,hx+rx*3,hy+ry*3,3,3,"#e8343a"); } });
  }
  if(c.angry>0 && (Math.floor(c.angry/6)%2)){ R(g,cx+9,y-68,3,9,"#e8343a"); R(g,cx+6,y-65,9,3,"#e8343a"); }

  // migalhas
  c.parts.forEach(p=>{ R(g,Math.round(p.x),Math.round(p.y),3,3,p.col); });
}

/* lugar na mesa: side -1 = cadeira da esquerda, +1 = da direita; row 0 = cadeira de cima, 1 = de baixo */
function cuSeat(ti,side,row){
  const t=TABLE_LIST[ti], chairY=t.y+(row?64:10);
  if(t.drive) return { ti:ti, side:1, row:0, drive:true, sx:t.x+30, sy:812, ax:t.x+30, ay:812 };
  return {
    ti:ti, side:side, row:row,
    sx: side<0 ? t.x-13 : t.x+TABLE_W+14,      // onde o cliente fica sentado
    sy: chairY+34,
    ax: side<0 ? t.x-54 : t.x+TABLE_W+54,      // onde ele para em pé antes de sentar
    ay: chairY+26
  };
}

const CUST = {
  list:[], tables:[], spawnCd:0, styleBag:[], nameBag:[],

  make(seat,patMax){
    if(!this.styleBag.length) this.styleBag = cuShuffle(KID_STYLES.map((_,i)=>i));
    if(!this.nameBag.length) this.nameBag = cuShuffle(CUST_NAMES);
    return {
      x:seat.drive?-90:DOOR_X, y:seat.drive?seat.ay:AISLE_Y, st:KID_STYLES[this.styleBag.pop()], name:this.nameBag.pop(),
      acc:cuPick(["none","cap","glasses","bow","beanie","none"]), accCol:cuPick(CUST_CAPS), long:Math.random()<.4,
      seat:seat, face:-seat.side,
      path:seat.drive?[[seat.ax,seat.ay]]:[[seat.ax,AISLE_Y],[seat.ax,seat.ay]], pi:0, seated:false,
      dir:1, state:"entering", t:0, walk:0, walking:false, talking:false, sitT:0, fx0:0, fy0:0,
      order:null, greet:"", typed:0, iconT:0,
      say:null, sayT:0, shake:0, angry:0,
      pizza:null, pizzaImg:null, rt:0, et:0, ft:0, eaten:0, biteDone:-1,
      parts:[], fx:[], pat:patMax||0, patMax:patMax||0, late:false
    };
  },
  leavePath(c){ return c.seat.drive ? [[WORLD.w+120,c.seat.ay]] : [[c.seat.ax,AISLE_Y],[DOOR_X,AISLE_Y]]; },
  maxNow(){ return G.giga ? PHASES[G.phase].cap+2*G.up.ads : G.hard ? 24 : Math.min(TABLE_LIST.length, 1+(G.phase||1)+(G.up.ads>0?1:0)); },
  groupSize(){
    const w=PHASES[G.phase].gw||[1], tot=w.reduce((a,b)=>a+b,0);
    let r=Math.random()*tot;
    for(let i=0;i<w.length;i++){ r-=w[i]; if(r<0) return i+1; }
    return 1;
  },
  nextGap(n){
    const rush=G.rushLeft>0?0.5:1, ads=Math.pow(0.8,G.up.ads);
    if(G.hard){ const g=PHASES[G.phase].gap; return Math.round((g+Math.random()*g*0.5)*(0.6+0.4*n)*rush*ads); }
    return Math.round((170+((Math.random()*130)|0))*rush*ads);
  },
  /* uma mesa livre recebe um cliente (normal) ou um grupo de 1 a 4 (difícil); devolve quantos entraram */
  spawn(force){
    let free=[];
    this.tables.forEach((s,i)=>{ if(!s.custs.length && !s.piles.length) free.push(i); });
    if(!free.length) return 0;
    if(G.giga){   // drive-thru: só um carro por vez, com chance crescente a cada fase
      const di=TABLE_LIST.length-1, walkIn=free.filter(i=>i!==di);
      if(free.indexOf(di)>=0 && (!walkIn.length || Math.random()<PHASES[G.phase].pd)) free=[di]; else free=walkIn;
    }
    const ti=cuPick(free);
    const isDrive=!!TABLE_LIST[ti].drive;
    this.nSpawn=(this.nSpawn||0)+1;
    const sp=isDrive ? null : this.pickSpecial(force);
    let n=isDrive ? 1 : (G.hard ? this.groupSize() : 1);
    if(sp==="kids") n=3+(Math.random()<.5?1:0);
    const grp=(sp==="kids") ? {size:n,served:0,broken:false,bonus:0,paid:false} : null;
    const seats=isDrive ? [[1,0]] : G.hard ? cuShuffle([[-1,0],[-1,1],[1,0],[1,1]]).slice(0,n) : [[Math.random()<.5?-1:1, Math.random()<.5?0:1]];
    const patMax=G.hard ? PHASES[G.phase].pat : 0;
    seats.forEach((sd,i)=>{
      const c=this.make(cuSeat(ti,sd[0],sd[1]),patMax);
      if(sp) this.applySpecial(c,sp,grp);
      if(isDrive) c.carCol=cuPick(["#2b6fb3","#c92a2a","#2f9e44","#f08a3c","#7950f2","#e8508a","#f1f3f5"]);
      else c.x=DOOR_X-i*40;             // o grupo entra em fila
      this.tables[ti].custs.push(c);    // já reserva a mesa
      this.list.push(c);
    });
    SFX.bell();
    if(sp) showMessage(SPECIALS[sp].msg, 2800, false, PR.INFO);
    return n;
  },
  /* sorteia um cliente especial (no máximo um por vez; o crítico e o idoso valem em todos os modos, a turma só no difícil/giga) */
  pickSpecial(force){
    if(force) return force;
    if((this.nSpawn||0)<3) return null;
    if(this.list.some(c=>c.sp && c.state!=="leaving")) return null;
    if(Math.random()>((G.phase||1)>=2?0.2:0.1)) return null;
    const r=Math.random();
    if(G.hard) return r<.4 ? "critic" : (r<.72 ? "elder" : "kids");
    return r<.55 ? "critic" : "elder";
  },
  applySpecial(c,sp,grp){
    const S=SPECIALS[sp]; c.sp=sp; c.payMul=S.pay; c.spd=S.spd;
    if(S.names) c.name=cuPick(S.names);
    if(S.st){ c.st=Object.assign({},S.st); if(S.shirts) c.st.shirt=cuPick(S.shirts); }
    c.acc=S.acc||"none"; if(sp==="kids") c.accCol=cuPick(CUST_CAPS);
    if(sp==="elder") c.long=/^(Vovó|Dona)/.test(c.name); else if(sp==="critic") c.long=false;
    if(c.patMax){ c.patMax=Math.round(c.patMax*S.pat); c.pat=c.patMax; }
    if(grp) c.grp=grp;
  },
  reset(){
    this.list=[];
    this.tables=TABLE_LIST.map(()=>({custs:[], piles:[]}));
    this.nSpawn=0;
    this.spawn();
    this.spawnCd=G.giga?200:(G.hard?150:190);
  },
  atTable(c){ return c.state!=="entering" && c.state!=="leaving"; },
  orderCust(){ return this.list.find(c=>(c.state==="ordering"||c.state==="waitFood") && !c.emp) || null; },
  ready(){ return this.list.some(c=>c.state==="waiting"); },
  moneyReady(ti){ const s=this.tables[ti]; return !!s && s.piles.some(p=>p.age>=24); },
  collect(ti){
    const s=this.tables[ti]; if(!s) return 0;
    let m=0;
    s.piles=s.piles.filter(p=>{ if(p.age>=24){ m+=p.amt; return false; } return true; });
    return m;
  },

  /* modo difícil: a cada segundo a paciência de quem espera diminui */
  patienceTick(){
    if(!G.hard) return;
    this.list.slice().forEach(c=>{
      if(!c.patMax || PAT_STATES.indexOf(c.state)<0) return;
      c.pat--;
      if(c.pat<=0 && c.state!=="sitting") this.expire(c);
    });
  },
  /* acabou a paciência: o cliente vai embora e o jogador perde uma tentativa */
  expire(c){
    c.late=true; c.patMax=0; if(c.grp) c.grp.broken=true;
    c.say={text:cuPick(CUST_TXT.late),col:"#c92a2a"}; c.sayT=80; c.angry=70; c.shake=36;
    if(c===this.orderCust()) cancelActiveOrder();
    const s=this.tables[c.seat.ti]; s.custs=s.custs.filter(x=>x!==c);
    if(c.seated){ c.state="standing"; c.sitT=0; c.fx0=c.x; c.fy0=c.y; c.t=0; }
    else { c.state="leaving"; c.path=this.leavePath(c); c.pi=0; c.dir=-1; }
    G.attempts=Math.max(0,G.attempts-1);
    achEvent("wrong");
    updateHUD();
    SFX.deliverWrong();
    toast("😡 -1 ❤️", Math.max(10,c.x-30), Math.max(30,c.y-90), "#ff6b6b", false);
    showMessage(c.name+" cansou de esperar e foi embora! Você perdeu uma tentativa.", 2000, false, PR.RESULT, "err");
    if(G.attempts<=0 && !G.losePending){
      G.losePending=true;
      setTimeout(()=>onPhaseLose("attempts"),700);
    }
  },

  takeOrder(c,order){
    if(!c || c.state!=="waiting") return;
    c.order=Object.assign({},order); c.greet=cuPick((c.sp&&SPECIALS[c.sp].greet)||CUST_TXT.greet);
    c.typed=0; c.iconT=0; c.t=0; c.say=null; c.state="ordering";
  },
  onDelivered(order,c0){
    const c=c0||this.orderCust(); if(!c) return;
    if(c.grp){ c.grp.served++; if(c.grp.served>=c.grp.size && !c.grp.broken) c.grp.bonus=4*c.grp.size; }
    c.order=Object.assign({},order);
    c.pizza=makePizzaCanvas(c.order,44,false); c.pizzaImg=c.pizza; c.eaten=0; c.biteDone=-1;
    c.say={text:cuPick(CUST_TXT.thanks),col:"#1b7a34"}; c.sayT=70;
    c.angry=0; c.state="receiving"; c.rt=0; c.et=0; c.ft=0; c.t=0; c.dir=c.face;
  },
  onWrong(){
    const c=this.orderCust(); if(!c) return;
    c.angry=70; c.shake=36;
    c.say={text:cuPick(CUST_TXT.wrong),col:"#c92a2a"}; c.sayT=75;
  },

  /* anda pelos pontos do caminho; devolve true ao chegar no último */
  walk(c){
    const w=c.path[c.pi];
    if(!w) return true;
    const dx=w[0]-c.x, dy=w[1]-c.y, d=Math.hypot(dx,dy);
    const spd=CUST_SPEED*(c.spd||1);
    if(d<=spd){ c.x=w[0]; c.y=w[1]; c.pi++; return c.pi>=c.path.length; }
    c.x+=dx/d*spd; c.y+=dy/d*spd;
    c.dir=Math.abs(dx)>0.5 ? Math.sign(dx) : 0;
    c.walking=true; c.walk+=0.22*(c.spd||1);
    return false;
  },

  update(){
    const L=this.list;

    // novos clientes entram pela porta e vão para uma mesa vazia
    const alive=L.filter(c=>c.state!=="leaving");
    if(alive.length<this.maxNow()){
      if(--this.spawnCd<=0){
        const n=this.spawn();
        this.spawnCd = n ? this.nextGap(n) : 60;
      }
    } else if(this.spawnCd<60) this.spawnCd=60;

    // dinheiro esperando na mesa
    this.tables.forEach(s=>{ s.piles.forEach(p=>p.age++); });

    for(let i=L.length-1;i>=0;i--){
      const c=L[i];
      c.t++; c.walking=false; c.talking=false;
      if(c.say && --c.sayT<=0) c.say=null;
      if(c.shake>0) c.shake--;
      if(c.angry>0) c.angry--;
      c.parts.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; p.vy+=0.18; p.life--; });
      c.parts=c.parts.filter(p=>p.life>0);
      c.fx.forEach(f=>{ f.y-=0.5; f.life--; });
      c.fx=c.fx.filter(f=>f.life>0);

      switch(c.state){
        case "entering": {
          if(this.walk(c)){ c.state="sitting"; c.sitT=0; c.fx0=c.x; c.fy0=c.y; c.dir=c.face; c.t=0; }
          break;
        }
        case "sitting": {            // puxa a cadeira e senta
          c.sitT++;
          const p=Math.min(1,c.sitT/18), e=p*p*(3-2*p);
          c.x=c.fx0+(c.seat.sx-c.fx0)*e; c.y=c.fy0+(c.seat.sy-c.fy0)*e;
          if(p>=.5) c.seated=true;
          if(p>=1){ c.state="waiting"; c.t=0; }
          break;
        }
        case "ordering": {
          const full=c.name+": "+c.greet, items=Object.keys(c.order).filter(k=>c.order[k]).length;
          if(c.typed<full.length){
            const before=Math.floor(c.typed);
            c.typed=Math.min(full.length,c.typed+0.6); c.talking=true;
            if(Math.floor(c.typed)!==before && Math.floor(c.typed)%2===0) SFX.blip();
          } else {
            const before=Math.ceil(c.iconT/16);
            c.iconT++;
            if(Math.ceil(c.iconT/16)!==before && before<items) SFX.place();
            if(c.iconT>=items*16+10){ c.state="waitFood"; c.t=0; }
          }
          break;
        }
        case "receiving": {
          c.rt++;
          if(c.rt>=34){ c.state="eating"; c.et=0; }
          break;
        }
        case "eating": {
          const P=CUST_BITE; c.et++;
          const k=Math.floor((c.et-1)/P), ph=((c.et-1)%P)/P;
          if(k<CUST_EATEN.length && ph>=0.3 && c.biteDone<k){
            c.biteDone=k; c.eaten=CUST_EATEN[k];
            c.pizzaImg=cuPizzaBite(c.pizza,c.eaten);
            SFX.munch();
            for(let n=0;n<6;n++) c.parts.push({x:c.x+uiRnd(-4,4),y:c.y-38,vx:uiRnd(-1.6,1.6),vy:uiRnd(-2.6,-0.8),life:26,col:cuPick(["#e5ac7e","#ffd43b","#c92a2a"])});
            c.fx.push({txt:(k%2?"MMM~":"NHAC!"),x:c.x+(c.face>0?18:-46),y:c.y-62,life:30});
          } else if(k<CUST_EATEN.length && ph>=0.45 && ph<0.62 && c.et%9===0) SFX.munch();
          if(c.et>=P*CUST_EATEN.length+6){
            c.state="finishing"; c.ft=0; c.t=0;
            c.say={text:cuPick((c.sp&&SPECIALS[c.sp].bye)||CUST_TXT.bye),col:"#1a0f08"}; c.sayT=42;
            SFX.ready();
          }
          break;
        }
        case "finishing": {          // acena e deixa o dinheiro na mesa
          c.ft++;
          if(c.ft===24){
            const s=this.tables[c.seat.ti];
            let amt=Math.round((c.pay||CUST_PRICE)*(c.payMul||1));
            if(c.grp && c.grp.bonus && !c.grp.paid){ c.grp.paid=true; amt+=c.grp.bonus; toast("🎈 Turma completa! +$"+c.grp.bonus, Math.max(10,c.x-40), Math.max(30,c.y-90), "#ff8fb8", false); achEvent("kids"); }
            if(c.sp==="critic"){ c.fx.push({txt:"★ 2x!",x:c.x+(c.face>0?18:-46),y:c.y-62,life:40}); achEvent("critic"); }
            else if(c.sp==="elder"){ c.fx.push({txt:"+GORJETA!",x:c.x+(c.face>0?18:-70),y:c.y-62,life:40}); achEvent("elder"); }
            s.piles.push({amt:amt, age:0, side:c.seat.side, row:c.seat.row});
            SFX.place();
          }
          if(c.ft>=46){
            c.state="standing"; c.sitT=0; c.say=null; c.fx0=c.x; c.fy0=c.y; c.t=0;
            const s=this.tables[c.seat.ti];       // a mesa só fica livre depois que todos saírem e o dinheiro for pego
            s.custs=s.custs.filter(x=>x!==c);
          }
          break;
        }
        case "standing": {           // levanta da cadeira
          c.sitT++;
          const p=Math.min(1,c.sitT/14), e=p*p*(3-2*p);
          c.x=c.fx0+(c.seat.ax-c.fx0)*e; c.y=c.fy0+(c.seat.ay-c.fy0)*e;
          if(p>=.5) c.seated=false;
          if(p>=1){ c.state="leaving"; c.path=this.leavePath(c); c.pi=0; c.dir=c.seat.drive?1:-c.face; }
          break;
        }
        case "leaving": {
          if(this.walk(c)) L.splice(i,1);
          break;
        }
        default: break;   // waiting / waitFood: parado, só respira
      }
    }
  },

  /* tudo que fica "na mesa": pizza, dinheiro e o cliente sentado (desenhado junto com a mesa) */
  drawTable(g,ti){
    const t=TABLE_LIST[ti], s=this.tables[ti];
    g.imageSmoothingEnabled=false;
    if(t.drive){
      s.piles.forEach(p=>cuMoney(g,t.x+TABLE_W/2-2,t.y+16,p.age));
      this.list.filter(cu=>cu.seat.ti===ti && this.atTable(cu)).forEach(cu=>cuSprite(g,cu));
      return;
    }
    const PS=G.hard?28:44;      // no difícil as pizzas são menores para caberem 4 lugares
    s.custs.forEach(c=>{
      const row=c.seat.row, side=c.seat.side;
      const px=G.hard ? (side<0 ? t.x+1 : t.x+TABLE_W-1-PS) : t.x+8, py=t.y+(row?58:8);
      if(c.pizzaImg){
        if(c.state==="receiving"){
          const p=Math.min(1,c.rt/24), e=1-Math.pow(1-p,3);
          g.drawImage(c.pizzaImg,px,Math.round(py-56*(1-e)),PS,PS);
        } else if(c.state==="eating" && c.eaten<8){
          g.drawImage(c.pizzaImg,px,py,PS,PS);
        }
      }
      if(c.order && (c.state==="receiving"||c.state==="eating")){
        const dk=DRINK_KEYS.find(k=>c.order[k]);
        if(dk){
          if(G.hard) drawTableCup(g,side<0?t.x+11:t.x+42,py+PS+3,ING_INFO[dk].cup);
          else drawTableCup(g,t.x+49,py+30,ING_INFO[dk].cup);
        }
      }
    });
    s.piles.forEach(p=>cuMoney(g,G.hard?(p.side<0?t.x+16:t.x+44):t.x+TABLE_W/2-2,t.y+(p.row?76:28),p.age));
    this.list.filter(cu=>cu.seat.ti===ti && this.atTable(cu)).sort((a,b)=>a.y-b.y).forEach(cu=>cuSprite(g,cu));
  },
  drawBubbles(g){
    const pr=c=> c.say ? 1 : ((c.state==="ordering"||c.state==="waitFood") ? 2 : 0);
    this.list.filter(c=>c.seated || (c.late && c.say)).sort((a,b)=>pr(a)-pr(b)).forEach(c=>{
      if(c.say) cuSayBubble(g,c);
      else if(c.state==="ordering"||c.state==="waitFood") cuOrderBubble(g,c);
      else if(c.state==="waiting") cuAttention(g,c);
      if(c.fx.length){
        g.save(); g.font="bold 10px monospace"; g.textAlign="left"; g.textBaseline="alphabetic";
        c.fx.forEach(f=>{ g.fillStyle="#1a0f08"; g.fillText(f.txt,f.x+1,f.y+1); g.fillStyle="#ffd34a"; g.fillText(f.txt,f.x,f.y); });
        g.restore();
      }
    });
    this.list.forEach(c=>{ if(c.patMax>0 && PAT_STATES.indexOf(c.state)>=0) cuPatBar(g,c); });
    this.list.forEach(c=>{ if(c.sp && c.state!=="leaving" && !c.late) cuSpecialTag(g,c); });
    this.tables.forEach((s,ti)=>{ const p=s.piles.find(p=>p.age>=18); if(p) cuMoneyTag(g,ti,p); });
  }
};

/* ---------- AJUDANTE: contratado na loja, faz tudo que o jogador faz, só que devagar ---------- */
const EMP_WAGE_BASE=12, EMP_WAGE_GIGA=10, EMP_PRICE_GIGA=60;   // $ por minuto (giga: mais barato, para dar para contratar os 5)
function empWage(){ return G.giga ? EMP_WAGE_GIGA : EMP_WAGE_BASE; }
const EMP_STAND=[{x:150,y:420},{x:450,y:480},{x:730,y:400}], EMP_KITCHEN={x:856,y:480};
function empKitchen(e){ return G.giga ? {x:1170,y:480+((e.idx||0)-2)*38} : EMP_KITCHEN; }
function empStand(ti){
  if(G.giga){ const t=TABLE_LIST[ti]; return t.drive ? {x:t.x+10,y:t.y-40} : {x:t.x+92,y:t.y+30}; }
  if(!G.hard) return EMP_STAND[ti];
  const t=TABLE_LIST[ti];
  return {x:t.x+90, y: t.y<300 ? 290 : 476};
}
function payWage(){
  if(!G.emp.hired) return;
  const n=Math.max(1,G.emp.n||1);
  G.emp.acc+=empWage()*n/60;
  while(G.emp.acc>=1 && G.money>=1){ G.money--; G.emp.acc--; }
  if(G.emp.acc<1) return;
  if(!G.giga){   // modos antigos: sem dinheiro, o ajudante pede demissão na hora
    G.emp.hired=false; G.emp.n=0; G.emp.acc=0;
    showMessage('Sem dinheiro para pagar o ajudante! Ele pediu demissão.',2800,false,PR.RESULT,'err'); return;
  }
  // giga: o salário atrasado vira dívida; só depois de ~30s sem pagar UM ajudante pede demissão (nunca todos de uma vez)
  if(G.emp.acc>=empWage()*n/2){
    G.emp.acc=0;
    if(G.emp.n>1){ G.emp.n--; showMessage('Sem dinheiro para pagar a equipe! Um ajudante pediu demissão.',2800,false,PR.RESULT,'err'); }
    else { G.emp.hired=false; G.emp.n=0; showMessage('Sem dinheiro para pagar o ajudante! Ele pediu demissão.',2800,false,PR.RESULT,'err'); }
  }
}
const EMP={
  x:856,y:480,w:34,h:46,speed:1.15,dir:'left',walking:false,wf:0,active:false,
  state:'idle',path:[],cust:null,order:null,carry:false,timer:0,tgt:-1,
  reset(){ this.active=G.emp.hired; const k=empKitchen(this); Object.assign(this,{x:k.x,y:k.y,dir:'left',state:'idle',path:[],cust:null,order:null,carry:false,timer:0,tgt:-1,walking:false}); },
  go(p){
    const pts=[];
    if(G.giga){   // giga: anda pelos corredores livres entre as fileiras de mesas
      const L=[372,552].reduce((b,v)=>Math.abs(v-p.y)<Math.abs(b-p.y)?v:b,372);
      if(Math.abs(this.y-L)>1) pts.push([this.x,L]);
      if(Math.abs(this.x-p.x)>1) pts.push([p.x,L]);
      pts.push([p.x,p.y]); this.path=pts; return;
    }
    if(G.hard){   // difícil: anda pelo corredor livre entre as duas fileiras de mesas
      const L=372;
      if(Math.abs(this.y-L)>1) pts.push([this.x,L]);
      if(Math.abs(this.x-p.x)>1) pts.push([p.x,L]);
      pts.push([p.x,p.y]); this.path=pts; return;
    }
    if(Math.abs(this.y-480)>1) pts.push([this.x,480]); pts.push([p.x,480]); if(p.y!==480) pts.push([p.x,p.y]); this.path=pts;
  },
  move(){
    const w=this.path[0]; if(!w) return true;
    const dx=w[0]-this.x, dy=w[1]-this.y, d=Math.hypot(dx,dy);
    if(d<=this.speed){ this.x=w[0]; this.y=w[1]; this.path.shift(); return this.path.length===0; }
    this.x+=dx/d*this.speed; this.y+=dy/d*this.speed; this.walking=true; this.wf+=0.12;
    this.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');
    return false;
  },
  update(){
    if(!G.emp.hired){ this.active=false; return; }
    if(!this.active) this.reset();
    this.walking=false;
    this.speed=1.15*(1+0.3*G.up.empspd)*(G.giga?1.25:1);
    if(this.cust && this.cust.late){ this.cust=null; this.order=null; this.carry=false; this.state='idle'; this.path=[]; }  // cliente foi embora
    switch(this.state){
      case 'idle': {
        let mt=-1; for(let i=0;i<TABLE_LIST.length;i++){ if(CUST.moneyReady(i) && !EMPS.some(e=>e!==this && e.state==='toMoney' && e.tgt===i)){ mt=i; break; } }
        if(mt>=0){ this.tgt=mt; this.state='toMoney'; this.go(empStand(mt)); break; }
        const c=CUST.list.find(c=>c.state==='waiting' && !c.emp);
        if(c){ c.emp=true; this.cust=c; this.state='toCust'; this.go(empStand(c.seat.ti)); }
        break; }
      case 'toMoney': if(this.move()){ collectMoney(this.tgt); this.state='idle'; } break;
      case 'toCust': if(this.move()){
        const c=this.cust;
        if(c.state==='waiting'){ this.order=generateOrder(); CUST.takeOrder(c,this.order); c.pay=calcPay(this.order); SFX.order(); this.state='toKitchen'; this.go(empKitchen(this)); }
        else { c.emp=false; this.cust=null; this.state='idle'; }
      } break;
      case 'toKitchen': if(this.move()){ this.state='cooking'; this.timer=Math.round(300*Math.pow(0.75,G.up.empck)); } break;
      case 'cooking': if(--this.timer<=0){ this.carry=true; SFX.ready(); this.state='toTable'; this.go(empStand(this.cust.seat.ti)); } break;
      case 'toTable': if(this.move()) this.state='waitServe'; break;
      case 'waitServe': if(this.cust.state==='waitFood'){
        CUST.onDelivered(this.order,this.cust); SFX.deliverSuccess();
        this.carry=false; this.cust=null; this.order=null; this.state='idle';
      } break;
    }
  },
  draw(g){
    const cx=this.x+this.w/2;
    drawChibiSprite(g,cx,this.y+this.h,2.65,G.character==='male'?'female':'male',this.dir,this.walking?this.wf:0,this.carry,{noCustom:true});
    g.save(); g.font='bold 10px monospace'; g.textAlign='center';
    g.fillStyle='#1a0f08'; g.fillText('AJUDANTE',cx+1,this.y-5);
    g.fillStyle='#ffd34a'; g.fillText('AJUDANTE',cx,this.y-6);
    g.restore();
  }
};

/* equipe: no modo giga dá para contratar até 5 ajudantes (cada um é uma cópia do ajudante acima) */
const EMPS=[];
function empSync(){
  const n=G.emp.n||0;
  while(EMPS.length<n){ const e=Object.create(EMP); e.idx=EMPS.length; e.reset(); EMPS.push(e); }
  while(EMPS.length>n){ const e=EMPS.pop(); if(e.cust){ e.cust.emp=false; } }
}
function empResetAll(){ EMPS.forEach(e=>{ if(e.cust) e.cust.emp=false; }); EMPS.length=0; empSync(); }
function empUpdateAll(){ empSync(); EMPS.forEach(e=>e.update()); }

/* ---------- desenho da cena com ordenação por profundidade (pés no chão) ---------- */
function drawScene_orig(){
  try{catTick(performance.now()/1000);}catch(e){}
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(BG,0,0);
  drawCounter(ctx);
  const items=[];
  TABLE_LIST.forEach((t,i)=>{
    items.push({y:t.y+TABLE_H+6, draw:()=>{
      ctx.drawImage(TABLE_CANVASES[i],t.x-34,t.y-36);
      CUST.drawTable(ctx,i);
    }});
  });
  // clientes andando (entrando / saindo)
  CUST.list.forEach(c=>{
    if(!CUST.atTable(c)) items.push({y:c.y, draw:()=>cuSprite(ctx,c)});
  });
  items.push({y:PLANT.y+PLANT.h, draw:()=>drawPlant(ctx,PLANT.x,PLANT.y)});
  items.push({y:catSortY(), draw:()=>catDraw(ctx)});
  items.push({
    y:player.y+player.h,
    draw:()=>drawChibiSprite(
      ctx,
      player.x+player.w/2,
      player.y+player.h,
      2.65,
      G.character,
      player.dir,
      player.walking ? walkFrame : 0,
      G.carryingPizza
    )
  });
  EMPS.forEach(e=>{ if(e.active) items.push({y:e.y+e.h, draw:()=>e.draw(ctx)}); });
  items.sort((a,b)=>a.y-b.y).forEach(it=>it.draw());
  CUST.drawBubbles(ctx);
}




/* =========================================================
   ORDER GENERATION
========================================================= */
function generateOrder(){
  const order={}; ALL_KEYS.forEach(k=>order[k]=false); order.molho=true;
  PIZZA_KEYS.forEach(k=>{ if(k!=="molho" && G.unlocked.includes(k)) order[k]=Math.random()<0.65; });
  const dr=DRINK_KEYS.filter(k=>G.unlocked.includes(k));
  if(dr.length && Math.random()<0.6) order[cuPick(dr)]=true;
  return order;
}
function calcPay(order){
  let p=10+2*G.up.tip;                       // pizza só com molho: $10
  Object.keys(order).forEach(k=>{ if(order[k] && k!=="molho") p+=ING_INFO[k].drink?6:5; });  // +$5 por ingrediente, +$6 por bebida
  if(G.rushLeft>0) p=Math.round(p*1.5);      // hora do rush
  return p;
}
function startRush(){
  G.rushLeft=20; SFX.bell(); CUST.spawnCd=Math.min(CUST.spawnCd,20);
  showMessage("🔥 HORA DO RUSH! Pedidos pagam +50% por 20s!",2600,false,PR.DELIVERY);
}
function orderLabel(order){
  const parts=[];
  Object.keys(order).forEach(k=>{
    if(order[k]) parts.push(ING_INFO[k].emoji+" "+ING_INFO[k].label);
  });
  return parts.join(" + ");
}
