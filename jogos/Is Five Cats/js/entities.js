/* Is Fives Cats — js/entities.js
 * Sprites e entidades: gatos jogáveis (spritesheet de corrida), cachorros comuns, Cachorro Caramelo
 * (spritesheet de 8 quadros, espelhado), NPCs (Gato Sábio), fios/novelos e o BOSS Cachorrão (arena, IA, HP, stun, desenho).
 */

// ===== IMAGE MAPPING · GATOS: sprites anexados na ordem Banguela, Síria, Luke, Poseidon e Anakim =====
const CATIMG={banguela:'cat_banguela', branco:'cat_branco', luke:'cat_luke', poseidon:'cat_poseidon', siames:'cat_siames', sabio:'cat_sabio'}; // branco=Síria, siames=Anakim, sabio=Gato Sábio (v3.5: antigo mago/sábio)
const cache={};
function cat(n,pose,f){ // devolve canvas 128x128 (sprite na grade 4x); poses = transformações do mesmo sprite
    const k=n+pose+f; if(cache[k]) return cache[k];
    if(pose=='run'){ const r=runCat(n,f); return IMG.catrun?(cache[k]=r):r; } // Lógica de fatiamento dos 6 frames do spritesheet (ver runCat)
    if(pose=='jump'){ const r=runCat(n,0); return IMG.catrun?(cache[k]=r):r; } // pulo: usa o quadro de corpo totalmente esticado do spritesheet (sem deformar o sprite parado)
    const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'); x.imageSmoothingEnabled=false;
    const im=IMG[CATIMG[n]]; if(!im) return c;
    const sw=im.width*4, sh=im.height*4;
    x.translate(64,124);
    if(pose=='sit'){ const sq=(f%2)?4:0; x.scale(1,(sh-sq)/sh); }                         // respiração (achata 1 pixel)
    else { x.scale(.92,1.08); x.rotate(-.05); }                                            // pulo: esticar
    x.drawImage(im,-sw/2,-sh,sw,sh);
    if(n=='sabio'){ // ★ BARBA DO GATO SÁBIO (v3.6): barbinha branca desenhada no Canvas sobre o queixo do sprite (23x26 px, escala 4x; queixo em x=9,5 e y=12,5 do sprite)
        const bx=px=>-sw/2+px*4, by=py=>-sh+py*4;                // coordenadas do sprite -> canvas (já dentro da respiração/pulo)
        x.beginPath(); x.moveTo(bx(7.7),by(12.6));
        x.quadraticCurveTo(bx(7.5),by(15.4),bx(9.5),by(17.3));   // lado esquerdo até a ponta
        x.quadraticCurveTo(bx(11.5),by(15.4),bx(11.3),by(12.6)); // lado direito de volta
        x.quadraticCurveTo(bx(9.5),by(13.4),bx(7.7),by(12.6));   // borda de cima (linha da boca)
        x.closePath(); x.fillStyle='white'; x.fill(); x.lineWidth=1.6; x.strokeStyle='#a99bc4'; x.stroke(); // contorno lilás p/ destacar do pelo branco
        x.beginPath(); x.moveTo(bx(8.6),by(14.0)); x.lineTo(bx(8.9),by(15.7)); x.moveTo(bx(9.5),by(14.3)); x.lineTo(bx(9.5),by(16.5)); x.moveTo(bx(10.4),by(14.0)); x.lineTo(bx(10.1),by(15.7));
        x.lineWidth=1; x.strokeStyle='#cfc6e0'; x.stroke();      // fios da barba
    }
    return cache[k]=c;
}

// ===== CICLO DE CORRIDA (run cycle) =====
// Os sprites anexados são imagens únicas. Aqui geramos RUN_N quadros por ciclo de passada (pernas alternadas, corpo quicando,
// tronco inclinado e cauda balançando) para que gatos e cachorros CORRAM de verdade em vez de deslizar como uma foto parada.
const RUN_N=8; // quadros por ciclo completo de corrida
// Pose de uma perna na fase u (0..1): 1ª metade = apoio (pé desliza para trás no chão); 2ª = balanço (pé sobe e vai para frente)
function stepPose(u,S,L){ u=((u%1)+1)%1; if(u<.5) return {x:S*(1-4*u), y:0}; const s=(u-.5)*2; return {x:-S+2*S*s, y:L*Math.sin(Math.PI*s)}; }
// ===== CORRIDA DOS GATOS JOGÁVEIS: SPRITESHEET DE 6 QUADROS (substitui o antigo gerador procedural deformado) =====
// Cada quadro é um QUADRADO de CAT_SIZE x CAT_SIZE px; os 6 ficam lado a lado (frameX = 0..5) numa faixa de 264x44 px.
const CAT_RUN_N=6;     // quantidade de quadros do ciclo de corrida dos gatos (cachorros/chefe continuam com RUN_N)
const CAT_SIZE=44;     // largura = altura de cada quadro no spritesheet (sempre quadrado => sem deformação)
const CAT_STAGGER=9;   // staggerFrames: a cada 9 unidades de distância andada (p.ph) troca de quadro => a velocidade da animação acompanha o deslocamento
function catRunFrame(ph){ return Math.floor((ph||0)/CAT_STAGGER)%CAT_RUN_N; } // frameX atual a partir da distância percorrida
// Paleta-base do spritesheet (ordem fixa) e paleta de cada skin: contorno, pelagem, sombra, coleira, tom médio, pontas, brilho do olho, olho, tag, tag escura, focinho
const CAT_BASE=['#1c0409','#efe1d9','#dcccc5','#c8b3a9','#ceaa90','#86634f','#f2edef','#64abea','#facd56','#eba528','#e89696'];
const CAT_SKINPAL={ // siames (Anakim) = cores originais do spritesheet; as demais trocam só as cores (mesma silhueta e mesmos quadros)
    banguela:['#121111','#363636','#2c2c2c','#a9645d','#2e2e2e','#242323','#dfe8b0','#97ac58','#f0c040','#c88a20','#a9645d'],
    branco:  ['#5a2a30','#ffffff','#f4ecee','#f2b0cc','#f3e4e8','#e8d6dc','#ffffff','#5aaef0','#f0c040','#e0a020','#f4a0a8'],
    luke:    ['#4a2a2e','#b8bab8','#a4a6a4','#e8c030','#a0a2a0','#7a7c7a','#ffffff','#e6d060','#f08cb0','#d06890','#f0a0a8'],
    poseidon:['#3e000b','#ff8344','#f26f30','#4aa0f0','#ea6a28','#c8501a','#ffffff','#8bc34a','#f0c040','#d09020','#f08888']
};
const catSheets={};
function catSheet(n){ // devolve a faixa de 6 quadros já recolorida para a skin n (gerada uma única vez e guardada em cache)
    if(catSheets[n]) return catSheets[n];
    const im=IMG.catrun; if(!im) return null;
    const c=document.createElement('canvas'); c.width=im.width; c.height=im.height; const x=c.getContext('2d'); x.imageSmoothingEnabled=false; x.drawImage(im,0,0);
    const pal=CAT_SKINPAL[n];
    if(pal){ // recolore por correspondência exata de cor (o PNG usa só 11 cores fixas)
        const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
        const map={}; CAT_BASE.forEach((h,i)=>{ const b=rgb(h); map[(b[0]<<16)|(b[1]<<8)|b[2]]=rgb(pal[i]); });
        const id=x.getImageData(0,0,c.width,c.height), d=id.data;
        for(let i=0;i<d.length;i+=4){ if(!d[i+3]) continue; const t=map[(d[i]<<16)|(d[i+1]<<8)|d[i+2]]; if(t){ d[i]=t[0]; d[i+1]=t[1]; d[i+2]=t[2]; } }
        x.putImageData(id,0,0);
    }
    return catSheets[n]=c;
}
function runCat(n,f){ // quadro f (0..CAT_RUN_N-1) da corrida do gato n => canvas 128x128 (cada quadro quadrado é esticado igualmente em X e Y)
    const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'); x.imageSmoothingEnabled=false;
    const sh=catSheet(n); if(!sh) return cat(n, 'sit', f);
    const frameX=((f%CAT_RUN_N)+CAT_RUN_N)%CAT_RUN_N; // índice do quadro na faixa
    x.drawImage(sh, frameX*CAT_SIZE,0,CAT_SIZE,CAT_SIZE, 0,0,128,128); // recorte exato do quadrado (sx,sy,sw,sh) => destino 128x128 sem distorção
    return c;
}
// Cachorros (e o Cachorrão): 4 pernas em fases alternadas (balanço de pé + levantada) e tronco/cabeça subindo e descendo.
// As linhas das pernas (a partir de y=46 do sprite) são recortadas e deslocadas mais quanto mais perto do pé (efeito pêndulo).
function dogLegs(im,f,o={}){
    const c=document.createElement('canvas'); c.width=71; c.height=64; const x=c.getContext('2d'); x.imageSmoothingEnabled=false;
    const w=im.width, h=im.height, top=46, S=o.S||3, L=o.L||3, ph=f/RUN_N, bob=-Math.round(Math.abs(Math.sin(ph*6.2832))), B0=1;
    c._bob=bob;
    x.drawImage(im,0,0,w,top,0,B0+bob,w,top);                              // tronco + cabeça
    const edges=[0,22,34,48,w], off=[0,.5,0,.5];                            // 4 grupos de colunas = 4 pernas
    for(let gi=0;gi<4;gi++){
        const st=stepPose(ph+off[gi],S,L), x0=edges[gi], gw=edges[gi+1]-x0;
        const dest=r=>{ const t=(r-top)/(h-1-top); return B0+r+Math.round(bob*(1-t)-st.y*t); };
        for(let r=top;r<h;r++){
            const t=(r-top)/(h-1-top), dx=Math.round(st.x*t), y0=dest(r), y1=r<h-1?dest(r+1):y0+1, dh=Math.max(1,Math.min(3,y1-y0));
            x.drawImage(im,x0,r,gw,1,x0+dx,y0,gw,dh);
        }
    }
    return c;
}


// Lógica de desbloqueio do Luke e Poseidon: skins liberadas após encontrá-los
const SKINS=['banguela','branco','luke','poseidon'], SKIN_NAME={banguela:'Banguela',branco:'Síria',luke:'Luke',poseidon:'Poseidon',siames:'Anakim'}; // nomes padronizados (gato branco = Síria)
const isUnlocked=n=>n=='banguela'||(n=='branco'&&S.unlockedWhite)||(n=='luke'&&S.unlockedLuke)||(n=='poseidon'&&S.unlockedPoseidon);


function mkDog([a,b,y]){
    const pl=plats.find(([px,py,pw])=>py==y && a<px+pw && b>px);
    if(pl){ a=Math.max(a,pl[0]); b=Math.min(b,pl[0]+pl[2]); }
    // Vida ajustada para 3
    return {x:a, y:y-DH, gy:y, a, b, d:1, hp:3, cool:0, ph:0}; // ph = distância andada (anima as pernas) // gy = topo da plataforma (Y fixo)
}


// ===== IMAGE MAPPING · CACHORROS: pitbull anexado como sprite base (dog1..dog5 = fases 1..5) =====
// Expressão de raiva (sobrancelhas, olhos vermelhos, presas, veia na testa) + roupa: 1 Rio (camisa do Brasil), 2 Egito (nemes),
// 3 Portugal (chapéu de navegador + listras), 4 Japão (hachimaki + haori), 5 Ártico (ROUPAS DE ELFO: gorro pontudo, túnica verde, cinto)
const DW=42, DH=30; // caixa de colisão dos cachorros (sprite maior que o antigo)
// ★ v4.4 · ANIMAÇÃO DO CACHORRO CARAMELO (Fase 1) COM SPRITE SHEET REAL: 8 quadros de caminhada (faixa 8x1) já recortados, sem fundo xadrez,
// todos voltados para a DIREITA e com as patas apoiadas na mesma linha do chão. O ciclo percorre os 8 quadros em ordem e fecha em loop (7 -> 0).
// Cadência por DISTÂNCIA andada (d.af acumula sp/passo): ele só troca de pata quando realmente anda, sem "deslizar" nem acelerar sozinho.
const CARAM_N=8, CARAM_CW=124, CARAM_CH=100;   // nº de quadros e tamanho de cada quadro na faixa (px)
const CARAM_PASSO=5.2;      // px andados por quadro na patrulha (0,8 px/tick => ~9 quadros/s, passo natural)
const CARAM_PASSO_ATK=3.6;  // px andados por quadro na investida (1,1 px/tick => ~18 quadros/s, trote rápido)
const CARAM_EYE_X=100, CARAM_EYE_Y=[19.2,19.2,19.2,18,18.5,18.5,18.5,18.4]; // ★ v4.5 · posição do olho (px do quadro original 124x100) medida em cada um dos 8 quadros
function caramFrame(f,fl,a){ // f = quadro 0..7; fl=1 => flash branco ao ser atingido; a=1 => investida (corpo levemente inclinado p/ frente)
    // Fixa o brilho do olho depois de reduzir cada quadro para a metade.
    const sh=IMG.caramelo, c=document.createElement('canvas'); c.width=71; c.height=64; const x=c.getContext('2d'); // tamanho final 71x64 (1:1 no render)
    
    x.save(); x.translate(35,60); if(a) x.rotate(.05); // pivô nos pés: a investida inclina o corpo sem tirar as patas do chão
    x.drawImage(sh, f*CARAM_CW,0,CARAM_CW,CARAM_CH, -31,-49,62,50); // recorte exato do quadro f (sx,sy,sw,sh) -> destino reduzido (dx,dy,dw,dh)
    const ex=Math.round(-31+CARAM_EYE_X*.5), ey=Math.round(-49+CARAM_EYE_Y[f]*.5); // centro do olho no destino
    x.fillStyle='#1a0e06'; x.fillRect(ex-1,ey-1,3,3);                  // olho escuro, proporcional à cabeça
    x.fillStyle='#ffffff'; x.fillRect(ex,ey-1,1,1);                    // brilho do olho
    x.restore();
    if(fl){ x.globalCompositeOperation='source-atop'; x.fillStyle='#fff'; x.fillRect(0,0,71,64); }
    return c;
}
function dogSpr(ph,f,fl,a=0){ // f = quadro (0..RUN_N-1) do ciclo de corrida; fl=1 => flash branco ao ser atingido; a=1 => investida (só Caramelo)
    const k='d'+ph+f+fl+(ph==1?a:0); if(cache[k]) return cache[k];
    if(ph==1 && IMG.caramelo) return cache[k]=caramFrame(f,fl,a); // ★ v4.2 · Fase 1 usa o Cachorro Caramelo (animado)
    const im=IMG['dog'+ph]; if(!im){ const e=document.createElement('canvas'); e.width=71; e.height=64; return e; }
    const c=dogLegs(im,f); // 4 pernas alternando + tronco balançando (ver dogLegs)
    if(fl){ const x=c.getContext('2d'); x.globalCompositeOperation='source-atop'; x.fillStyle='#fff'; x.fillRect(0,0,71,64); }
    return cache[k]=c;
}

function drawNpc(n,pos,label){ // NPC virado para o jogador
    g.save(); g.translate(pos[0]+32,pos[1]-56); g.scale(-1,1); spr(cat(n,'sit',Math.floor(L.t/30)%2),0,0,64,64); g.restore();
    tx(label, pos[0],pos[1]-62, 11, '#fff', 'center');
}

// Ajuste visual do fio dourado: fio torto flutuando
function drawFio(x,y,k=1){
    g.save(); g.translate(x,y); g.scale(k,k); g.rotate(-.35+Math.sin(FXFR()/25)*.12);
    g.shadowColor='#ffd36b'; g.shadowBlur=S.calm?0:8; /* ACESSIBILIDADE: sem brilho/balanço no fio */ g.lineCap='round'; g.lineJoin='round';
    const path=()=>{ g.beginPath(); g.moveTo(-16,5); g.bezierCurveTo(-12,-11,-5,11,0,-2); g.bezierCurveTo(5,-13,9,9,14,-6); g.bezierCurveTo(18,-12,21,1,15,2); };
    g.strokeStyle='#b8860b'; g.lineWidth=5; path(); g.stroke();
    g.shadowBlur=0; g.strokeStyle='#ffd36b'; g.lineWidth=3; path(); g.stroke();
    g.strokeStyle='#fff2b0'; g.lineWidth=1; path(); g.stroke();
    g.restore();
}

// ===== IMAGE MAPPING · NOVELO DOURADO: imagem anexada (com aura) =====
function drawBall(cx,cy,r){
    const im=IMG.yarn; if(!im){ g.fillStyle='#ffc83d'; g.beginPath(); g.arc(cx,cy,r,0,7); g.fill(); return; }
    const w=r*2.56, h=w*im.height/im.width; g.drawImage(im,cx-w/2,cy-h/2,w,h);
}

// Novelo dourado gigante: 4 fios convergem e formam a bola
function drawGiantBall(a){
    const cx=W/2, cy=128, m=Math.min(1,a/60);
    if(m<1){
        g.strokeStyle='#ffc83d'; g.lineWidth=3;
        [[-140,-20],[140,-20],[-140,20],[140,20]].forEach(([dx,dy])=>{ g.beginPath(); g.arc(cx+dx*(1-m),cy+dy*(1-m),8,0,7); g.stroke(); });
        g.lineWidth=1;
    } else {
        drawBall(cx,cy,Math.min(30,14+(a-60)*.4)); // novelo (imagem anexada)
    }
}


// =====================================================================================================
// ===== BOSS FINAL · CACHORRÃO (arena do Templo da Sabedoria) =====
// Fluxo: pega o último Fio Dourado -> startBoss() -> chefe despenca (enter) -> diálogo (intro) -> luta (fight)
//        100% COMBATE FÍSICO (v3.6: quiz removido) -> chefe derrotado foge correndo (win) -> startFinal() (cutscene final já existente)
// O Cachorrão NÃO aparece no mapa: só nas cutscenes e nesta arena (tela fixa própria; o level design da fase 5 não é tocado).
// =====================================================================================================
const BA={GY:300, plats:[[50,205,110],[480,205,110],[265,150,110]]};   // chão e plataformas de refúgio da arena
// ★ HP DO BOSS REBALANCEADO (v3.6): sem perguntas, só os novelos de ataque matam o Cachorrão.
//   v3.7: com a janela de stun maior o jogador acerta bem mais novelos por ciclo, então o HP subiu de 60 para 120 (3 de dano por novelo = 40 acertos).
//   Estimativa: ~5 acertos por ciclo de ataque (~5-7 s) => luta de ~45-70 s. Abaixo de 50% de vida ele entra em FÚRIA (mais rápido).
const BOSS_HP=120, DMG_YARN=3;                                             // vida total do chefe | dano de cada novelo acertado
// ★ TEMPO DE STUN EXPANDIDO (v3.7), em ticks (60 = 1 s). Antes: 75 (canto) e 60 (pisada). Agora o chefe fica TONTO ~4,5 s no canto após bater na parede:
const STUN_CANTO=270, STUN_CANTO_FURIA=190;                                // boss parado e tonto no canto (normal | em fúria)
const REST_PISADA=120, REST_PISADA_FURIA=85;                               // descanso após a pisada no chão (normal | em fúria)
// v3.6: QB (4 perguntas) NÃO é mais usado na luta; a lista só continua existindo porque o Banco de Perguntas (Modo DEV/LocalStorage) a semeia.
const QB=[
    {s:'Astronomia', q:'Qual é o planeta mais próximo do Sol?', o:['Vênus','Mercúrio','Marte','Terra'], a:1, e:'Mercúrio é o planeta mais próximo do Sol.'},
    {s:'Matemática', q:'Quanto é 12 × 12?', o:['124','132','144','156'], a:2, e:'12 × 12 = 144.'},
    {s:'Ciências', q:'Qual gás as plantas absorvem na fotossíntese?', o:['Gás carbônico','Oxigênio','Nitrogênio','Hélio'], a:0, e:'As plantas usam o gás carbônico (CO₂) para produzir seu alimento.'},
    {s:'Geografia', q:'Qual é o maior oceano da Terra?', o:['Atlântico','Índico','Ártico','Pacífico'], a:3, e:'O Pacífico cobre cerca de um terço da superfície do planeta.'}
];
const BD_INTRO=[
    {w:'d',t:'GRRR! Então foi você quem juntou todos os Fios Dourados!'},
    {w:'d',t:'Esse Novelo Gigante sempre foi MEU! Entregue-o agora!'},
    {w:'p',t:'Nunca! O novelo pertence a todos os gatos!'},
    {w:'d',t:'Então prove! Enfrente os meus dentes e lance seus novelos, se for capaz!'}
];
const BD_WIN=[
    {w:'d',t:'Argh... meu novelo... eu só queria um pouquinho de lã...'},
    {w:'p',t:'Nunca é tarde para aprender a dividir, Cachorrão!'}
];
let B=null;
const bossDlg=()=>S.m=='boss' && B && (B.ph=='intro' || (B.ph=='win' && B.ws==1));
const bdChars=()=>Math.max(0,Math.floor(B.dt*.8));
const btoast=s=>{ B.ts=s; B.tt=220; };

// --- sprite do Cachorrão: pitbull da fase 1 recolorido (camisa carmesim, detalhes roxos) + capa + coroa, desenhado em 2x ---
function rgb2hsl(r,g,b){ r/=255; g/=255; b/=255; const mx=Math.max(r,g,b), mn=Math.min(r,g,b), l=(mx+mn)/2, d=mx-mn; let h=0,s=0;
    if(d){ s=l>.5?d/(2-mx-mn):d/(mx+mn); h=mx==r?((g-b)/d+(g<b?6:0)):mx==g?(b-r)/d+2:(r-g)/d+4; h*=60; } return [h,s,l]; }
function hsl2rgb(h,s,l){ const k=n=>(n+h/30)%12, a=s*Math.min(l,1-l), f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1))); return [Math.round(f(0)*255),Math.round(f(8)*255),Math.round(f(4)*255)]; }
let bossSrc=null;
function bossBase(){
    if(bossSrc) return bossSrc;
    const im=IMG.dog1, c=document.createElement('canvas'); c.width=im.width; c.height=im.height; const x=c.getContext('2d'); x.drawImage(im,0,0);
    const id=x.getImageData(0,0,c.width,c.height), d=id.data;
    for(let i=0;i<d.length;i+=4){
        if(d[i+3]<40) continue; const mx=Math.max(d[i],d[i+1],d[i+2]), mn=Math.min(d[i],d[i+1],d[i+2]); if(mx-mn<45) continue; // cinzas/branco/preto não mudam
        const [h,s,l]=rgb2hsl(d[i],d[i+1],d[i+2]); if(h<35||h>170) continue;                                              // só amarelo/verde (a roupa)
        const [r,g2,b]=hsl2rgb(h<85?350:275, Math.min(1,s*.95), l*.8); d[i]=r; d[i+1]=g2; d[i+2]=b;
    }
    x.putImageData(id,0,0); return bossSrc=c;
}
function bossFrame(f,fl){ // quadro f do ciclo de corrida do chefe; fl=1 flash branco (dano), fl=2 silhueta escura (flashback)
    const k='B'+f+'_'+fl; if(cache[k]) return cache[k];
    const OX=29, c=document.createElement('canvas'); c.width=100; c.height=64; const x=c.getContext('2d'); x.imageSmoothingEnabled=false;
    if(!IMG.dog1) return c;
    const dog=dogLegs(bossBase(),f,{S:3.4,L:3.6}), bob=dog._bob, wv=Math.sin(f/RUN_N*6.2832)*2.2;
    x.fillStyle='#6a1230'; x.beginPath(); x.moveTo(OX+52,31+bob); x.lineTo(OX+20,29+bob+wv); x.lineTo(OX+2,44+bob+wv*1.6); x.lineTo(OX+10,52+bob+wv); x.lineTo(OX+30,50+bob); x.lineTo(OX+46,46+bob); x.closePath(); x.fill(); // capa ao vento
    x.drawImage(dog,OX,0);
    const cy=3+bob; x.fillStyle='#ffd36b'; x.fillRect(OX+41,cy+4,12,4); x.fillRect(OX+41,cy+1,2,3); x.fillRect(OX+46,cy-1,2,5); x.fillRect(OX+51,cy+1,2,3); // coroa
    x.fillStyle='#b8860b'; x.fillRect(OX+41,cy+7,12,1); x.fillStyle='#e0245e'; x.fillRect(OX+47,cy+5,2,2);
    if(fl){ x.globalCompositeOperation='source-atop'; x.fillStyle=fl==1?'#fff':'rgba(10,4,24,.78)'; x.fillRect(0,0,100,64); }
    return cache[k]=c;
}
function drawBossSpr(b){
    const dead=b.st=='dead', moving=b.st=='walk'||b.st=='charge'||(dead&&B.ws==2);
    const f=moving?Math.floor(b.ph/7)%RUN_N:0, fl=(!S.calm&&b.fl>0&&Math.floor(b.fl/2)%2==0)?1:0, S2=2;
    g.fillStyle='rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(b.x,BA.GY+3,Math.max(2,58*(1-(BA.GY-b.y)/400)),9,0,0,7); g.fill(); // Correção do travamento do Boss: raio negativo da sombra (b.y=-170 na entrada) lançava IndexSizeError e matava o loop
    g.save(); g.translate(b.x,b.y);
    if(b.st=='tele') g.translate(Math.sin(B.t*1.7)*2,0);                                // treme antes de atacar
    if(dead&&B.ws<2){ const tl=Math.min(.45,B.t/110*.45); g.rotate(-tl*(b.face<0?-1:1)); g.translate(0,Math.min(8,B.t/12)); } // cambaleia e tomba
    if(b.st=='roar') g.scale(1+.03*Math.sin(FXFR()/4),1);
    g.scale(b.face<0?-S2:S2, S2*(b.st=='tele'?.94:b.st=='slam'?.9:1)); g.imageSmoothingEnabled=false;
    g.drawImage(bossFrame(f,fl),-64,-58,100,64); /* ★ TRAVA DE SOLO: sprite 3 px mais baixo, as patas encostam na linha do chão (BA.GY) */       // pés exatamente em b.y
    if(!dead){ g.fillStyle=`rgba(255,40,40,${.45+.3*Math.sin(FXFR()/6)})`; [[8,-41],[19,-40]].forEach(([ex,ey])=>{ g.beginPath(); g.arc(ex,ey,3.2,0,7); g.fill(); }); } // olhos brilhando
    g.restore();
}

// --- lógica da luta ---
function startBoss(){
    // v3.6: o chefe não usa mais perguntas (qbApplyBoss() removido desta função)
    L.parts=[]; L.tt=0;
    L.t=Math.max(L.t,60); // v3.5 · BUGFIX (tela preta): drawLevel() cobre a tela de preto enquanto L.t<40; no atalho DEV o contador ficava em 0
    B={ ph:'enter', t:0, dl:BD_INTRO, di:0, dt:0, ws:0, coins:[], coinT:60,
        p:{x:70,y:BA.GY-28,vx:0,vy:0,w:26,h:28,face:1,on:1,hp:3,inv:0,ax:0,ph:0,lf:0},
        b:{x:520,y:-170,vy:0,vx:0,face:-1,st:'drop',t:0,wt:70,rest:60,hp:BOSS_HP,max:BOSS_HP,inv:0,fl:0,ph:0,next:'charge',rage:0,stun:0},
        shown:BOSS_HP, yarns:[], waves:[], pops:[], shake:0, atkCool:0, hits:0, tt:0, ts:'', deaths:0 };
    S.m='boss'; beep(110,.5,'sawtooth'); say('O Cachorrão apareceu! Batalha final!');
}
function advB(){ // avança o diálogo (intro ou fala de derrota)
    if(!bossDlg()) return;
    const s=B.dl[B.di];
    if(bdChars()<s.t.length){ B.dt=s.t.length/.8+1; return; }
    B.di++; B.dt=0;
    if(B.di>=B.dl.length){
        if(B.ph=='intro'){ B.ph='fight'; B.b.st='walk'; B.b.t=0; B.b.wt=70; btoast(`□ Atacar: lançar novelo (gasta 1 moeda-pata · ${DMG_YARN} de dano) · Acerte ${Math.ceil(BOSS_HP/DMG_YARN)} novelos!`); say('Lute! Lance novelos com o botão atacar para derrotar o Cachorrão.'); }
        else { B.ws=2; B.t=0; B.b.face=1; }
    } else say(B.dl[B.di].t);
}
function bPlayer(ctrl){ // física do jogador na arena (mesma do mapa); ctrl=0 trava os comandos nos diálogos
    const p=B.p, ax=ctrl ? Entrada.horizontal() : 0;
    p.ax=ax; p.vx=ax*FISICA_JOGADOR.passo; if(ax) p.face=ax;
    if(ctrl && Entrada.pulo() && p.on){ p.vy=-FISICA_JOGADOR.salto; p.on=0; dust(p.x+13,p.y+28); somPulo(); }
    if(ax&&p.on){ p.ph+=3; const fi=Math.floor(p.ph/8)%RUN_N; if(fi!==p.lf&&fi%4==0) dust(p.x+13-ax*8,p.y+28); p.lf=fi; } // distância percorrida alimenta o ciclo de corrida
    p.vy=Math.min(p.vy+FISICA_JOGADOR.gravidade,FISICA_JOGADOR.quedaMaxima); p.x=clamp(p.x+p.vx,0,W-p.w);
    const pb=p.y+p.h; p.y+=p.vy; let land=0;
    for(const [x,y,w] of [[0,BA.GY,W],...BA.plats]) if(p.x+p.w>x && p.x<x+w && p.vy>=0 && pb<=y+1 && p.y+p.h>=y){ p.y=y-p.h; p.vy=0; land=1; }
    if(land){ if(!p.on) dust(p.x+13,p.y+28); p.on=1; } else p.on=0;
    if(p.inv>0) p.inv--;
    if(devImortalAtivo()&&p.y>H+80){
        Object.assign(p,{x:70,y:BA.GY-p.h,vx:0,vy:0,on:1,inv:60});
        btoast('Imortalidade · voltou à arena!');
    }
}
function hurtB(dir){ if(devImortalAtivo()) return; const p=B.p; p.hp--; p.inv=90; p.vy=-6; p.on=0; p.x=clamp(p.x+dir*34,0,W-p.w); beep(150,.2,'sawtooth'); vib(100); B.shake=Math.max(B.shake,10); if(p.hp<=0) deathB(); }
// ★ v4.1 · RESPAWN DO ÁRTICO AO MORRER NO BOSS CACHORRÃO: o jogador volta ao INÍCIO da fase do Ártico (Fase 5).
// FLAG DE PERGUNTAS JÁ RESPONDIDAS: L.jaRespondida[i] guarda quais caixas foram concluídas; elas continuam desativadas (L.q[i]=1)
// e as portas continuam abertas, então o jogador atravessa a fase sem refazer o quiz e enfrenta o Boss de novo.
function reiniciarArticoAposMorteNoBoss(){
    addScore(-0.5); // penalidade de morte (a trava mínima em 0 continua em addScore)
    // 1) salva a flag de respostas ANTES de qualquer reposicionamento
    L.jaRespondida = Q.map((_,i)=>!!L.q[i]);
    // 2) volta o jogador ao início do mapa do Ártico com vida cheia
    Object.assign(L.p,{x:60,y:GY-28,vx:0,vy:0,hp:3,inv:90,on:1,face:1});
    L.ck=null; L.ckI=-1; L.cka=[]; // início da fase (checkpoints podem ser reativados na travessia)
    L.cam.x=0; L.cam.y=clamp(GY-216,0,WH-H);
    // 3) mantém as perguntas já respondidas desativadas (não exige resposta de novo) e as portas abertas
    L.jaRespondida.forEach((ok,i)=>{ if(ok) L.q[i]=1; });
    L.ans=L.q.filter(Boolean).length; L.quiz=null;
    openDoors();
    // 4) o fio dourado volta a ser coletável para reiniciar a luta; cachorros vivos reaparecem nas patrulhas
    L.thread=0; S.fios[4]=0; L.done=0; L.fly=0; L.yarns=[]; L.atkCool=0; L.parts=[];
    L.dogs.forEach(d=>{ if(!d.dead) Object.assign(d,{x:d.a,hp:3,cool:0,d:1}); });
    // 5) volta ao estado de jogo da fase (o Boss é recriado por startBoss() ao pegar o fio)
    B=null; devClearInput(); L.t=0; S.prevM='play'; S.m='play';
    toast('O Cachorrão te derrotou! De volta ao início do Ártico. Pegue o fio e lute de novo!');
    say('Você caiu para o Cachorrão. De volta ao início do Ártico. As perguntas já respondidas continuam concluídas.');
}
function deathB(){ // jogador zerou os corações: AGORA volta ao início da fase do Ártico (v4.1); a luta recomeça ao pegar o fio de novo
    if(S.ph==5 && L){ reiniciarArticoAposMorteNoBoss(); return; }
    const p=B.p, b=B.b; addScore(-0.5); B.deaths++;
    Object.assign(p,{x:70,y:BA.GY-28,vx:0,vy:0,hp:3,inv:120,on:1}); B.yarns=[]; B.waves=[]; b.st='rest'; b.t=0; b.rest=80;
    btoast('O Cachorrão te derrubou! Levante-se e continue lutando!'); say('Você caiu, mas voltou à luta.');
}
// --- DANO NO CHEFE (v3.6): só novelo acertado causa dano (DMG_YARN) ---
function hitBoss(d){
    const b=B.b; if(b.st=='dead') return 0;
    const dmg=Math.min(d,b.hp);
    b.hp-=dmg; b.fl=16; b.inv=28; B.hits++; B.shake=Math.max(B.shake,10);
    B.pops.push({x:b.x,y:b.y-110,s:'-'+dmg,t:60,c:'#ff9ec7'}); beep(240,.15,'sawtooth'); vib(60); dust(b.x,b.y-50);
    if(b.hp<=0){ b.hp=0; winBoss(); }
    else if(!b.rage && b.hp<=b.max/2){ b.rage=1; B.shake=Math.max(B.shake,24); beep(100,.4,'sawtooth'); btoast('O Cachorrão está FURIOSO! Mais rápido e mais agressivo!'); say('O Cachorrão ficou furioso!'); } // fúria: dificuldade extra na 2ª metade da luta
    return dmg;
}
function winBoss(){ const b=B.b; B.ph='win'; B.ws=0; B.t=0; B.yarns=[]; B.waves=[]; b.st='dead'; b.fl=24; B.shake=40; addScore(30); beep(220,.6,'sawtooth'); say('O Cachorrão foi derrotado!'); }
function bossAI(){ // máquina de estados do chefe: walk -> tele (aviso) -> charge | slam -> rest (cansado)
    const b=B.b, p=B.p, px=p.x+13; b.t++;
    if(b.st=='walk'){
        const sp=b.rage?1.5:1.05; // fúria: anda mais rápido
        b.face=px<b.x?-1:1; b.x=clamp(b.x+b.face*sp,62,578); b.ph+=sp;
        if(b.t>b.wt){ b.st='tele'; b.t=0; b.next=(Math.abs(px-b.x)>200||Math.random()<.45)?'charge':'slam'; beep(120,.2,'sawtooth'); }
    } else if(b.st=='tele'){
        b.face=px<b.x?-1:1;
        if(b.t>=(b.rage?34:42)){ b.t=0; // fúria: aviso mais curto
            if(b.next=='charge'){ b.st='charge'; b.vx=b.face*(b.rage?6.6:5.6); }
            else { b.st='slam'; b.y=BA.GY; b.vy=0; b.vx=clamp((px-b.x)/34,-4.4,4.4); if(b.vx) b.face=b.vx<0?-1:1; beep(200,.2,'square'); } // ★ TRAVA DE SOLO: a pisada não tem mais pulo; o chefe desliza no chão (Y fixo em BA.GY)
        }
    } else if(b.st=='charge'){ // investida pelo chão: pule por cima ou fique numa plataforma
        b.x+=b.vx; b.ph+=Math.abs(b.vx); if(b.t%4==0) dust(b.x-b.face*50,b.y);
        if(b.x<62||b.x>578){ b.x=clamp(b.x,62,578); B.shake=16; beep(80,.3,'sawtooth'); dust(b.x,b.y); dust(b.x,b.y-30); b.st='rest'; b.t=0; b.rest=b.rage?STUN_CANTO_FURIA:STUN_CANTO; b.stun=1; btoast('Cachorrão TONTO no canto! Ataque com os novelos!'); } // ★ STUN EXPANDIDO: tonto no canto por STUN_CANTO ticks
    } else if(b.st=='slam'){ // ★ TRAVA DE SOLO (v3.7): deslize + pisada SEM sair do chão; cria duas ondas de choque rasteiras (pule por cima delas)
        b.y=BA.GY; b.vy=0; b.x=clamp(b.x+b.vx,62,578); b.ph+=Math.abs(b.vx);
        if(b.t>=34){ B.shake=20; beep(70,.35,'sawtooth'); dust(b.x-40,b.y); dust(b.x+40,b.y); B.waves.push({x:b.x-46,vx:b.rage?-4.2:-3.4},{x:b.x+46,vx:b.rage?4.2:3.4}); b.st='rest'; b.t=0; b.rest=b.rage?REST_PISADA_FURIA:REST_PISADA; b.stun=0; }
    } else if(b.st=='rest'){ if(b.t>b.rest){ b.st='walk'; b.t=0; b.stun=0; b.wt=(55+Math.floor(Math.random()*45))*(b.rage?.65:1); } }
}
function bossStep(){
    B.t++; const b=B.b, p=B.p;
    if(B.shake>0) B.shake--; if(B.tt>0) B.tt--;
    L.parts.forEach(q=>{ q.x+=q.vx; q.y+=q.vy; q.vy*=.96; q.l--; }); L.parts=L.parts.filter(q=>q.l>0);
    if(L.pop&&L.pop.t>0) L.pop.t--;
    B.pops.forEach(o=>o.t--); B.pops=B.pops.filter(o=>o.t>0);
    B.shown+=(b.hp-B.shown)*.07; if(Math.abs(B.shown-b.hp)<.05) B.shown=b.hp;
    if(b.fl>0) b.fl--; if(b.inv>0) b.inv--;
    if(B.ph!='enter'){ b.y=BA.GY; b.vy=0; } // ★ TRAVA DE SOLO (v3.7): fora da queda inicial, o Y do chefe fica RIGIDAMENTE em BA.GY em todos os quadros
    if(B.ph=='enter'){ // o chefe despenca do teto
        bPlayer(0); b.vy+=.8; b.y+=b.vy;
        if(b.y>=BA.GY){ b.y=BA.GY; b.vy=0; B.shake=28; beep(90,.4,'sawtooth'); dust(b.x-40,b.y); dust(b.x+40,b.y); B.ph='intro'; B.dt=0; B.di=0; b.st='idle'; say(BD_INTRO[0].t); }
    } else if(B.ph=='intro'){ B.dt++; bPlayer(0); }
    else if(B.ph=='fight'){
        bPlayer(1);
        if(B.atkCool>0) B.atkCool--;
        // ★ MUNIÇÃO: o novelo só sai com 1+ moeda-pata; dispararNovelo() instancia e subtrai exatamente 1 (trava em 0)
        if(Entrada.ataque()&&B.atkCool<=0){
            if(dispararNovelo(B.yarns,{x:p.x+13,y:p.y+12,vx:p.face*7,life:70})){ B.atkCool=30; somAtaque(); } // lança o novelo
            else { B.atkCool=25; beep(110,.12,'sawtooth'); btoast('Sem moedas-patas! Pegue as patas que caem na arena.'); }
        }
        // ★ MOEDAS NA ARENA: sem elas a luta travaria (precisa de ~40 acertos). Uma pata nova a cada ~2 s, no máximo 4 no chão.
        B.coinT=(B.coinT||0)-1; B.coins=B.coins||[];
        if(B.coinT<=0 && B.coins.length<4){ B.coinT=120; B.coins.push({x:40+Math.floor(Math.random()*(W-80)),y:BA.GY-14}); }
        B.coins=B.coins.filter(c=>{ if(Math.abs(p.x+13-c.x)<20 && Math.abs(p.y+14-c.y)<24){ ganharMunicao(1); beep(1100,.06); vib(30); return false; } return true; });
        bossAI();
        B.yarns.forEach(y=>{ y.x+=y.vx; y.life--;
            if(y.life>0&&b.inv<=0&&y.x>b.x-50&&y.x<b.x+50&&y.y>BA.GY-90&&y.y<BA.GY+6){ /* ★ hitbox do chefe ancorado no solo */ y.life=0; hitBoss(DMG_YARN); } }); // novelo acertou = DMG_YARN de dano
        B.yarns=B.yarns.filter(y=>y.life>0&&y.x>-10&&y.x<W+10);
        if(B.ph!='fight') return;
        const lutaAtual=B;
        for(const w of lutaAtual.waves){
            w.x+=w.vx;
            if(p.inv<=0&&ov(p,{x:w.x-12,y:BA.GY-22,w:24,h:22})) hurtB(w.vx>0?-1:1);
            if(B!==lutaAtual||S.m!=='boss') return; // perder a última vida encerra a arena neste mesmo passo
        }
        B.waves=B.waves.filter(w=>w.x>-30&&w.x<W+30);
        if((b.st=='walk'||b.st=='charge'||b.st=='slam')&&p.inv<=0&&ov(p,{x:b.x-44,y:BA.GY-84,w:88,h:84})) hurtB(p.x+13<b.x?-1:1); // contato = dano; ★ TRAVA DE SOLO: área de dano ancorada em BA.GY, só a silhueta visível do corpo
    } else if(B.ph=='win'){
        bPlayer(0);
        if(B.ws==0){ if(B.t%8==0) dust(b.x+(Math.random()-.5)*80,b.y-Math.random()*60); if(B.t>110){ B.ws=1; B.dl=BD_WIN; B.di=0; B.dt=0; say(BD_WIN[0].t); } }
        else if(B.ws==1) B.dt++;
        else if(B.ws==2){ b.face=1; b.x+=5.2; b.ph+=5.2; if(B.t%5==0) dust(b.x-50,b.y); if(b.x>820){ B.ws=3; B.t=0; } } // o chefe foge correndo (ciclo de corrida)
        else if(B.ws==3&&B.t>50){ B=null; startFinal(); }
    }
}
function radarBoss(){ // v3.6: radar sem perguntas
    sayF(`Radar. Chefe Cachorrão: vida ${B.b.hp} de ${B.b.max}. Suas vidas: ${B.p.hp}. Novelos acertados: ${B.hits} de ${Math.ceil(B.b.max/DMG_YARN)}. Pontos: ${fmtScore()}.`);
    btoast(`Radar · Cachorrão ${B.b.hp}/${B.b.max} · Vidas ${B.p.hp} · Novelos ${B.hits}/${Math.ceil(B.b.max/DMG_YARN)}`); beep(900,.08);
}

// --- desenho da arena ---
function drawArena(){
    const gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'#0f0820'); gr.addColorStop(1,'#2a1448'); g.fillStyle=gr; g.fillRect(-20,-20,W+40,H+40);
    const gl=g.createRadialGradient(W/2,120,10,W/2,120,260); gl.addColorStop(0,'rgba(168,90,248,.35)'); gl.addColorStop(1,'rgba(168,90,248,0)'); g.fillStyle=gl; g.fillRect(0,0,W,H);
    for(let i=0;i<6;i++){ const x=14+i*118; g.fillStyle='#3a3248'; g.fillRect(x,40,26,260); g.fillStyle='#4a4260'; g.fillRect(x+4,50,4,240); g.fillStyle='#6b5420'; g.fillRect(x-6,40,38,10); g.fillRect(x-6,290,38,10); }
    [1,4].forEach(i=>{ const x=14+i*118+13, fy=130, fk=Math.sin(FXFR()/5+i)*2; // tochas
        g.fillStyle='#6b5420'; g.fillRect(x-3,fy,6,14); g.fillStyle='#ff8a2b'; g.beginPath(); g.ellipse(x,fy-5,5,9+fk,0,0,7); g.fill(); g.fillStyle='#ffd36b'; g.beginPath(); g.ellipse(x,fy-3,2.5,5,0,0,7); g.fill();
        const ga=g.createRadialGradient(x,fy-5,2,x,fy-5,60); ga.addColorStop(0,'rgba(255,160,60,.25)'); ga.addColorStop(1,'rgba(255,160,60,0)'); g.fillStyle=ga; g.fillRect(x-60,fy-65,120,120); });
    g.fillStyle='#1b1626'; g.fillRect(-20,BA.GY,W+40,H-BA.GY+20); g.fillStyle='#6b5420'; g.fillRect(-20,BA.GY,W+40,3); g.fillStyle='#2b2238'; for(let x=0;x<W;x+=64) g.fillRect(x,BA.GY+3,2,H);
    BA.plats.forEach(([x,y,w])=>{ g.fillStyle='#4a4260'; g.fillRect(x,y,w,14); g.fillStyle='#8a74b0'; g.fillRect(x,y,w,4); g.fillStyle='#6b5420'; g.fillRect(x,y+14,w,2); });
    // o Fio Dourado paira no centro: é o que o Cachorrão quer
    const by=Math.sin(FXFR()/15)*4, gg=g.createRadialGradient(W/2,70+by,4,W/2,70+by,46); gg.addColorStop(0,'rgba(255,224,138,.5)'); gg.addColorStop(1,'rgba(255,224,138,0)'); g.fillStyle=gg; g.fillRect(W/2-50,20+by,100,100);
    drawFio(W/2,70+by,1.8);
}
function drawBossHUD(){
    const b=B.b, bw=360, bx=(W-bw)/2, by=28;
    faixaArcade(bx-5,by-22,bw+10,40,'#ff6f8f');
    faixaArcade(5,6,127,44);
    faixaArcade(W-131,6,126,44);
    tx('CACHORRÃO',bx,by-7,13,'#ff9ec7'); tx(`HP ${b.hp}/${b.max}`,bx+bw,by-7,13,'#fff','right');
    g.fillStyle='#3a0a1c'; g.fillRect(bx,by,bw,12);
    g.fillStyle='#ffb347'; g.fillRect(bx,by,bw*Math.max(0,B.shown)/b.max,12);   // barra "fantasma" (dano recente)
    g.fillStyle='#e0245e'; g.fillRect(bx,by,bw*b.hp/b.max,12);
    g.fillStyle='#0008'; for(let i=1;i<b.max/DMG_YARN;i++) g.fillRect(bx+bw*i*DMG_YARN/b.max-.5,by,1,12); // marca a cada novelo (DMG_YARN de vida)
    tx(`Novelos acertados ${B.hits}/${Math.ceil(b.max/DMG_YARN)}`+(b.rage?' · FÚRIA!':''),W/2,by+32,11,b.rage?'#ff9ec7':'#e8b8f8','center');
    tx('♥'.repeat(B.p.hp)+'♡'.repeat(3-B.p.hp),10,24,20,'#ff6fae');
    tx('Pontos: '+fmtScore(),W-10,24,16,'#e8b8f8','right');
    tx('Munição (patas): '+exibirMunicao(),12,43,S.big?9:11,(devMunicaoInfinita()||getMunicao()>0)?'#ffd36b':'#ff8fc0'); // v5.0: moedas-patas em estoque
    if(L.pop&&L.pop.t>0) tx(L.pop.s,W-10,44,15,L.pop.s[0]=='-'?'#ff8fc0':'#e0b0ff','right');
    if(B.tt>0){ g.fillStyle='#000b'; g.fillRect(W/2-290,H-40,580,28); tx(B.ts,W/2,H-21,13,'#fff','center'); }
}
function drawBDlg(){
    const s=B.dl[B.di], isB=s.w=='d';
    faixaArcade(20,H-98,600,84,isB?'#ff6f8f':ARCADE_UI.edge);
    voice(bdChars(),s.t.length,isB?.45:1); tx(isB?'Cachorrão':SKIN_NAME[S.catSkin],32,H-80,13,isB?'#ff9ec7':'#f0a8f0');
    wrap(s.t.slice(0,bdChars()),570,14).forEach((l,i)=>tx(l,32,H-58+i*(S.big?24:18),14));
    if(bdChars()>=s.t.length&&FXBLINK(60,40)) tx('× Avançar',580,H-24,11,'#fff','center');
}
function drawBossPause(){
    g.fillStyle='#0c051ce6'; g.fillRect(0,0,W,H);
    faixaArcade(142,30,356,256);
    tx('PAUSADO · Batalha Final',W/2,60,22,ARCADE_UI.light,'center');
    fioDecorativo(W/2,76,146);
    btn(W/2-150,100,300,34,'Retomar',()=>S.m='boss','#8a2be2','Retomar');
    btn(W/2-150,146,300,32,`Trocar Skin (${nomeSkinMaiusculo()})`,()=>{ const ul=SKINS.filter(isUnlocked); S.catSkin=ul[(ul.indexOf(S.catSkin)+1)%ul.length]; beep(700,.1); },null,'Trocar skin');
    btn(W/2-150,190,300,32,'Configurações / Acessibilidade',()=>{ S.prevM='bpause'; S.m='set'; },null,'Configurações');
    btn(W/2-150,234,300,32,'Sair para o Menu Principal',voltarMenuLimpo,'#3a2f4a','Sair'); // v3.5: reset limpo
}
function drawCatP(p,t,skin=S.catSkin){ // gato do jogador: parado (respiração), correndo (ciclo de quadros) ou pulando
    if(p.inv>0&&!S.calm&&t%8<4) return; if(S.calm&&p.inv>0) g.globalAlpha=.5; /* ACESSIBILIDADE: sem piscar, só translúcido */
    const pose=!p.on?'jump':p.ax?'run':'sit', f=pose=='run'?catRunFrame(p.ph):Math.floor(t/30)%2; // quadro do spritesheet pela distância andada
    const dx=Math.round(p.x+13-32), dy=Math.round(p.y+28-56);
    if(p.face<0){ g.save(); g.translate(dx+64,dy); g.scale(-1,1); spr(cat(skin,pose,f),0,0,64,64); g.restore(); } else spr(cat(skin,pose,f),dx,dy,64,64);
    g.globalAlpha=1;
}
function drawBoss(){
    const b=B.b, p=B.p;
    g.save(); if(B.shake>0&&!S.calm) g.translate((Math.random()-.5)*B.shake*.6,(Math.random()-.5)*B.shake*.6);
    drawArena();
    if(b.st=='tele'&&b.next=='charge'){ const x0=b.face>0?b.x:0, x1=b.face>0?W:b.x; g.fillStyle=`rgba(255,40,80,${.12+(S.calm?.03:.1*Math.sin(B.t/3))})`; g.fillRect(x0,BA.GY-84,x1-x0,84); } // faixa da investida
    B.waves.forEach(w=>{ g.fillStyle='rgba(255,90,140,.85)'; g.beginPath(); g.moveTo(w.x-14,BA.GY); g.lineTo(w.x,BA.GY-22); g.lineTo(w.x+14,BA.GY); g.fill(); g.fillStyle='#fff'; g.fillRect(w.x-2,BA.GY-14,4,8); });
    drawBossSpr(b);
    if(b.st=='tele') tx('!',b.x,b.y-132,30,'#ff3355','center');
    if(b.st=='rest'&&B.ph=='fight'){ // ★ STUN: estrelinhas girando sobre a cabeça enquanto o chefe está tonto no canto; 'z z' no descanso comum
        if(b.stun){ for(let k=0;k<3;k++){ const a=FXFR()/9+k*2.09; tx('★',b.x+Math.cos(a)*34,b.y-142+Math.sin(a)*8,14,'#ffd36b','center'); } }
        else tx('z z',b.x,b.y-132,14,'#cfe3ff','center');
    }
    drawCatP(p,B.t);
    (B.coins||[]).forEach((c,i)=>{ const bb=S.calm?0:Math.sin(B.t/12+i)*3; g.fillStyle='#ffd36b'; g.fillRect(c.x-6,c.y-6+bb,12,12); g.fillStyle='#b8860b'; g.fillRect(c.x-2,c.y-2+bb,4,4); }); // moedas-patas caídas na arena
    B.yarns.forEach(y=>{ g.fillStyle='#ffe08a'; g.beginPath(); g.arc(y.x,y.y,5,0,7); g.fill(); g.fillStyle='#ffc83d'; g.beginPath(); g.arc(y.x-1,y.y-1,2,0,7); g.fill(); });
    L.parts.forEach(q=>{ g.globalAlpha=q.l/q.m; g.fillStyle='#eadfc4'; const s=2+Math.floor((1-q.l/q.m)*5); g.fillRect(Math.round(q.x),Math.round(q.y)-s,s,s); }); g.globalAlpha=1;
    B.pops.forEach(o=>{ g.globalAlpha=Math.min(1,o.t/20); tx(o.s,o.x,o.y-(60-o.t)*.6,o.s[0]=='R'?15:22,o.c,'center'); }); g.globalAlpha=1;
    g.restore();
    if(B.ph!='enter') drawBossHUD();
    if(B.ph=='enter'&&B.t>20) tx('BATALHA FINAL!',W/2,H/2-20,30+Math.round(Math.sin(FXFR()/5)*2),'#ff6f8f','center');
    if(B.ph=='intro'||(B.ph=='win'&&B.ws==1)) drawBDlg();
    if(S.m=='bpause') drawBossPause();
    if(B.t<30&&B.ph=='enter'){ g.fillStyle=`rgba(0,0,0,${1-B.t/30})`; g.fillRect(0,0,W,H); }
    if(B.ph=='win'&&B.ws==3){ g.fillStyle=`rgba(0,0,0,${Math.min(1,B.t/50)})`; g.fillRect(0,0,W,H); }
}
