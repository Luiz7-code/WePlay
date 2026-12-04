/* Is Fives Cats — js/ui.js
 * Interface: entrada (teclado/toque/ponteiro), botões do Canvas, Ranking Top 10, mapa-múndi, Tutorial (Nível 0),
 * diálogos/cutscenes, menu principal equalizado, pausa, quiz, Modo DEV (senha 1319#),
 * Banco de Perguntas (CRUD no localStorage) e Tela Cheia.
 */

// ===== Acessibilidade: radar (tecla C / botão). Fala SEMPRE, mesmo com a leitura em voz alta desligada =====
function sayF(t){ if(!window.speechSynthesis) return; try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(t); u.lang='pt-BR'; speechSynthesis.speak(u); }catch(e){} }
function radar(){
    if((S.m==='play'||S.m==='pause')&&L){
        const pct=Math.floor(clamp(L.p.x/WW,0,1)*100);
        const msg=`Fase ${S.ph} · Vidas ${L.p.hp} · Pontos ${fmtScore()} · Perguntas ${L.ans}/${Q.length} · ${pct}% do trajeto`;
        sayF(`Progresso. Fase ${S.ph}. Vidas: ${L.p.hp}. Pontos: ${fmtScore()}. Moedas: ${L.coins}. Perguntas: ${L.ans} de ${Q.length}. ${pct} por cento do trajeto.`);
        if(L.quiz) L.quiz.progresso=performance.now()+3600;
        else toast(msg);
        beep(900,.08);
    } else if((S.m==='boss'||S.m==='bpause')&&B){
        radarBoss();
    } else if((S.m==='tut'||S.m==='tutpause')&&TU){
        TU.progresso=performance.now()+3600;
        sayF(TU.fin?'Tutorial concluído.':`Tutorial: passo ${TU.step+1} de ${TUT_STEPS.length}. ${TUT_STEPS[TU.step].n}.`);
        beep(900,.08);
    }
}

function nameMove(d){ nm[nmI]=(nm[nmI]+d+CHARS.length)%CHARS.length; beep(600+nm[nmI]*8,.05); } // gira o carrossel
function nameSel(d){ nmI=clamp(nmI+d,0,2); beep(500,.05); } // troca de posição
function nameOk(){ // registra nome + pontuação no Top 10
    if(cur) return;
    const e={n:nm.map(i=>CHARS[i]).join(''), s:Math.max(0,S.sc2)}; cur=e; // ★ TRAVA DE PONTUAÇÃO: o ranking nunca recebe valor negativo
    RANK.push(e); RANK.sort((a,b)=>b.s-a.s); RANK=RANK.slice(0,10);
    try{ localStorage.setItem('ifc_rank',JSON.stringify(RANK)); }catch(err){}
    beep(990,.3); fin.ph='rank'; fin.t=0;
}
function nameKey(acao){
    if(acao==='cima') nameMove(-1);
    else if(acao==='baixo') nameMove(1);
    else if(acao==='esquerda') nameSel(-1);
    else if(acao==='direita'||acao==='pular') nameSel(1);
    else if(acao==='confirmar') nameOk();
}
function drawName(){
    fundoArcade();
    tx('NOVO REGISTRO!',W/2,44,28,'#e8b8f8','center'); tx('Pontuação: '+fmtScore(),W/2,72,16,'#fff','center');
    tx('Joystick: ▲▼ muda o caractere · ◀▶ muda a posição · × confirma',W/2,98,11,'#b79be0','center');
    for(let k=0;k<3;k++){
        const cx=W/2+(k-1)*90, sel=k==nmI, ch=d=>CHARS[(nm[k]+d+CHARS.length)%CHARS.length];
        UI.push({x:cx-34,y:118,w:68,h:176,fn:()=>{ nmI=k; }});
        g.fillStyle=sel?'#4a1380':'#1c0d33'; g.fillRect(cx-34,118,68,176); g.strokeStyle=sel?'#ffd36b':'#7a4fb0'; g.strokeRect(cx-33.5,118.5,67,175);
        tx(ch(-1),cx,172,20,'#7a5aa0','center'); tx(ch(0),cx,218,40,sel?'#e8b8f8':'#fff','center'); tx(ch(1),cx,262,20,'#7a5aa0','center');
        btn(cx-30,120,60,24,'▲',()=>{ nmI=k; nameMove(-1); },null,'Letra anterior');
        btn(cx-30,266,60,24,'▼',()=>{ nmI=k; nameMove(1); },null,'Próxima letra');
    }
    btn(W/2-70,302,140,30,'CONFIRMAR',nameOk,'#8a2be2','Confirmar nome');
}
function drawRank(back,lb='Continuar'){ // back/lb: usado também pelo botão dedicado de Ranking dos menus
    fundoArcade();
    tx('RANKING · TOP 10',W/2,39,26,ARCADE_UI.light,'center');
    fioDecorativo(W/2,49,166);
    for(let i=0;i<10;i++){ const r=RANK[i], y=72+i*24, me=r&&r===cur;
        molduraPixel(150,y-17,340,21,me?'#40206c':i%2?'#140a25':'#1a0e30',me?ARCADE_UI.gold:ARCADE_UI.trim,3);
        const c=me?'#ffd36b':'#d898f8';
        tx(String(i+1).padStart(2,'0')+'.',170,y,15,c); tx(r?r.n:'---',240,y,15,c); tx(r?(r.s/2).toFixed(1).replace('.',','):'---',470,y,15,c,'right'); }
    btn(W/2-80,320,160,30,lb,back||(()=>{ fin.ph='end'; fin.t=0; }),null,lb);
}

// Nomes em ordem alfabética dentro de cada função.
const CREDITOS = [
    {funcao:'PROGRAMAÇÃO', nomes:['Laura de Souza','Miguel Gomes']},
    {funcao:'DESIGN', nomes:['Isabella Faria','Sarah Henriques','Thaís Lavínia']}
];
const CREDITOS_LEITURA=600; // 10 s no final, inclusive quando o movimento está reduzido.
const CREDITOS_ROLAGEM=450; // 7,5 s de entrada e 2,5 s com a lista completa em repouso.
let creditosMenuInicio=0;
const creditosPoucoMovimento=window.matchMedia?.('(prefers-reduced-motion: reduce)');
function anunciarCreditos(){
    say('Créditos. '+CREDITOS.map(c=>c.funcao+': '+c.nomes.join(', ')).join('. '));
}
function abrirCreditos(){
    creditosMenuInicio=performance.now();
    S.m='credits';
    anunciarCreditos();
}
function finalizarCreditos(){
    if(S.m!=='final'||fin.ph!=='credits'||fin.t<CREDITOS_LEITURA) return;
    fin.ph='name'; fin.t=0; nm=[0,0,0]; nmI=0; cur=null;
}
function drawCredits(obrigatorio=false){
    const t=obrigatorio?fin.t:Math.max(0,(performance.now()-creditosMenuInicio)*.06);
    const reduzido=S.calm||creditosPoucoMovimento?.matches;
    const progresso=reduzido?1:clamp(t/CREDITOS_ROLAGEM,0,1);
    // Desacelera ao chegar ao quadro completo, mantendo a leitura e o botão no mesmo lugar.
    const offset=Math.round(163*(1-progresso)*(1-progresso*.42));
    fundoArcade(true);
    faixaArcade(98,99,444,194);
    drawImg('logo',65,56,67);
    drawImg('five',W-65,56,52);
    tx('CRÉDITOS',W/2,51,30,ARCADE_UI.light,'center');
    tx('Is Five Cats · Em Busca do Fio Sagrado',W/2,76,12,'#fff','center');
    fioDecorativo(W/2,89,174);
    // Projeta a rolagem numa janela: os nomes vêm de baixo sem cobrir o rodapé.
    g.save();
    g.beginPath(); g.rect(101,105,438,182); g.clip();
    CREDITOS.forEach(({funcao,nomes},i)=>{
        const y=124+i*76+offset;
        tx(funcao,W/2,y,12,ARCADE_UI.gold,'center');
        g.fillStyle=ARCADE_UI.trim;
        g.fillRect(W/2-62,y+7,124,1);
        nomes.forEach((n,j)=>tx(n,W/2,y+26+j*20,14,'#fff','center'));
    });
    if(offset>0){
        const alpha=g.createLinearGradient(0,259,0,287);
        alpha.addColorStop(0,'#170a2c00'); alpha.addColorStop(1,'#170a2c');
        g.fillStyle=alpha; g.fillRect(101,259,438,28);
    }
    g.restore();
    if(obrigatorio&&t<CREDITOS_LEITURA){
        tx('Obrigado por jogar!',W/2,321,13,ARCADE_UI.light,'center');
        const w=160,x=(W-w)/2;
        g.fillStyle=ARCADE_UI.trim; g.fillRect(x,336,w,3);
        g.fillStyle=ARCADE_UI.gold; g.fillRect(x,336,Math.floor(w*t/CREDITOS_LEITURA),3);
    } else {
        btn(W/2-77,303,154,30,obrigatorio?'CONTINUAR':'VOLTAR',
            obrigatorio?finalizarCreditos:()=>{S.m='title';},'#8a2be2',obrigatorio?'Continuar':'Voltar ao menu');
        tx('× Confirmar',W/2,346,10,ARCADE_UI.muted,'center');
    }
}

// Mapa-múndi atual (projeção equiretangular; polígonos em [lon,lat]). mark=1 desenha o "X" no Ártico
const LAND=[
[[-168,66],[-162,70],[-156,71.5],[-141,70],[-128,70],[-115,68],[-100,70],[-95,72],[-88,68],[-82,66],[-86,63],[-93,61],[-94,58],[-88,56],[-82,55],[-79,52],[-79,57],[-78,62],[-73,62],[-65,60],[-61,56],[-56,52],[-60,48],[-65,49],[-66,45],[-70,43],[-74,40],[-76,35],[-80,32],[-81,29],[-80,25.5],[-82,27],[-84,30],[-89,30],[-94,29.5],[-97,27],[-97,22],[-95,19],[-91,19],[-90,21],[-87,21],[-88,16],[-84,15],[-83,10],[-79,9],[-78,8],[-81,7.5],[-85,10],[-88,13],[-92,15],[-96,16],[-101,17.5],[-105,20],[-106,23],[-110,27],[-113,31],[-114.5,30],[-110,23],[-112,25],[-115,29],[-117,32.5],[-121,35],[-124,40],[-124,46.5],[-123,49],[-128,51],[-132,55],[-137,58],[-143,60],[-148,60.5],[-152,58],[-158,56.5],[-163,55],[-158,58.5],[-162,60],[-166,62],[-165,65]],
[[-120,72],[-105,73],[-90,74],[-80,73],[-72,78],[-62,82],[-85,83],[-110,78],[-122,75]],
[[-73,78],[-62,82],[-35,83.5],[-20,81],[-20,74],[-22,70],[-32,68],[-40,65],[-43,60],[-48,61],[-53,66],[-55,70],[-62,76]],
[[-24,65],[-19,66.5],[-14,65],[-18,63.5]],
[[-77,8],[-72,12],[-63,11],[-60,8],[-52,5],[-50,0],[-44,-2],[-35,-5],[-35,-9],[-39,-14],[-39,-18],[-41,-22],[-45,-24],[-48,-26],[-49,-29],[-53,-34],[-58,-35],[-57,-38],[-62,-39],[-65,-41],[-64,-45],[-67,-46],[-66,-48],[-69,-51],[-68,-54],[-72,-54],[-75,-50],[-74,-44],[-73,-38],[-71,-30],[-70,-20],[-76,-14],[-81,-6],[-80,-2],[-78,2]],
[[-9,37],[-9,43],[-2,43.5],[-1.5,46],[-4,48],[0,49.5],[2,51],[5,53],[8,54],[8.5,57],[10.5,57.5],[11,55],[13,54.5],[18,54.5],[21,56.5],[24,58],[24,60],[30,60],[22.5,60],[21,63],[25,65.5],[21.5,65],[17,62],[19,59.5],[16,56],[13,55.5],[11,58.5],[6,58.5],[5,61],[8,63.5],[14,67.5],[19,70],[28,71],[33,69.5],[41,67.5],[44,66.5],[44,68.5],[54,68.5],[60,69],[68,69],[70,73],[80,73.5],[88,75.5],[100,77],[105,78],[113,74],[127,73],[140,72.5],[152,71],[160,69.5],[170,70],[180,69],[180,65],[178,64],[172,61],[164,60],[162,56],[157,51],[155.5,57],[143,59],[137,54.5],[141,52],[140.5,48],[135,43.5],[130,42.5],[129.5,40],[129,35.5],[126.5,34.5],[126,37.5],[125,39.5],[121.5,39],[122,40.5],[118,39],[121,37],[119,35],[122,31.5],[121,28],[117,23.5],[111,21.5],[108,21.5],[106,18],[109,12],[105,8.5],[103,10.5],[100.5,13],[100,8],[103.5,1.5],[101,3],[98.5,8],[98,15],[94.5,16.5],[94,19],[92,22],[89,21.5],[86.5,20],[80,15.5],[80,10],[77.5,8],[75,12.5],[73,17],[72.5,21],[70,21],[68,23.5],[66.5,25.5],[61,25],[57,25.7],[56.5,27],[51,28.5],[48.5,30],[50,26.5],[51.5,24],[56,26],[59.5,22.5],[57,18.5],[52,16],[45,12.8],[43,13],[42.5,16],[39,21.5],[35,28],[34.5,28],[34,31],[35.5,34],[36,36.5],[32,36.2],[28,36.8],[27,38],[26.5,40],[23.5,38],[22,36.5],[20,39.5],[19.5,41.5],[15,44.5],[13.5,45.5],[12.3,44.5],[14,42],[16,41],[18,40],[16.5,38],[15.7,38],[16,40],[15,40],[12.5,41.5],[10,43.5],[8.5,44.4],[6.5,43],[3,43.3],[3,42],[0,39.5],[-0.5,38],[-2,36.8],[-5,36],[-6.3,36.5]],
[[-17,21],[-16,28],[-10,30],[-9.5,33],[-6,36],[-2,35.2],[3,36.8],[10,37],[11,35],[10,33.5],[15,32.5],[20,31],[20,32.5],[25,32],[30,31.3],[32.5,31.3],[34,28],[35,24],[37,20],[39,16],[43,12.5],[51,12],[51.2,10.5],[48,5],[42,-1],[40,-5],[39.5,-10],[40.5,-15],[35,-20],[35,-24],[32.5,-26],[32,-29],[28,-33],[24,-34],[20,-34.8],[18,-32],[15,-27],[14,-22],[12,-17],[13.5,-12],[12,-6],[9,-1],[9.5,3.5],[8,4.5],[5,6],[-1,5],[-4,5],[-8,4.5],[-11,7],[-13.5,9.5],[-15,11],[-17,14.5]],
[[44,-25],[47,-25],[50,-15],[49,-12],[44,-17]],
[[114,-22],[122,-18],[130,-12],[137,-12],[136,-15],[142,-11],[146,-19],[153,-26],[151,-34],[147,-38],[140,-38],[135,-34],[130,-32],[124,-34],[115,-34],[114,-26]],
[[131,34],[135,35],[140,36],[142,40],[140,41],[139,38],[136,37]], [[140,42],[145,43],[143,45],[141,45]], [[130,31],[131.5,33],[130,33]],
[[-5,50],[1,51],[2,53],[-2,56],[-3,58.5],[-6,58],[-5,55],[-3,54],[-5,52]], [[-10,52],[-6,52],[-6,55],[-10,54]],
[[95,5],[98,4],[106,-6],[102,-4]], [[109,1],[117,7],[119,1],[116,-4],[110,-3]], [[105,-6],[114,-8],[106,-7.5]], [[131,-1],[141,-3],[150,-10],[141,-9],[134,-4]],
[[172,-34],[178,-38],[175,-41],[173,-40]], [[172,-41],[174,-42],[170,-46],[167,-46]]
];
const makeMap=(k=1,mark=0)=>{ // k = fator de resolução (4 = alta, usado em menu e diálogos)
    const c=document.createElement('canvas'); c.width=160*k; c.height=90*k; const x=c.getContext('2d'); x.scale(k,k);
    const pr=([lo,la])=>[(lo+180)*160/360,(90-la)*90/152];
    const gr=x.createLinearGradient(0,0,0,90); gr.addColorStop(0,'#0c0620'); gr.addColorStop(1,'#241050'); x.fillStyle=gr; x.fillRect(0,0,160,90);
    x.strokeStyle='rgba(216,152,248,.16)'; x.lineWidth=.3;
    for(let lo=-150;lo<=150;lo+=30){ const [a]=pr([lo,0]); x.beginPath(); x.moveTo(a,0); x.lineTo(a,90); x.stroke(); }
    for(let la=-60;la<=60;la+=30){ const [,b]=pr([0,la]); x.beginPath(); x.moveTo(0,b); x.lineTo(160,b); x.stroke(); }
    x.lineWidth=.35; x.strokeStyle='#d898f8'; x.fillStyle='#5a229a';
    LAND.forEach(poly=>{ x.beginPath(); poly.forEach((q,i)=>{ const [a,b]=pr(q); i?x.lineTo(a,b):x.moveTo(a,b); }); x.closePath(); x.fill(); x.stroke(); });
    const [,ic]=pr([0,77]); x.fillStyle='rgba(240,225,255,.45)'; x.fillRect(0,0,160,ic); // calota polar (Ártico)
    [[-43,-23],[31,30],[-9,38.7],[139.7,35.7]].forEach(q=>{ const [a,b]=pr(q); x.fillStyle='#f0a8f0'; x.beginPath(); x.arc(a,b,.9,0,7); x.fill(); }); // Rio, Cairo, Lisboa, Tóquio
    if(mark){ const [a,b]=pr([10,81]); // "X" vermelho marcando o Ártico
        x.strokeStyle='#fff'; x.lineWidth=2.6; x.beginPath(); x.moveTo(a-4.5,b-4.5); x.lineTo(a+4.5,b+4.5); x.moveTo(a+4.5,b-4.5); x.lineTo(a-4.5,b+4.5); x.stroke();
        x.strokeStyle='#e02222'; x.lineWidth=1.5; x.stroke();
        x.fillStyle='#fff'; x.font='bold 5px monospace'; x.fillText('ÁRTICO',a+7,b+1.8); }
    return c;
};
const MAP=makeMap(4), MAP_HD=makeMap(4,1);

// Identidade da interface: roxo do logo, lavanda para leitura e dourado para foco.
const ARCADE_UI=Object.freeze({
    ink:'#10071f', panel:'#170a2cf5', edge:'#8153b3', light:'#e8b8f8',
    trim:'#311750', primary:'#6723af', secondary:'#361859', hover:'#592582',
    gold:'#ffd36b', muted:'#c9b6e8', warning:'#ff9ec7', good:'#8ff0b0'
});
function molduraPixel(x,y,w,h,fill=ARCADE_UI.panel,edge=ARCADE_UI.edge,k=4){
    // Cantos em degraus e traço interno de 1 px, sem suavizar a arte.
    const shape=(a,b,c,d,n)=>{
        g.beginPath(); g.moveTo(a+n,b); g.lineTo(a+c-n,b); g.lineTo(a+c-n,b+n);
        g.lineTo(a+c,b+n); g.lineTo(a+c,b+d-n); g.lineTo(a+c-n,b+d-n);
        g.lineTo(a+c-n,b+d); g.lineTo(a+n,b+d); g.lineTo(a+n,b+d-n);
        g.lineTo(a,b+d-n); g.lineTo(a,b+n); g.lineTo(a+n,b+n); g.closePath();
    };
    g.fillStyle=edge; shape(x,y,w,h,k); g.fill();
    g.fillStyle=fill; shape(x+1,y+1,w-2,h-2,k); g.fill();
}
function faixaArcade(x,y,w,h,tone=ARCADE_UI.edge){
    molduraPixel(x,y,w,h,ARCADE_UI.panel,tone);
    g.fillStyle=tone; g.fillRect(x+8,y+1,Math.min(32,w-16),2);
}
function fundoArcade(mapa=false){
    g.fillStyle=ARCADE_UI.ink; g.fillRect(0,0,W,H);
    if(mapa){ g.drawImage(MAP,0,0,W,H); g.fillStyle='#10071fd0'; g.fillRect(0,0,W,H); }
    g.fillStyle=ARCADE_UI.trim;
    for(let i=0;i<W;i+=8){ g.fillRect(i,0,4,2); g.fillRect(i,H-2,4,2); }
    g.fillStyle=ARCADE_UI.edge;
    g.fillRect(12,12,16,2); g.fillRect(12,12,2,12);
    g.fillRect(W-28,12,16,2); g.fillRect(W-14,12,2,12);
}
function fioDecorativo(cx,y,w){
    g.fillStyle=ARCADE_UI.edge; g.fillRect(cx-w/2,y,w,1);
    g.fillStyle=ARCADE_UI.gold; g.fillRect(cx-2,y-2,4,5); g.fillRect(cx-3,y-1,6,3);
}

function tx(t,x,y,s=14,c='#fff',a='left',b=1){
    const fs = S.big ? Math.round(s*1.3) : s; // texto grande ×1,3
    g.font=(b?'bold ':'')+fs+'px monospace'; g.textAlign=a; g.textBaseline='alphabetic';
    g.fillStyle='#000a'; g.fillText(t,x+1,y+1); g.fillStyle=c; g.fillText(t,x,y);
}
function wrap(t,w,s){
    const fs = S.big ? Math.round(s*1.3) : s; // texto grande ×1,3
    g.font='bold '+fs+'px monospace'; const o=[]; let l='';
    for(const wd of t.split(' ')){ if(g.measureText(l+wd).width>w && l){o.push(l.trim()); l=''} l+=wd+' '; }
    o.push(l.trim()); return o;
}
const hv=(x,y,w,h)=>M.x>=x && M.x<=x+w && M.y>=y && M.y<=y+h;
// =====================================================================================================
// ★ v5.1 · INPUT MAPPING · NAVEGAÇÃO POR TECLADO NOS MENUS (Canvas) — Desktop 100% sem mouse
//  Setas / WASD / Tab (Shift+Tab volta) = mover o foco · Enter ou Espaço = confirmar · Esc ou P = voltar/pausar · F2 = Modo Desenvolvedor
//  Os botões do Canvas são recriados a cada quadro em UI[]; o foco é guardado pela posição (x,y) do botão e some assim que o mouse se mexe.
// =====================================================================================================
const KN={on:false,key:'',sig:''};                       // on = foco de teclado visível · key = "x,y" do botão focado · sig = assinatura da tela (reinicia o foco ao trocar de tela)
const KB_PRIO=/^(JOGAR|Retomar|CONFIRMAR|Continuar|Jogar novamente|Ir para|Próxima fase|Voltar)/i; // botão "principal" de cada tela: recebe o foco inicial e é ativado direto pelo Enter
const kbChave=u=>u.x+','+u.y;
const kbItens=()=>UI.filter(u=>u&&u.nav&&typeof u.fn=='function');        // só botões habilitados (fn!=null)
const kbSeq=its=>its.slice().sort((a,b)=>a.y-b.y||a.x-b.x);              // ordem de leitura (cima->baixo, esq.->dir.) para Tab
function kbMenuAtivo(){ // true quando a tela atual é um MENU de botões (e não gameplay/diálogo)
    const m=S.m;
    if(m=='title'||m=='set'||m=='rankview'||m=='credits'||m=='pause'||m=='bpause'||m=='tutpause') return true;
    if(m=='play') return !!(L&&(L.quiz||(L.done&&L.fly>=80)));              // pergunta (quiz) ou resumo de fim de fase
    if(m=='tut') return !!(TU&&TU.fin);                                       // tutorial concluído
    if(m=='final') return fin.ph=='rank'||fin.ph=='end'||(fin.ph=='credits'&&fin.t>=CREDITOS_LEITURA);                      // Top 10 e tela de encerramento (Jogar novamente / Menu)
    return false;
}
const kbEhPrio=u=>KB_PRIO.test(u.l||'')&&!(S.m=='set'&&/^Voltar/i.test(u.l||'')); // em Configurações o foco inicial é o 1º item, não o "Voltar"
const kbPadrao=its=>its.find(kbEhPrio)||its[0]||null;
function kbFalar(u){ if(u&&u.v) try{ say(u.v,'pt-BR',false); }catch(e){} }  // leitura em voz alta (respeita Configurações)
function kbFoco(u){ if(!u) return; KN.on=true; KN.key=kbChave(u); kbFalar(u); beep(520,.03); }
function kbMover(dir){ // dir: 'U','D','L','R'
    const its=kbItens(); if(!its.length) return;
    const cur=its.find(u=>kbChave(u)===KN.key);
    if(!KN.on||!cur){ kbFoco(kbPadrao(its)); return; }                        // 1ª tecla de navegação só MOSTRA o foco
    const cx=cur.x+cur.w/2, cy=cur.y+cur.h/2, cand=[];
    for(const u of its){ if(u===cur) continue;
        const dx=u.x+u.w/2-cx, dy=u.y+u.h/2-cy;
        const along=dir=='D'?dy:dir=='U'?-dy:dir=='R'?dx:-dx, across=(dir=='D'||dir=='U')?Math.abs(dx):Math.abs(dy);
        const sobrepoe=(dir=='D'||dir=='U')?(u.x<cur.x+cur.w&&u.x+u.w>cur.x):(u.y<cur.y+cur.h&&u.y+u.h>cur.y); // compartilha a coluna (↑↓) ou a linha (←→)?
        if(along>=4) cand.push({u,along,across,sobrepoe}); }
    let best=null, pool=cand.filter(c=>c.sobrepoe); if(!pool.length) pool=cand; // prioriza quem está alinhado; senão, qualquer um na direção
    if(pool.length){ const m=Math.min(...pool.map(c=>c.along)); // 1º a linha/coluna mais próxima na direção; nela, o botão mais centralizado em relação ao atual
        best=pool.filter(c=>c.along<=m+12).sort((a,b)=>a.across-b.across)[0].u; }
    if(!best){ const seq=kbSeq(its), i=seq.indexOf(cur), n=seq.length; best=seq[(dir=='D'||dir=='R')?(i+1)%n:(i-1+n)%n]; } // fim da linha/coluna: dá a volta
    if(best&&best!==cur) kbFoco(best);
}
function kbTab(back){ // Tab / Shift+Tab: próximo / anterior em ordem de leitura
    const its=kbItens(); if(!its.length) return;
    const seq=kbSeq(its), i=seq.findIndex(u=>kbChave(u)===KN.key);
    if(!KN.on||i<0){ kbFoco(kbPadrao(its)); return; }
    kbFoco(seq[(i+(back?-1:1)+seq.length)%seq.length]);
}
function kbAtivar(){ // Enter / Espaço: confirma o botão focado (mesmo efeito de um clique)
    const its=kbItens(); if(!its.length) return false;
    let cur=its.find(u=>kbChave(u)===KN.key);
    if(!KN.on||!cur){ const p=kbPadrao(its); if(kbEhPrio(p)) cur=p; else { kbFoco(p); return true; } } // sem foco: Enter só confirma o botão principal; senão apenas mostra o foco
    beep(800,.05); cur.fn(); return true;
}
const DIRECAO_MENU = {cima:'U', baixo:'D', esquerda:'L', direita:'R'};

function navegarMenu(acao, voltarFoco){
    if(acao==='foco'){ kbTab(voltarFoco); return true; }
    if(DIRECAO_MENU[acao]){ kbMover(DIRECAO_MENU[acao]); return true; }
    if(acao==='confirmar'||acao==='pular') return kbAtivar();
    return false;
}
function kbValida(){ // chamada a cada quadro (game.js): mantém o foco coerente com a tela atual
    if(!kbMenuAtivo()){ KN.on=false; KN.key=''; KN.sig=''; return; }
    const sig=S.m+'|'+(S.m=='final'?fin.ph:'')+(L&&L.quiz?'Q'+L.quiz.i+(L.quiz.ok?'k':''):'')+(L&&L.done?(L.rev?'R':'D'):'');
    if(sig!==KN.sig){ KN.sig=sig; KN.key=''; }
    const its=kbItens();
    if(KN.on&&!its.some(u=>kbChave(u)===KN.key)){ const p=kbPadrao(its); KN.key=p?kbChave(p):''; if(p) kbFalar(p); } // nova tela: foco volta ao botão principal
}
// ★ GATILHO DE INICIALIZAÇÃO: a 1ª tecla do jogador (ex.: Enter no menu) é o "user gesture" que destrava o áudio e liga a tela cheia automática
function ativarAudioETelaCheia(e){
    if(typeof Calibracao!=='undefined'&&Calibracao.aberta)return;
    if(e.repeat||Entrada.acoes(e.code).some(a=>a==='voltar'||a==='telaCheia')||/^(Shift|Control|Alt|Meta)/.test(e.code)) return; // F alterna sozinha; Esc/modificadores não contam como gesto
    try{ checarEAtivarAudio(); }catch(_){}   // audioCtx.resume()
    try{ fsAutoTentar(); }catch(_){}         // requestFullscreen (ignorado se já resolvido)
}

function fundoLetraQuiz(c){ return c==='#6b1646'?'#471031':c==='#8a2be2'?'#482080':ARCADE_UI.ink; }
function linhasAlternativa(texto,w,s){
    g.font='bold '+s+'px monospace';
    const linhas=[]; let linha='';
    for(const palavra of texto.split(/\s+/)){
        const junta=linha?linha+' '+palavra:palavra;
        if(linha&&g.measureText(junta).width>w){ linhas.push(linha); linha=palavra; }
        else linha=junta;
    }
    if(linha) linhas.push(linha);
    return linhas;
}
function btn(x,y,w,h,l,fn,col,voiceDesc){
    UI.push({x,y,w,h,fn,l,v:voiceDesc,nav:true}); const foc=KN.on&&KN.key===x+','+y; // nav: entra na navegação por teclado · foc: botão com foco de teclado 
    const isHover = hv(x,y,w,h);
    if(isHover && M.lx !== M.x && voiceDesc) { say(voiceDesc, 'pt-BR', false); M.lx = M.x; }
    
    const ativo=!!fn, sobre=ativo&&(isHover||foc), principal=col==='#8a2be2';
    const fill=!ativo?ARCADE_UI.ink:principal?(sobre?'#7833c4':ARCADE_UI.primary):col||(sobre?ARCADE_UI.hover:ARCADE_UI.secondary);
    const edge=!ativo?ARCADE_UI.trim:foc?ARCADE_UI.gold:(sobre||principal)?ARCADE_UI.light:ARCADE_UI.edge;
    molduraPixel(x,y,w,h,fill,edge,3);
    g.fillStyle=ativo?'#13092388':'#08040c'; g.fillRect(x+4,y+h-3,w-8,2);
    if(foc){ g.fillStyle=ARCADE_UI.gold; g.fillRect(x+2,y+7,2,h-14); }
    g.font='bold '+(S.big?17:13)+'px monospace'; g.textBaseline='middle';
    const pergunta=w>=500&&/^[A-D]\)/.test(l);
    if(pergunta){
        molduraPixel(x+8,y+7,27,h-14,fundoLetraQuiz(col),edge,2);
        g.textAlign='center'; g.fillStyle=ARCADE_UI.light; g.fillText(l[0],x+21.5,y+h/2);
        const texto=l.slice(2).trim(), limite=w-58, tamanho=S.big?17:13;
        let tamanhoAtivo=tamanho, linhas=linhasAlternativa(texto,limite,tamanhoAtivo);
        while(linhas.length>2&&tamanhoAtivo>9) linhas=linhasAlternativa(texto,limite,--tamanhoAtivo);
        if(linhas.length>2) linhas=[linhas[0],linhas.slice(1).join(' ')];
        g.textAlign='left'; g.fillStyle='#fff';
        linhas.forEach((linha,i)=>g.fillText(linha,x+44,y+h/2+(i-(linhas.length-1)/2)*Math.min(14,tamanhoAtivo),limite));
    } else {
        let tamanho=S.big?17:13;
        while(tamanho>9&&g.measureText(l).width>w-12) g.font='bold '+(--tamanho)+'px monospace';
        g.textAlign='center'; g.fillStyle=ativo?'#fff':ARCADE_UI.muted; g.fillText(l,x+w/2,y+h/2+1,w-10);
    }
}
function paw(cx,cy,r,l,fn, voiceDesc){
    UI.push({x:cx-r*1.4, y:cy-r*1.4, w:r*2.8, h:r*2.6, fn});
    const isHover = hv(cx-r*1.4,cy-r*1.4,r*2.8,r*2.6);
    if(isHover && M.lx !== M.x && voiceDesc) { say(voiceDesc, 'pt-BR', false); M.lx = M.x; }

    g.fillStyle = isHover ? '#ffffff' : '#e8b8f8';
    g.beginPath(); g.ellipse(cx,cy+r*.3,r*.9,r*.7,0,0,7); g.fill();
    [[-1,-.35],[-.4,-.95],[.4,-.95],[1,-.35]].forEach(([a,b])=>{
        g.beginPath(); g.ellipse(cx+a*r*.9,cy+b*r*.9,r*.27,r*.33,0,0,7); g.fill();
    });
    tx(l,cx,cy+r*.45,r>30?16:22,'#2a0a44','center');
}

function pos(e){
    KN.on=false; // o mouse/toque assume o controle: esconde o foco do teclado
    const r = cv.getBoundingClientRect();
    M.x = (e.clientX - r.left) * (W / r.width);
    M.y = (e.clientY - r.top) * (H / r.height);
}
cv.addEventListener('pointermove', pos);
cv.addEventListener('pointerdown', e=>{
    pos(e);
    for(let i=UI.length-1; i>=0; i--){
        const u = UI[i];
        if(hv(u.x, u.y, u.w, u.h)){
            if(typeof u.fn=='function'){ beep(800, 0.05); u.fn(); } else beep(200,.08,'square'); // DEBUG: botão bloqueado (fn=null) não lança mais TypeError
            return;
        }
    }
    if(S.m=='cut' || S.m=='cut1' || S.m=='cut2' || S.m=='cut3' || S.m=='cut4' || S.m=='cut5' || S.m=='final' || bossDlg()) adv();
});
function puloNaPartida(){
    return (S.m==='play'&&L&&!L.quiz&&!L.done)||(S.m==='tut'&&TU&&!TU.fin)||
        (S.m==='boss'&&B?.ph==='fight');
}
function acaoInterface(acao, voltarFoco = false){
    if(!acao) return;
    const confirmar = acao==='confirmar'||acao==='pular';
    const voltar = acao==='voltar';
    const pausa = acao==='pausar'||voltar;

    if(acao==='desenvolvedor'){ devShow(); return; }
    if(acao==='telaCheia'){ alternarTelaCheia(); return; }
    if(kbMenuAtivo() && navegarMenu(acao, voltarFoco)) return;
    if(S.m==='final' && fin.ph==='name'){ nameKey(acao); return; }
    if((/^cut[1-5]?$/.test(S.m)||S.m==='final'||bossDlg()) && confirmar) adv();
    else if(S.m==='rankview' && voltar) S.m=S.rkBack;
    else if(S.m==='credits' && voltar) S.m='title';
    else if(S.m==='set' && voltar) backSet();
    else if(['play','pause','boss','bpause','tut','tutpause'].includes(S.m) && pausa) alternarPausa();
    else if(S.m==='play' && L.quiz){
        if(acao.startsWith('resposta')) pick(Number(acao.at(-1))-1);
        if(confirmar && L.quiz.ok) closeQ();
    }
    else if(S.m==='tut' && TU?.fin && confirmar) tutFinish();
    else if(S.m==='title' && confirmar) startGame();

    if(acao==='radar') radar();
}

/* Ações de borda são executadas uma vez; pulo e ataque segurados continuam na física. */
function dispararAcoes(acoes,voltarFoco=false,gamepad=false){
    const lista=new Set(acoes);
    if(!lista.size)return;
    if(lista.has('pular')&&!puloNaPartida())Entrada.descartarPulo();
    if(lista.has('pular')){
        if(gamepad||S.m!=='final'||fin?.ph!=='name'||lista.has('confirmar')){
            lista.delete('pular');lista.add('confirmar');
        }
    }
    if(lista.has('pausar')&&lista.has('voltar'))lista.delete('pausar');
    const ordem=['esquerda','direita','cima','baixo','foco','radar','voltar','pausar','confirmar'];
    const estado=()=>JSON.stringify([S.m,S.m==='final'?fin?.ph:null,cut?.i,B?.ph,L?.quiz?.i,L?.quiz?.ok,devOpen,qbOpen]);
    const inicial=estado();
    for(const acao of [...ordem,...[...lista].filter(a=>!ordem.includes(a))]){
        if(!lista.has(acao))continue;
        acaoInterface(acao,voltarFoco);
        if(estado()!==inicial){
            if(acoes.includes('pular'))Entrada.descartarPulo();
            if(acoes.includes('atacar'))Entrada.descartarAtaque();
            break;
        }
    }
}

addEventListener('keydown', e=>{
    if(typeof Calibracao!=='undefined'&&Calibracao.aberta)return;
    const acordou = !e.repeat && Entrada.registrar();
    ativarAudioETelaCheia(e);
    const acoes = Entrada.acoes(e.code);
    if(devOpen){ if(!e.repeat && acoes.includes('voltar')) devClose(); return; }
    const teclaFisica=code=>typeof Fliperama!=='undefined'&&Fliperama.teclaCalibrada(code)&&(e.code===code||Entrada.teclaSegurada(code));
    const ctrlLivre=e.ctrlKey&&!['ControlLeft','ControlRight'].some(teclaFisica);
    const altLivre=e.altKey&&!['AltLeft','AltRight'].some(teclaFisica);
    if(qbOpen || retratoAtivo() || ctrlLivre || altLivre || e.metaKey) return;
    if(acoes.length || (typeof Fliperama!=='undefined'&&Fliperama.teclaCalibrada(e.code))) e.preventDefault();
    if(acordou){ Entrada.limpar(); return; }
    Entrada.tecla(e.code, true, e.repeat);
    if(acoes.includes('pular')&&!puloNaPartida()) Entrada.descartarPulo();
    // A primeira pressão retoma o jogo. Ela não confirma itens do menu coberto pela demo.
    if(!acordou && !e.repeat) dispararAcoes(acoes,e.shiftKey);
});
addEventListener('keyup', e=>Entrada.tecla(e.code, false));
addEventListener('blur',Entrada.limpar);

// ★ CORREÇÃO UI PAUSE (v3.6): lógica do botão PAUSE (DOM). Alterna play<->pause e boss<->bpause; com S.m diferente de 'play'/'boss' o Game Loop não roda upd()/bossStep() = jogo parado.
const PAUSE_BTN=document.getElementById('pause-btn'); let pauseVis=null, pauseTxt='';
function alternarPausa(){
    if(S.m=='play'){ S.prevM='play'; S.m='pause'; beep(500,.1); }
    else if(S.m=='pause'){ S.m='play'; }
    else if(S.m=='boss' && B){ S.prevM='bpause'; S.m='bpause'; beep(500,.1); }
    else if(S.m=='bpause'){ S.m='boss'; }
    else if(S.m=='tut'){ S.m='tutpause'; beep(500,.1); }
    else if(S.m=='tutpause'){ S.m='tut'; }
}
PAUSE_BTN.addEventListener('click',e=>{ alternarPausa(); e.currentTarget.blur(); }); // click cobre mouse e toque; blur evita que a barra de espaço "clique" no botão
function atualizaBotaoPausa(){ // chamado a cada quadro: mostra o botão só durante o gameplay e troca o rótulo
    const vis=!Cutscene.ativa()&&['play','pause','boss','bpause','tut','tutpause'].includes(S.m);
    const pausado=['pause','bpause','tutpause'].includes(S.m), txt=IS_TOUCH?'★':pausado?'★ RETOMAR':'★ PAUSAR'; // v4.9: no celular o botão é só o ícone (não cobre o HUD)
    if(vis!==pauseVis){ PAUSE_BTN.hidden=!vis; pauseVis=vis; }
    if(txt!==pauseTxt){ PAUSE_BTN.textContent=txt; pauseTxt=txt; }
    const rotulo=pausado?'Retomar o jogo':'Pausar o jogo';
    if(PAUSE_BTN.getAttribute('aria-label')!==rotulo) PAUSE_BTN.setAttribute('aria-label',rotulo);
    atualizaControlesTouch(); // v4.9: mostra/oculta o gamepad virtual conforme o estado do jogo
}


// =====================================================================================================
// ★ v4.9 · GAMEPAD VIRTUAL (TOUCH) + RESPONSIVIDADE MOBILE
// - Cada dedo é rastreado pelo touch.identifier => MULTI-TOUCH real (andar + pular + atacar ao mesmo tempo, e deslizar de ◄ para ► sem soltar).
// - Os botões virtuais usam as mesmas ações de teclado e Gamepad API.
// - preventDefault em todos os eventos touch do gamepad (sem zoom, seleção, rolagem, puxar-para-atualizar nem atraso de 300 ms).
// =====================================================================================================
const PAD_EL=document.getElementById('pad'), PAD_BTNS=[...PAD_EL.querySelectorAll('button')];
const padTouches=new Map();                       // touch.identifier → ação
let padKbd=false, padVis=null, retratoIgnorado=false;
const padBotaoDe=el=>(el&&el.closest)?el.closest('#pad button'):null;
function padAplicar(){                            // recalcula T e o visual a partir de TODOS os dedos ativos
    const ativos=new Set(padTouches.values());
    Entrada.definirToque(ativos);
    PAD_BTNS.forEach(b=>{ if(b.dataset.acao) b.classList.toggle('on',ativos.has(b.dataset.acao)); });
}
function padSoltarTudo(){ padTouches.clear(); padAplicar(); }   // evita tecla "presa" quando o overlay some, a tela gira ou o app perde o foco
// ── ouvinte touchstart do gamepad ──
function padStart(e){
    e.preventDefault();
    checarEAtivarAudio();                          // AudioContext.resume() no primeiro toque
    for(const t of e.changedTouches){
        const b=padBotaoDe(document.elementFromPoint(t.clientX,t.clientY))||padBotaoDe(e.target); if(!b) continue;
        if(b.id==='radar-btn'){ radar(); continue; }            // radar: ação instantânea (acessibilidade)
        const k=b.dataset.acao; if(!k) continue;
        padTouches.set(t.identifier,k);
        if(k==='pular'||k==='atacar') vib(8);             // feedback tátil leve (respeita Configurações > Vibração)
    }
    padAplicar();
}
// ── ouvinte touchmove: deslizar o dedo de um botão para outro troca a direção sem soltar (se sair de todos, mantém o último) ──
function padMove(e){
    e.preventDefault();
    for(const t of e.changedTouches){
        if(!padTouches.has(t.identifier)) continue;
        const b=padBotaoDe(document.elementFromPoint(t.clientX,t.clientY));
        if(b&&b.dataset.acao&&b.dataset.acao!==padTouches.get(t.identifier)) padTouches.set(t.identifier,b.dataset.acao);
    }
    padAplicar();
}
// ── ouvinte touchend/touchcancel: solta só os dedos que saíram; o toque de soltar também destrava áudio e tela cheia (gesto válido) ──
function padEnd(e){
    e.preventDefault();
    for(const t of e.changedTouches) padTouches.delete(t.identifier);
    padAplicar();
    checarEAtivarAudio();                          // AudioContext.resume() (iOS exige touchend)
    fsAutoTentar();                                // Fullscreen automático (ignorado se já resolvido)
}
['touchstart','touchmove','touchend','touchcancel'].forEach((n,i)=>PAD_EL.addEventListener(n,[padStart,padMove,padEnd,padEnd][i],{passive:false}));
PAD_EL.addEventListener('contextmenu',e=>e.preventDefault());
// ── bloqueios globais de comportamento nativo do navegador mobile ──
['gesturestart','gesturechange','gestureend'].forEach(n=>document.addEventListener(n,e=>e.preventDefault(),{passive:false})); // pinça/zoom do iOS Safari
document.addEventListener('touchmove',e=>{ if(e.target.closest&&e.target.closest('#c,#pad,#bar,#rotate-overlay')) e.preventDefault(); },{passive:false}); // rolagem / puxar-para-atualizar (modais e Banco continuam rolando)
cv.addEventListener('contextmenu',e=>e.preventDefault());
// ── 1º toque em dispositivo cujo navegador não anunciou touch no carregamento: liga o modo touch na hora ──
addEventListener('touchstart',()=>{
    padKbd=false;                                  // tocou de novo: volta a mostrar o gamepad
    if(!IS_TOUCH){ IS_TOUCH=true; document.body.classList.add('touch'); document.documentElement.classList.add('touch'); aoMudarOrientacao(); }
},{passive:true,capture:true});
// ── notebook com tela de toque: se o jogador usar o teclado, o gamepad some até o próximo toque ──
addEventListener('keydown',e=>{ if(e.code&&e.code!='Unidentified') padKbd=true; },true); // qualquer tecla física esconde o gamepad virtual até o próximo toque (notebook com tela de toque)
addEventListener('blur',padSoltarTudo); document.addEventListener('visibilitychange',()=>{ if(document.hidden) padSoltarTudo(); });
// ── visibilidade: só na jogabilidade (fase, tutorial e luta do chefe, fora de diálogos/quiz/pausa) e fora do aviso de retrato ──
function atualizaControlesTouch(){
    const jogavel=(S.m=='play'&&L&&!L.quiz)||(S.m=='tut'&&TU)||(S.m=='boss'&&B&&!bossDlg());
    const vis=!!(IS_TOUCH&&!padKbd&&jogavel&&!retratoAtivo()&&!Cutscene.ativa());
    if(vis!==padVis){ padVis=vis; document.body.classList.toggle('pad-on',vis); if(!vis) padSoltarTudo(); }
}
// ★ ROTINA DE RESPONSIVIDADE PARA CELULARES: aviso para girar o aparelho (retrato) + pausa automática da partida
const MQ_RETRATO=window.matchMedia?matchMedia('(orientation: portrait)'):{matches:false};
const retratoAtivo=()=>IS_TOUCH&&MQ_RETRATO.matches&&!retratoIgnorado;
function aoMudarOrientacao(){
    const on=retratoAtivo(), ov=document.getElementById('rotate-overlay'); if(ov) ov.hidden=!on;
    if(on){ padSoltarTudo(); if(S.m=='play'||S.m=='boss'||S.m=='tut') alternarPausa(); }   // gira para retrato no meio da fase: pausa em vez de deixar o jogo rodar escondido
    setTimeout(devBtnGuard,200);
}
if(MQ_RETRATO.addEventListener) MQ_RETRATO.addEventListener('change',aoMudarOrientacao); else if(MQ_RETRATO.addListener) MQ_RETRATO.addListener(aoMudarOrientacao);
addEventListener('orientationchange',()=>setTimeout(aoMudarOrientacao,150)); addEventListener('resize',aoMudarOrientacao);
document.getElementById('rot-ignore').addEventListener('click',()=>{ retratoIgnorado=true; aoMudarOrientacao(); }); // quem quiser joga em retrato mesmo assim (tablet/dobrável)
aoMudarOrientacao();
// ===== fim do módulo GAMEPAD VIRTUAL =====


// =====================================================================================================
// ===== v3.5 · TUTORIAL PRÁTICO INTERATIVO (Onboarding obrigatório antes da Fase 1) =====
// Ambiente seguro (sem inimigos, sem buracos, sem dano). O jogador precisa ANDAR (direita e esquerda), PULAR (2x) e ATACAR (acertar o alvo).
// Só depois disso o jogo segue para a chegada de avião da Fase 1 (Ipanema). As três etapas são obrigatórias.
let TU=null;
const TUG=300, TUP=[[250,232,130]], TU_WALK=90;   // chão, plataforma de treino [x,y,largura] e distância mínima por direção
const TUT_STEPS=[
    {n:'ANDAR',  d:'Ande para a DIREITA e depois para a ESQUERDA.', k:'Joystick · esquerda e direita',     kt:'botões ◀ e ▶'},
    {n:'PULAR',  d:'Pule 2 vezes.',                                   k:'× · Pular',   kt:'botão PULAR'},
    {n:'ATACAR', d:'Lance o Fio Dourado e acerte o alvo.',            k:'□ · Atacar',          kt:'botão ATACAR'}
];
const tuCoarse=()=>{ if(IS_TOUCH) return true; try{ return matchMedia('(pointer:coarse)').matches; }catch(e){ return false; } };
function startTutorial(){
    TU={ step:0, t:0, ok:0, fin:0, dr:0, dl:0, jumps:0, hits:0, atkCool:0, ammo:3, refil:0, yarns:[], parts:[], tg:{x:540,shake:0}, /* v5.0: ammo = moedas-patas de TREINO */
         p:{x:80,y:TUG-28,vx:0,vy:0,w:26,h:28,face:1,on:1,hp:3,inv:0,ax:0,ph:0,lf:0} };
    devClearInput(); S.m='tut';
    const ab=document.getElementById('atk-btn'); if(ab) ab.style.display='block'; // mostra o botão ATACAR (toque) durante o treino
    say('Tutorial. '+TUT_STEPS[0].d);
}
function tutFinish(){ // fim do tutorial -> chegada de avião da Fase 1 (setPh(1) esconde de novo o botão ATACAR)
    if(!TU||!TU.fin) return; TU=null; setPh(1); S.m='cut1'; cut.t=0;
}
function tutDust(x,y){ for(let i=0;i<(S.calm?0:8);i++) TU.parts.push({x:x+(Math.random()-.5)*14,y,vx:(i%2?1:-1)*(.4+Math.random()*1.4),vy:-Math.random()*.9,l:26,m:26}); }
function tutOk(){ TU.ok=60; beep(990,.2); vib(40); }
function tutPhys(ctrl){ // mesma física do jogo (gravidade .6, pulo -12.5, velocidade 3); ctrl=0 trava os comandos
    const p=TU.p, ax=ctrl ? Entrada.horizontal() : 0; let jumped=0;
    p.ax=ax; p.vx=ax*FISICA_JOGADOR.passo; if(ax) p.face=ax;
    if(ctrl && Entrada.pulo() && p.on){ p.vy=-FISICA_JOGADOR.salto; p.on=0; jumped=1; tutDust(p.x+13,p.y+28); somPulo(); }
    if(ax&&p.on){ p.ph+=3; const fi=Math.floor(p.ph/8)%RUN_N; if(fi!==p.lf&&fi%4==0) tutDust(p.x+13-ax*8,p.y+28); p.lf=fi; }
    p.vy=Math.min(p.vy+FISICA_JOGADOR.gravidade,FISICA_JOGADOR.quedaMaxima); p.x=clamp(p.x+p.vx,0,W-p.w);
    const pb=p.y+p.h; p.y+=p.vy; let land=0;
    for(const [x,y,w] of [[0,TUG,W],...TUP]) if(p.x+p.w>x && p.x<x+w && p.vy>=0 && pb<=y+1 && p.y+p.h>=y){ p.y=y-p.h; p.vy=0; land=1; }
    if(land){ if(!p.on) tutDust(p.x+13,p.y+28); p.on=1; } else p.on=0;
    return {ax,jumped};
}
function tutStep(){
    const U=TU; U.t++; const p=U.p, r=tutPhys(!U.fin);
    if(U.atkCool>0) U.atkCool--;
    // ★ MUNIÇÃO (treino): atacar gasta 1 moeda-pata de treino; sem ela não lança. Recarrega sozinha se acabar, para o tutorial nunca travar.
    const infinita=devMunicaoInfinita();
    if(!U.fin && Entrada.ataque() && U.atkCool<=0){
        if(infinita||U.ammo>=1){ U.yarns.push({x:p.x+13,y:p.y+12,vx:p.face*7,life:70}); if(!infinita) U.ammo=Math.max(0,U.ammo-1); U.atkCool=30; somAtaque(); } // ataque: lança o Fio Dourado
        else { U.atkCool=25; beep(110,.12,'sawtooth'); }
    }
    U.ammo=Math.max(0,U.ammo);
    if(U.step==2 && !U.fin && !infinita && U.ammo<1 && U.yarns.length==0){ if(++U.refil>90){ U.ammo=3; U.refil=0; beep(1100,.08); } } else U.refil=0;
    U.yarns.forEach(y=>{ y.x+=y.vx; y.life--;
        if(y.life>0 && Math.abs(y.x-U.tg.x)<26 && Math.abs(y.y-(TUG-30))<28){ y.life=0; U.tg.shake=16; beep(660,.12); tutDust(U.tg.x,TUG-30); if(U.step==2&&!U.ok&&!U.fin) U.hits++; } });
    U.yarns=U.yarns.filter(y=>y.life>0&&y.x>-10&&y.x<W+10);
    if(U.tg.shake>0) U.tg.shake--;
    U.parts.forEach(q=>{q.x+=q.vx; q.y+=q.vy; q.vy*=.96; q.l--;}); U.parts=U.parts.filter(q=>q.l>0);
    if(!U.ok && !U.fin){ // verifica o passo atual
        if(U.step==0){ if(r.ax>0) U.dr=Math.min(TU_WALK,U.dr+FISICA_JOGADOR.passo); if(r.ax<0) U.dl=Math.min(TU_WALK,U.dl+FISICA_JOGADOR.passo); if(U.dr>=TU_WALK&&U.dl>=TU_WALK) tutOk(); }
        else if(U.step==1){ if(r.jumped) U.jumps++; if(U.jumps>=2) tutOk(); }
        else if(U.step==2){ if(U.hits>=1) tutOk(); }
    }
    if(U.ok>0 && --U.ok==0){ U.step++; if(U.step>=TUT_STEPS.length){ U.fin=1; say('Tutorial concluído! Vamos para Ipanema.'); } else say(TUT_STEPS[U.step].d); }
}
function drawTut(){
    const U=TU, p=U.p, t=U.t, bob=S.calm?0:Math.sin(t/8)*4;
    // cenário: Ipanema (céu, sol, morro, mar, areia e calçadão)
    const gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'#5cb8ec'); gr.addColorStop(1,'#ffe0a8'); g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle='#fff3b0'; g.beginPath(); g.arc(548,150,26,0,7); g.fill();
    g.fillStyle='#7d93a8'; g.beginPath(); g.moveTo(40,232); g.lineTo(80,160); g.lineTo(110,150); g.lineTo(150,232); g.fill();
    g.fillStyle='#6a8f6e'; g.beginPath(); g.moveTo(0,232); g.lineTo(60,190); g.lineTo(130,205); g.lineTo(200,232); g.fill();
    g.fillStyle='#3f93c9'; g.fillRect(0,232,W,30);
    g.fillStyle='#fff'; for(let i=0;i<16;i++) g.fillRect((i*47+(S.calm?0:t*.4))%W,240+(i%3)*8,14,2);
    g.fillStyle='#f1d9a0'; g.fillRect(0,262,W,TUG-262);
    g.fillStyle='#efe6d2'; g.fillRect(0,TUG,W,H-TUG);
    g.save(); g.strokeStyle='#2a2530'; g.lineWidth=5; // calçadão em ondas
    for(let r=0;r<3;r++){ g.beginPath(); for(let x=0;x<=W;x+=8){ const y=TUG+18+r*18+Math.sin(x*.05+r)*5; if(x) g.lineTo(x,y); else g.moveTo(x,y); } g.stroke(); }
    g.restore(); g.fillStyle='#b89a6a'; g.fillRect(0,TUG,W,4);
    TUP.forEach(([x,y,w])=>{ g.fillStyle='#8f7a55'; g.fillRect(x,y+6,w,TUG-y-6); g.fillStyle='#d8c090'; g.fillRect(x,y,w,10); g.fillStyle='#a58d62'; g.fillRect(x,y+10,w,3); });
    // alvo de treino
    const tg=U.tg, sx=(tg.shake>0&&!S.calm)?Math.sin(tg.shake*1.7)*4:0;
    g.fillStyle='#6b4f3a'; g.fillRect(tg.x-18+sx,TUG-8,6,8); g.fillRect(tg.x+12+sx,TUG-8,6,8);
    [[26,'#d22'],[20,'#fff'],[14,'#d22'],[8,'#fff'],[4,'#d22']].forEach(([rr,c])=>{ g.fillStyle=c; g.beginPath(); g.arc(tg.x+sx,TUG-30,rr,0,7); g.fill(); });
    tx('ALVO',tg.x,TUG-64,11,'#fff','center');
    // gato do jogador + novelos + partículas
    drawCatP(p,t);
    U.yarns.forEach(y=>{ g.fillStyle='#ffe08a'; g.beginPath(); g.arc(y.x,y.y,5,0,7); g.fill(); g.fillStyle='#ffc83d'; g.beginPath(); g.arc(y.x-1,y.y-1,2,0,7); g.fill(); });
    U.parts.forEach(q=>{ g.globalAlpha=q.l/q.m; g.fillStyle='#eadfc4'; const s2=2+Math.floor((1-q.l/q.m)*5); g.fillRect(Math.round(q.x),Math.round(q.y)-s2,s2,s2); }); g.globalAlpha=1;
    // setas-guia do passo atual
    if(!U.fin && !U.ok){
        if(U.step==0){ if(U.dr<TU_WALK) tx('▶',p.x+44+bob,p.y+16,20,'#ffd36b','center'); if(U.dl<TU_WALK) tx('◀',p.x-18-bob,p.y+16,20,'#ffd36b','center'); }
        else if(U.step==1) tx('PULAR',p.x+13,p.y-40-bob,13,'#ffd36b','center');
        else if(U.step==2) tx('▼',tg.x,TUG-78-bob,20,'#ffd36b','center');
    }
    // painel de instruções
    faixaArcade(30,10,580,92);
    tx('TUTORIAL · ambiente seguro (sem inimigos)',42,28,11,'#c58bff');
    if(!U.fin){
        const s=TUT_STEPS[Math.min(U.step,TUT_STEPS.length-1)];
        tx('Passo '+(U.step+1)+'/3 · '+s.n,42,50,16,'#e8b8f8');
        wrap(s.d,360,13).forEach((l,i)=>tx(l,42,69+i*15,13,'#fff'));
        tx('Comando: '+(tuCoarse()?s.kt:s.k),42,94,12,'#ffd36b');
        // progresso do passo (lado direito do painel)
        const bar=(x,y,w,v,lb)=>{ g.fillStyle='#2a1450'; g.fillRect(x,y,w,10); g.fillStyle=v>=1?'#3ddc84':'#a838f8'; g.fillRect(x,y,w*Math.min(1,v),10); tx(lb,x-6,y+9,11,'#fff','right'); };
        if(U.step==0){ bar(500,34,100,U.dr/TU_WALK,'→'); bar(500,52,100,U.dl/TU_WALK,'←'); }
        else if(U.step==1) tx('Pulos: '+Math.min(U.jumps,2)+'/2',596,52,14,'#e0b0ff','right');
        else { tx('Acertos: '+Math.min(U.hits,1)+'/1',596,52,14,'#e0b0ff','right'); tx(devMunicaoInfinita()?'Moedas-patas (treino): ∞':'Moedas-patas (treino): '+U.ammo+' · cada ataque gasta 1',596,70,11,(devMunicaoInfinita()||U.ammo>0)?'#ffd36b':'#ff8fc0','right'); }
    } else {
        tx('Tutorial concluído!',42,54,18,'#8ff0b0'); tx('Você já sabe andar, pular e atacar.',42,78,13,'#fff');
    }
    // checklist
    TUT_STEPS.forEach((s,i)=>{ const done=i<U.step||(i==U.step&&U.ok>0)||U.fin; tx((done?'✓ ':'○ ')+s.n,42+i*110,122,12,done?'#8ff0b0':'#fff'); });
    if(U.ok>0) tx('✓ Muito bem!',W/2,170,26,'#8ff0b0','center');
    if(U.fin){
        g.fillStyle='rgba(12,5,26,.82)'; g.fillRect(0,0,W,H);
        tx('Tutorial concluído!',W/2,100,30,'#8ff0b0','center');
        tx('Agora você está pronto para a Fase 1: Ipanema!',W/2,136,15,'#fff','center');
        tx('Dica: o ataque com o Fio Dourado é liberado a partir da Fase 2.',W/2,160,12,'#b79be0','center');
        btn(W/2-110,196,220,38,'Ir para Ipanema ✈',tutFinish,'#8a2be2','Ir para Ipanema');
        tx('× Confirmar',W/2,256,11,'#b79be0','center');
    }
    if(U.progresso>performance.now()){
        faixaArcade(184,306,272,32);
        tx(U.fin?'Tutorial concluído':`△ Progresso · ${U.step+1}/${TUT_STEPS.length} · ${TUT_STEPS[U.step].n}`,W/2,327,12,ARCADE_UI.gold,'center');
    }
    if(t<30){ g.fillStyle=`rgba(0,0,0,${1-t/30})`; g.fillRect(0,0,W,H); }
}


// v3.5: w:'b' = Gato (jogador) | w:'s' = GATO SÁBIO (antigo mago/sábio)
const C=[
    {w:'b',t:'Preciso reunir os Fios Dourados! Tenho a menor quantidade do mundo.'},
    {w:'s',fx:'tornado',t:'Eu sou o gato com o maior conhecimento. Lhe guiarei!'},
    {w:'s',t:'Este mapa irá guiá-lo. Sua jornada começará no Cristo Redentor.'},
    {w:'s',bub:1,t:'Você terá que reunir fios dourados para formar o Novelo Dourado Gigante, o maior novelo do mundo!'}, // bub: balão de flashback (1=silhueta, 2=revelado)
    {w:'s',bub:2,t:'Mas cuidado: o temido Cachorrão sempre quis esse novelo só para ele...'},
    {w:'b',t:'Cachorrão?! Então vou reunir os fios antes que ele chegue!'}
];
const TORN=60, dl=()=>C[cut.i].fx=='tornado'?TORN+12:0,
 chars=()=>Math.max(0,Math.floor((cut.t-dl())*.8));

function adv(){
    if(S.m=='boss'){ advB(); return; } // diálogos da luta final
    if(S.m=='final'){ advFin(); return; } // Cutscene final
    if(S.m=='cut1'||S.m=='cut2'||S.m=='cut3'||S.m=='cut4'||S.m=='cut5'){ cut.t=Math.max(cut.t,260); return; }
    if(S.m!='cut' || cut.t<dl()) return;
    const s=C[cut.i];
    if(chars()<s.t.length) { cut.t = dl()+s.t.length/.8+1; return; }
    cut.i++; cut.t=0;
    if(cut.i>=C.length) { S.m='black'; bt=0; }
    else if(!C[cut.i].fx) say(C[cut.i].t);
}


function drawTutorialPause(){
    drawTut(); UI.length=0;
    g.fillStyle='#0c051ce6'; g.fillRect(0,0,W,H);
    faixaArcade(130,61,380,239);
    tx('TUTORIAL PAUSADO',W/2,110,24,ARCADE_UI.light,'center');
    fioDecorativo(W/2,126,146);
    btn(180,150,280,36,'Retomar tutorial',()=>{S.m='tut';},'#8a2be2','Retomar tutorial');
    btn(180,194,280,36,'Configurações',()=>{S.prevM='tutpause'; S.m='set';},null,'Configurações');
    btn(180,238,280,36,'Voltar ao menu',voltarMenuLimpo,null,'Voltar ao menu');
}

function drawPauseMenu(){
    g.fillStyle='#0c051ce6'; g.fillRect(0,0,W,H);
    faixaArcade(94,15,452,339);
    tx('JOGO PAUSADO', W/2, 47, 24, ARCADE_UI.light, 'center');
    fioDecorativo(W/2,61,146);

    btn(W/2-150, 80, 300, 34, 'Retomar Jogo', ()=>S.m='play', '#8a2be2', 'Retomar');
    btn(W/2-150, 120, 300, 34, 'Reiniciar Fase', ()=>{ S.sc2=Math.max(0,L.base||0); /* ★ TRAVA: base nunca negativa */ S.ammo=Math.max(0,L.ammoBase|0); /* v5.0: munição volta ao valor do início da fase (sem farmar moedas) */ initLevel(); S.m='play'; }, '#8a1f5a', 'Reiniciar');

    tx(devAuth?'Selecionar Fase (modo dev: todas liberadas):':'Selecionar Fase Desbloqueada:', W/2, 170, 12, '#c58bff', 'center');
    for(let i=1; i<=5; i++){
        const unlocked = i <= S.unlockedPh || devAuth; // DEBUG: com o Modo Dev autenticado nenhuma fase fica bloqueada
        const bx = W/2 - 210 + (i-1)*85;
        btn(bx, 190, 75, 30, `Fase ${i}`, unlocked ? ()=>{ if(i>S.unlockedPh){ S.unlockedPh=i; devFios(i); } setPh(i); S.m='cut'+i; cut.t=0; } : null /* chegada de avião padronizada */, unlocked ? null : '#2a2038', `Fase ${i}`);
    }

    btn(W/2-150, 235, 300, 32, `Trocar Skin (${nomeSkinMaiusculo()})`, ()=>{
        const ul=SKINS.filter(isUnlocked); S.catSkin=ul[(ul.indexOf(S.catSkin)+1)%ul.length]; // Troca entre skins desbloqueadas
        beep(700, 0.1);
    }, null, 'Trocar skin');

    btn(W/2-150, 275, 300, 32, 'Configurações / Acessibilidade', ()=>{ S.prevM='pause'; S.m='set'; }, null, 'Configurações');
    btn(W/2-150, 315, 300, 32, 'Sair para o Menu Principal', voltarMenuLimpo, '#3a2f4a', 'Sair'); // v3.5: reset limpo
}

function layoutQuiz(texto, largura, tamanho, maxLinhas){
    let linhas=wrap(texto,largura,tamanho);
    const cabe=()=>linhas.length<=maxLinhas&&linhas.every(l=>g.measureText(l).width<=largura);
    while(!cabe()&&tamanho>9) linhas=wrap(texto,largura,--tamanho);
    if(cabe()) return {linhas,tamanho,completo:true};
    // Conteúdos personalizados enormes não podem invadir os botões ou o rodapé.
    const cortar=(linha,marcar)=>{
        if(!marcar&&g.measureText(linha).width<=largura) return linha;
        while(linha&&g.measureText(linha+'…').width>largura) linha=linha.slice(0,-1);
        return linha.trimEnd()+'…';
    };
    const sobra=linhas.length>maxLinhas;
    return {linhas:linhas.slice(0,maxLinhas).map((l,i)=>cortar(l,sobra&&i===maxLinhas-1)),tamanho,completo:false};
}
function drawQuiz(){
    const z=L.quiz, q=Q[z.i];
    g.fillStyle='#000c'; g.fillRect(0,0,W,H); 
    faixaArcade(20,10,600,340);
    
    tx(`Pergunta ${z.i+1}/${Q.length} · ${q.s}`, 36, 32, 12, '#c58bff');
    const enunciado=layoutQuiz(q.q,568,13,3);
    enunciado.linhas.forEach((l,i)=>tx(l,36,52+i*17,enunciado.tamanho));
    
    q.o.forEach((o,i)=>{
        const by = 100 + i*48;
        btn(36, by, 568, 40, `ABCD`[i]+') '+o, ()=>pick(i), z.w[i]?'#6b1646':(z.ok&&i==q.a?'#8a2be2':null), `Alternativa ${i+1}`);
    });
    
    if(z.ok || Object.keys(z.w).length){
        const retorno=layoutQuiz(z.ok?'Correto! '+q.e:'Ainda não. Tente outra opção.',z.ok?429:568,12,3);
        retorno.linhas.forEach((l,i)=>tx(l,36,301+i*14,retorno.tamanho,z.ok?'#e0b0ff':'#ff9ec7'));
    }
    if(z.ok) btn(480, 298, 124, 34, 'Continuar', closeQ, null, 'Botão Continuar');
    if(z.progresso>performance.now()){
        g.fillStyle=ARCADE_UI.trim; g.fillRect(36,333,568,1);
        tx(`Progresso · Vidas ${L.p.hp} · Pontos ${fmtScore()} · Perguntas ${L.ans}/${Q.length} · Patas ${L.coins}`,36,345,S.big?8:10,ARCADE_UI.gold);
    } else if(!z.ok&&!Object.keys(z.w).length){
        tx('Joystick: selecionar · × confirmar',W/2,336,11,ARCADE_UI.muted,'center');
    }
}

function drawHouse(){ // Interior da casa em Ipanema (diálogos e cena final)
    const fl=290;
    // Novo background nos diálogos: interior da casa do gato com vista direta para a praia de Ipanema
    g.fillStyle='#e9d9b8'; g.fillRect(0,0,W,fl);
    g.fillStyle='#8b5a2b'; g.fillRect(0,fl,W,H-fl); g.fillStyle='#74481f'; for(let x=0;x<W;x+=48) g.fillRect(x,fl,2,H-fl);
    g.fillStyle='#6b4220'; g.fillRect(0,fl,W,4);
    const wx=468, wy=20, ww=152, wh=170;
    g.fillStyle='#6b4a2f'; g.fillRect(wx-6,wy-6,ww+12,wh+12);
    g.save(); g.beginPath(); g.rect(wx,wy,ww,wh); g.clip();
    const sk=g.createLinearGradient(0,wy,0,wy+100); sk.addColorStop(0,'#5cb8ec'); sk.addColorStop(1,'#bfe6ff'); g.fillStyle=sk; g.fillRect(wx,wy,ww,100);
    g.fillStyle='#fff3c4'; g.beginPath(); g.arc(wx+30,wy+30,14,0,7); g.fill();
    g.fillStyle='#5f8a6a'; g.beginPath(); g.moveTo(wx+80,wy+104); g.lineTo(wx+105,wy+58); g.lineTo(wx+118,wy+74); g.lineTo(wx+136,wy+52); g.lineTo(wx+ww+10,wy+104); g.fill(); // Dois Irmãos
    g.fillStyle='#3f93c9'; g.fillRect(wx,wy+100,ww,34);
    g.fillStyle='#fff'; for(let i=0;i<6;i++) g.fillRect(wx+((i*37+FXFR()*.3)%ww),wy+108+(i%3)*9,14,2);
    g.fillStyle='#f1d9a0'; g.fillRect(wx,wy+134,ww,wh-134);
    g.fillStyle='#7a5a2f'; g.fillRect(wx+30,wy+96,5,60); g.fillStyle='#2f8f4a'; g.fillRect(wx+8,wy+90,44,6); g.fillRect(wx+16,wy+82,28,6); g.fillRect(wx+22,wy+76,16,6);
    g.restore();
    g.fillStyle='#6b4a2f'; g.fillRect(wx+ww/2-2,wy,4,wh); g.fillRect(wx,wy+wh/2-2,ww,4);
    g.fillStyle='#c0504d'; g.fillRect(wx-20,wy-8,14,wh+24); g.fillRect(wx+ww+6,wy-8,14,wh+24);
    tx('Ipanema', wx+ww/2, wy+wh+22, 12, '#7a5a2f', 'center');
    g.fillStyle='#5a6fa8'; g.fillRect(30,fl-70,200,70); g.fillStyle='#6f84be'; g.fillRect(40,fl-60,85,40); g.fillRect(135,fl-60,85,40); // sofá
    g.fillStyle='#b5503f'; g.fillRect(40,fl+6,400,24); g.fillStyle='#e8c070'; g.fillRect(40,fl+16,400,4); // tapete
    g.fillStyle='#a0522d'; g.fillRect(420,fl-30,22,30); g.fillStyle='#2f8f4a'; g.fillRect(416,fl-58,10,28); g.fillRect(430,fl-66,10,36); // vaso
    g.fillStyle='#f0e4b8'; g.fillRect(40,40,60,46); g.strokeStyle='#8b5a2b'; g.strokeRect(40.5,40.5,59,45); // quadro
}

function drawCut(){
    const fl=290, t=cut.t;
    drawHouse();
    if(cut.i>=2){ // Mapa em alta resolução (MAP_HD 640x360 reduzido: bordas nítidas)
        
        const m=cut.i==2?Math.min(1,t/45):1, e=m*m*(3-2*m), mw=60+180*e, mh=mw*.5625, mx=470+(190-470)*e, my=150+(14-150)*e; // o gato sábio entrega o mapa (com X no Ártico)
        g.fillStyle='#8b5a2b'; g.fillRect(mx-4,my-4,mw+8,mh+8); g.drawImage(MAP_HD,mx,my,mw,mh);
    }

    if(cut.i==1 && t<TORN && !S.calm){ /* ACESSIBILIDADE: sem tornado giratório */
        const sc=Math.min(1,t/15,(TORN-t)/15);
        for(let k=0; k<10; k++){
            g.fillStyle=k%2?'rgba(205,214,232,.85)':'rgba(160,172,196,.85)'; const w=(10+k*7)*sc;
            g.fillRect(456+Math.sin(t*.6+k*.8)*(3+k)*sc-w/2, fl-8-k*13*sc, w, 9);
        }
    }
    if(cut.i>=2 || (cut.i==1 && t>=TORN)){
        g.save(); g.globalAlpha=cut.i==1?Math.min(1,(t-TORN)/10):1;
        g.translate(520,fl-112); g.scale(-1,1); spr(cat('sabio','sit',Math.floor(fr/30)%2),0,0,128,128); /* v3.5: gato sábio (antes: mago) */ g.restore();
    }
    spr(cat(S.catSkin,'sit',Math.floor(fr/30)%2), 90,fl-112, 128,128);
    if(C[cut.i].bub){ const prev=cut.i>0&&C[cut.i-1].bub; drawFlashback(prev?1:Math.max(0,Math.min(1,(t-6)/14)), C[cut.i].bub==2?1:0); } // flashback do Cachorrão
    
    faixaArcade(20,H-98,600,84);
    const s=C[cut.i]; voice(chars(),s.t.length,s.w=='b'?1:.7); tx(s.w=='b'?'Gato':'Gato Sábio', 32,H-80, 13, s.w=='b'?'#f0a8f0':'#c58bff');
    const fs=14; wrap(s.t.slice(0,chars()),570,fs).forEach((l,i)=>tx(l, 32,H-58+i*(fs+(S.big?9:4)), fs));
    if(chars()>=s.t.length && FXBLINK(60,40)) tx('× Avançar', 580,H-24, 11, '#fff', 'center');
}

function drawCut2(){
    const t=cut.t/260, gr=g.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#f08a4b'); gr.addColorStop(1,'#ffe6a8');
    g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle='#fff3c4'; g.beginPath(); g.arc(520,80,30,0,7); g.fill();
    g.fillStyle='#d9a566'; g.beginPath(); g.moveTo(60,300); g.lineTo(150,220); g.lineTo(240,300); g.fill();
    g.fillStyle='#555a66'; g.fillRect(0,300,W,60); g.fillStyle='#fff';
    for(let i=0;i<W;i+=60) g.fillRect(i,326,30,4);
    
    g.fillStyle='#8a93a6'; g.fillRect(440,252,150,48);
    g.fillStyle='#cfe3ff'; for(let i=0;i<5;i++) g.fillRect(452+i*28,262,16,12);
    tx('Aeroporto do Cairo', 515, 244, 12, '#fff', 'center');

    arrive(t,'Chegando ao Cairo, Egito...'); // avião padronizado
}

function drawCut3(){
    const t=cut.t/260, gr=g.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#5a9bd8'); gr.addColorStop(1,'#e4f0ff');
    g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle='#fff9d6'; g.beginPath(); g.arc(560,70,26,0,7); g.fill();
    g.fillStyle='rgba(255,255,255,.85)';
    [[70,80,40],[300,60,34],[440,110,30]].forEach(([x,y,s])=>{ g.fillRect(x,y,s*2,s*.3); g.fillRect(x+s*.4,y-s*.2,s,s*.3); });
    for(let i=0;i<22;i++){
        const x=i*30-10, h=30+(i*29)%26, y=262-h;
        g.fillStyle=['#f3e6c8','#ecd2a8','#f2dcd3','#d3e2ea'][i%4]; g.fillRect(x,y,28,h+40);
        g.fillStyle='#c8553d'; g.beginPath(); g.moveTo(x-2,y); g.lineTo(x+14,y-9); g.lineTo(x+30,y); g.fill();
        g.fillStyle='#7a8a99'; g.fillRect(x+6,y+8,5,7); g.fillRect(x+17,y+8,5,7);
    }
    g.fillStyle='#e8ecef'; g.fillRect(82,146,16,120); g.fillStyle='#9fc4de'; g.fillRect(72,126,36,20);
    g.fillStyle='#d9dfe4'; g.fillRect(68,120,44,6); g.fillStyle='#89'; g.fillRect(89,102,2,18);
    g.fillStyle='#d8dde2'; g.fillRect(220,226,410,10);
    g.fillStyle='#8fb8d6'; g.fillRect(236,236,380,60);
    g.fillStyle='#e9eef2'; for(let x=236;x<616;x+=38) g.fillRect(x,236,3,60);
    g.fillStyle='#1d3f73'; g.fillRect(236,208,380,18);
    tx('AEROPORTO HUMBERTO DELGADO · LISBOA', 426,221, 11, '#fff', 'center');
    g.fillStyle='#555'; g.fillRect(222,170,2,56);
    g.fillStyle='#006600'; g.fillRect(224,170,9,12); g.fillStyle='#ff0000'; g.fillRect(233,170,15,12);
    g.fillStyle='#ffd400'; g.beginPath(); g.arc(233,176,3,0,7); g.fill();
    g.fillStyle='#4a4f5a'; g.fillRect(0,296,W,64); g.fillStyle='#fff';
    for(let i=0;i<W;i+=60) g.fillRect(i,326,30,4);
    arrive(t,'Chegando a Lisboa, Portugal...'); // avião padronizado
}

// Entrada de avião no Nível 1: chegada ao Rio de Janeiro
function drawCut1(){
    const t=cut.t/260, gr=g.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#5cb8ec'); gr.addColorStop(1,'#ffe0a8'); g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle='#fff3c4'; g.beginPath(); g.arc(520,80,30,0,7); g.fill();
    g.fillStyle='#3f93c9'; g.fillRect(0,250,W,50);
    g.fillStyle='#7d8f7a'; g.beginPath(); g.moveTo(40,250); g.lineTo(70,190); g.lineTo(130,175); g.lineTo(170,250); g.fill(); // Pão de Açúcar
    g.fillStyle='#6a8f6e'; g.beginPath(); g.moveTo(180,250); g.lineTo(240,200); g.lineTo(330,250); g.fill();
    g.fillStyle='#555a66'; g.fillRect(0,300,W,60); g.fillStyle='#fff'; for(let i=0;i<W;i+=60) g.fillRect(i,326,30,4);
    g.fillStyle='#8a93a6'; g.fillRect(440,252,150,48); g.fillStyle='#cfe3ff'; for(let i=0;i<5;i++) g.fillRect(452+i*28,262,16,12);
    tx('Aeroporto do Galeão', 515, 244, 12, '#fff', 'center');
    arrive(t,'Chegando ao Rio de Janeiro, Brasil...'); // avião padronizado
}

// Instanciação da fase Japão: cenário de chegada ao Japão
function drawCut4(){
    const t=cut.t/260, gr=g.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#f5a3b8'); gr.addColorStop(1,'#fff0d6'); g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle='#e0302f'; g.beginPath(); g.arc(520,80,30,0,7); g.fill();
    drawFuji(210,300,420,200);
    for(let i=0;i<5;i++){ const x=300+i*60; g.fillStyle='#6b4a2f'; g.fillRect(x-3,262,6,38); g.fillStyle='#f6b3c8'; g.beginPath(); g.arc(x,252,20,0,7); g.fill(); }
    g.fillStyle='#555a66'; g.fillRect(0,300,W,60); g.fillStyle='#fff'; for(let i=0;i<W;i+=60) g.fillRect(i,326,30,4);
    g.fillStyle='#8a93a6'; g.fillRect(440,252,150,48); g.fillStyle='#cfe3ff'; for(let i=0;i<5;i++) g.fillRect(452+i*28,262,16,12);
    tx('Aeroporto de Tóquio', 515, 244, 12, '#fff', 'center');
    arrive(t,'Chegando ao Japão...'); // avião padronizado
}

// Entrada de avião na Fase 5: chegada ao Ártico
function drawCut5(){
    const t=cut.t/260, gr=g.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#0d1b3a'); gr.addColorStop(1,'#2a7c8c'); g.fillStyle=gr; g.fillRect(0,0,W,H);
    for(let i=0;i<3;i++){ g.fillStyle=`rgba(80,255,170,${.12+i*.03})`; for(let x=0;x<W;x+=8) g.fillRect(x,40+i*22+Math.sin(x*.02+FXFR()*.02+i)*14,8,40); }
    g.fillStyle='#bfe0f2'; g.beginPath(); g.moveTo(30,300); g.lineTo(120,200); g.lineTo(210,300); g.fill();
    g.fillStyle='#fff'; g.beginPath(); g.moveTo(120,200); g.lineTo(100,225); g.lineTo(140,225); g.fill();
    g.fillStyle='#eaf6ff'; g.fillRect(0,300,W,60); g.fillStyle='#9fc3da'; for(let i=0;i<W;i+=60) g.fillRect(i,326,30,4);
    g.fillStyle='#8a93a6'; g.fillRect(440,252,150,48); g.fillStyle='#cfe3ff'; for(let i=0;i<5;i++) g.fillRect(452+i*28,262,16,12);
    tx('Estação Polar do Ártico', 515, 244, 12, '#fff', 'center');
    arrive(t,'Chegando ao Ártico...'); // avião padronizado
}

// Cutscene final e transição para Ipanema: diálogo -> novelo gigante -> avião -> casa -> encerramento
let fin={t:0,i:0,ph:'dlg'};
const FD=[
    {w:'p',t:'Anakim! Encontrei o último Fio Dourado!'},
    {w:'a',t:'Muito bem, viajante. Cada fio guarda o que você aprendeu pelo mundo.'},
    {w:'a',t:'Una todos eles e o Novelo Dourado Gigante será formado.'},
    {w:'p',t:'Então vamos juntá-los!'}
];
const finChars=()=>Math.max(0,Math.floor(fin.t*.8));
// ===== v3.5 · BUGFIX CUTSCENE FINAL (diálogo com Anakim): jogador SENTADO no chão durante TODO o diálogo =====
// Antes o gato ficava "congelado" na última pose do mapa (correndo/pulando). Agora: velocidade zero, pé no chão e pose 'sit' (ver drawLevel: p.sentado).
function sentarJogadorFinal(){
    if(!L||!L.p) return; const p=L.p;
    p.vx=0; p.vy=0; p.ax=0; p.on=1; p.inv=0; p.sentado=1;        // exemplo do pedido: velocidade 0 + pose "sentado"
    let chao=null; for(const [x,y,w] of plats){ if(p.x+p.w>x && p.x<x+w && y>=p.y+p.h-6 && (chao===null||y<chao)) chao=y; }
    if(chao!==null) p.y=chao-p.h;                                 // assenta no chão/plataforma logo abaixo (nunca no ar)
    if(AK) p.face=AK[0]>=p.x?1:-1;                                // olha para o Anakim
}
// ===== v3.5 · BUGFIX MODO DEV (tela preta no chefe -> final): pré-carrega/renderiza na memória o Ártico, o Cachorrão e os sprites antes da cena =====
function aquecerCenaBoss(){
    try{
        if(!IMG.dog1||!IMG.catrun) console.warn('Assets ainda não carregados (dog1/catrun).');
        bossBase(); for(let f=0;f<RUN_N;f++){ bossFrame(f,0); bossFrame(f,1); } bossFrame(0,2);   // Cachorrão (todos os quadros + flash + silhueta)
        const sk=S.catSkin; cat(sk,'sit',0); cat(sk,'sit',1); cat(sk,'jump',0); for(let f=0;f<CAT_RUN_N;f++) cat(sk,'run',f);  // gato do jogador
        cat('siames','sit',0); cat('siames','sit',1);                                              // Anakim
        for(let f=0;f<RUN_N;f++) dogSpr(5,f,0);                                                    // cães do Ártico
        if(L){ const m0=S.m; S.m='play'; try{ drawLevel(); } finally { S.m=m0; } }                 // pré-desenho do cenário do Ártico (popula caches de textura/props)
    }catch(e){ console.warn('aquecerCenaBoss falhou (o jogo segue):',e); }
}
function startFinal(){ L.tt=0; L.t=Math.max(L.t,60); fin={t:0,i:0,ph:'dlg'}; S.m='final'; sentarJogadorFinal(); say(FD[0].t); } // v3.5: L.t>=60 evita o fade preto; jogador sentado
function advFin(){
    if(fin.ph=='glory'){ if(fin.t>150) fin.t=Math.max(fin.t,GLORY_T-40); return; } // permite pular a glória (depois de 2,5 s)
    if(fin.ph!='dlg') return;
    const s=FD[fin.i];
    if(finChars()<s.t.length){ fin.t=s.t.length/.8+1; return; }
    fin.i++; fin.t=0;
    if(fin.i>=FD.length){ fin.ph='ball'; fin.t=0; } else say(FD[fin.i].t);
}
function finStep(){ // Timeline: dlg (manual) -> ball 360f -> plane 330f -> home 360f -> end
    fin.t++; if(L) L.t++; // v3.5: L.t continua contando (respiração do sprite sentado)
    if(fin.ph=='dlg') sentarJogadorFinal(); // v3.5: mantém o jogador sentado durante o diálogo com Anakim
    if(fin.ph=='ball' && fin.t>360){ fin.ph='plane'; fin.t=0; }
    else if(fin.ph=='plane'){ if(fin.t==120){ L.done=1; addScore(20); } /* +20 fase final */ if(fin.t>330){ fin.ph='home'; fin.t=0; say('De volta à casa, em Ipanema.'); } }
    else if(fin.ph=='home' && fin.t>360){ fin.ph='glory'; fin.t=0; say((SKIN_NAME[S.catSkin]||'Herói')+', o herói que resgatou o maior novelo do mundo!'); } // depois da casa: exaltação do gato do jogador
    else if(fin.ph=='glory' && fin.t>GLORY_T){ fin.ph='credits'; fin.t=0; anunciarCreditos(); }
}
function drawGiantFinal(t,demo){ // Todos os fios coletados se juntam e formam o novelo dourado gigante
    const ids=demo?[0,1,2,3,4]:S.fios.map((v,i)=>v?i:-1).filter(i=>i>=0), cx=W/2, cy=H/2-10;
    if(t<150){
        const m=t/150, k=m*m*(3-2*m);
        ids.forEach((_,j)=>{ const a=j/ids.length*6.283+t*.02, r=230*(1-k); drawFio(cx+Math.cos(a)*r, cy+Math.sin(a)*r*.6, 2); });
    } else {
        const r=Math.min(80,18+(t-150)*.35);
        g.fillStyle='rgba(255,224,138,.25)'; g.beginPath(); g.arc(cx,cy,r+14+Math.sin(t*.1)*4,0,7); g.fill();
        drawBall(cx,cy,r);
        if(t>260) tx('Novelo Dourado Gigante!', cx, cy+r+34, 20, '#e8b8f8', 'center');
    }
}
function drawHome(){
    drawHouse();
    spr(cat(S.catSkin,'sit',Math.floor(fr/30)%2), 90,162, 128,128);
    drawBall(300,268,24);
    faixaArcade(20,H-98,600,84);
    tx('Ipanema', 32,H-80, 13, '#f0a8f0'); voice(Math.floor(fin.t*.8),84,1); // miados no diálogo
    wrap('De volta em casa, em Ipanema. Com o Novelo Dourado Gigante, a aventura chegou ao fim.'.slice(0,Math.floor(fin.t*.8)),570,14).forEach((l,i)=>tx(l, 32,H-58+i*(S.big?24:18), 14));
    if(fin.t<40){ g.fillStyle=`rgba(0,0,0,${1-fin.t/40})`; g.fillRect(0,0,W,H); }
}
function drawEnd(){ // Tela de encerramento com a logo
    const gr=g.createRadialGradient(W/2,150,20,W/2,150,360); gr.addColorStop(0,'#2a0d47'); gr.addColorStop(1,'#07040d');
    g.fillStyle=gr; g.fillRect(0,0,W,H);
    tx(LOGO, W/2+3,113, 58, '#681898', 'center'); tx(LOGO, W/2,110, 58, '#e8b8f8', 'center'); // logo de encerramento
    drawImg('logo',46,70,76); drawImg('shield5',W-46,70,70); // IMAGE MAPPING: logo e escudo no encerramento
    tx('Em Busca do Fio Sagrado', W/2,142, 16, '#f6e9ff', 'center');
    ['banguela','branco','luke','poseidon','siames'].forEach((n,i)=>spr(cat(n,'sit',Math.floor((fr+i*15)/30)%2), W/2+(i-2)*110-48, 150, 96, 96)); // gatos 128px reduzidos p/ caber
    drawBall(W/2,275,20);
    tx('Obrigado por jogar!  Pontuação final: '+fmtScore(), W/2,318, 14, '#fff', 'center');
    // Os créditos já foram exibidos antes do ranking. Agora o jogador pode voltar ou reiniciar.
    // e SEM tocar no Ranking Top 10 (RANK/localStorage permanecem intactos).
    btn(W/2-175, 326, 170, 28, 'Jogar novamente', startGame /* startGame() chama resetJogoLimpo() */, '#8a2be2', 'Jogar novamente');
    btn(W/2+5, 326, 170, 28, 'Menu principal', voltarMenuLimpo, null, 'Menu principal'); // soft reset + retorno suave (fade) ao Menu Principal
}
function drawFinal(){
    if(fin.ph=='credits') return drawCredits(true);
    if(fin.ph=='home') return drawHome();
    if(fin.ph=='glory') return drawGlory();
    if(fin.ph=='end') return drawEnd();
    if(fin.ph=='name') return drawName(); // seleção de 3 caracteres
    if(fin.ph=='rank') return drawRank(); // Top 10
    drawLevel();
    if(fin.ph=='dlg'){
        g.save(); g.translate(0,-248); // v3.5: caixa de diálogo do Anakim movida para o TOPO (antes cobria o gato sentado e o Anakim)
        faixaArcade(20,H-98,600,84);
        const s=FD[fin.i]; voice(finChars(),s.t.length,s.w=='p'?1:.65); tx(s.w=='p'?SKIN_NAME[S.catSkin]:'Anakim', 32,H-80, 13, s.w=='p'?'#f0a8f0':'#c58bff');
        wrap(s.t.slice(0,finChars()),570,14).forEach((l,i)=>tx(l, 32,H-58+i*(S.big?24:18), 14));
        if(finChars()>=s.t.length && FXBLINK(60,40)) tx('× Avançar', 580,H-24, 11, '#fff', 'center');
        g.restore();
    } else if(fin.ph=='ball'){
        g.fillStyle='rgba(12,5,26,.85)'; g.fillRect(0,0,W,H); drawGiantFinal(fin.t);
    } else { // Avião resgata o jogador no templo
        const t=fin.t, px=L.p.x+13-Math.round(L.cam.x)-30, gy=L.p.y+28-Math.round(L.cam.y)-16;
        let x,y;
        if(t<170){ const e=Math.min(1,t/110), k=1-(1-e)*(1-e); x=-100+(px+100)*k; y=gy; }
        else { const f=t-170; x=px+f*f*.1; y=gy-f*.8; }
        drawPlane(x+30,y+16);
    }
}

function drawTitle(){
    fundoArcade(true);
    fioDecorativo(W/2,18,182);
    tx('Is Five Cats:', W/2,50, 34, '#e8b8f8', 'center');
    tx('Em Busca do Fio Sagrado', W/2,78, 16, '#f6e9ff', 'center');
    drawImg('logo',92,150,118); drawImg('five',W-92,150,72); // IMAGE MAPPING: logo e "5" com patinhas no menu
    // ★ v4.1 · MENU PRINCIPAL UNIFICADO E SIMÉTRICO (sem créditos): tudo centralizado em W/2
    // ===== v4.0 · SELEÇÃO DE DIFICULDADE (antes de a partida iniciar): Fácil 6º/7º · Médio 8º/9º · Difícil Ensino Médio =====
    { const bw=104, gp=6, bx0=Math.round((W-(3*bw+2*gp))/2);
      DIFS.forEach((d,i)=>{ const x=bx0+i*(bw+gp), sel=S.dif==d.k;
          btn(x,86,bw,22,d.nome.toUpperCase(),()=>{ S.dif=d.k; try{ localStorage.setItem('ifc_dif',d.k); }catch(e){} beep(900,.1); say('Dificuldade '+d.nome+': '+d.desc); }, sel?'#8a2be2':null, 'Dificuldade '+d.nome+': '+d.desc);
          if(sel){ g.strokeStyle='#ffd36b'; g.lineWidth=2; g.strokeRect(x-1,85,bw+2,24); g.lineWidth=1; } });
      tx(difInfo(S.dif).desc, W/2, 120, 10, '#c9b6e8', 'center'); }
    btn(W/2-110, 134, 220, 34, 'JOGAR  ▶', startGame, '#8a2be2', 'Jogar. Inicia a partida com o tutorial antes da fase 1'); // Iniciar Partida (Tutorial/Level 0 -> Fase 1)
    btn(W/2-110, 176, 106, 30, 'RANKING TOP 10', ()=>{ cur=null; S.rkBack='title'; S.m='rankview'; }, null, 'Ranking Top 10');
    btn(W/2+4,   176, 106, 30, 'CONFIGURAÇÕES', ()=>{ S.prevM='title'; S.m='set'; }, null, 'Configurações');
    btn(W/2-110, 214, 106, 30, 'CRÉDITOS', abrirCreditos, null, 'Créditos');
    btn(W/2+4, 214, 106, 30, 'MODO DEV', ()=>{ devShow(); }, '#3a2f4a', 'Modo desenvolvedor. Pede a senha'); // abre o painel (senha 1319# -> Banco de Perguntas CRUD)
    tx('v'+GAME_VERSION, W-8,H-6, 10, '#7d62a8', 'right');
    tx('Joystick: navegar · X: pular/confirmar · Quadrado: atacar · Triângulo: progresso · Estrela: pausa',W/2,255,S.big?8:10,ARCADE_UI.muted,'center');
    
    SKINS.filter(isUnlocked).forEach((n,i,arr)=>{ // Seletor com Luke e Poseidon desbloqueados
        const cx = W/2 + (i-(arr.length-1)/2)*90;
        const isSel = S.catSkin == n;
        molduraPixel(cx-34,H-81,68,72,isSel?'#51238a':ARCADE_UI.panel,isSel?ARCADE_UI.gold:ARCADE_UI.edge,5);
        const sk={x:cx-30, y:H-75, w:60, h:60, fn:()=>{ S.catSkin=n; beep(900,.1); say('Personagem alterado para ' + SKIN_NAME[n]); }, l:'Personagem '+SKIN_NAME[n], v:'Personagem '+SKIN_NAME[n], nav:true}; UI.push(sk); // nav: skins também recebem foco do teclado
        if(KN.on&&KN.key===kbChave(sk)){ g.strokeStyle='#ffd36b'; g.lineWidth=3; g.strokeRect(cx-34,H-79,68,68); g.lineWidth=1; }
        spr(cat(n,'sit',Math.floor((fr+i*20)/30)%2), cx-32, H-80, 64, 64);
        tx(SKIN_NAME[n], cx, H-12, 11, isSel?ARCADE_UI.gold:ARCADE_UI.muted, 'center');
    });
}

function drawSet(){
    fundoArcade(true);
    faixaArcade(108,27,424,328);
    fioDecorativo(W/2,83,146);
    tx('Configurações', W/2,70, 26, '#e8b8f8', 'center');
    
    [['Som','snd'],['Texto grande','big'],['Reduzir efeitos visuais','calm'],['Leitura em voz alta','voz'],['Vibração','vib']].forEach(([l,k],i)=>{
        btn(130, 100+i*40, 380, 32, l+': '+(S[k]?'LIGADO':'desligado'), ()=>{
            S[k] = S[k]?0:1; 
            if(k=='big'){ document.body.classList.toggle('big',!!S.big); say(S[k] ? 'Texto grande ativado' : 'Texto normal ativado'); } // texto grande também no HTML
            if(k=='voz'&&S.voz) say('Leitura ativada'); 
            if(k=='vib') vib(80);
            if(k=='calm'){ document.body.classList.toggle('calm',!!S.calm); try{ localStorage.setItem('ifc_calm',S.calm?'1':'0'); }catch(e){} say(S.calm?'Efeitos visuais reduzidos ativados':'Efeitos visuais normais'); } // ACESSIBILIDADE: Redução de Efeitos Visuais
        }, S[k]?'#8a2be2':null, `Alternar ${l}`);
    });
    tx('Reduzir efeitos: sem partículas, brilhos, piscadas e tremores.', W/2,308, 10, '#b79be0', 'center');
    btn(250, 316, 140, 34, 'Voltar', backSet, null, 'Voltar para o menu');
}

// v3.3: a antiga tela "Banco de Perguntas" desenhada no Canvas foi removida; ver o módulo "BANCO DE PERGUNTAS INDEPENDENTE + LOCALSTORAGE" no fim do script.

// ===== FLASHBACK DO GATO SÁBIO: balão de pensamento mostrando o Cachorrão cobiçando o Novelo Dourado Gigante =====
// rev=0: o vilão aparece só como silhueta sombria | rev=1: totalmente revelado, avançando para pegar o novelo
function drawFlashback(a,rev){
    const cx=532, cy=92+Math.sin(FXFR()/22)*2, rx=88, ry=56;
    g.save(); g.globalAlpha=a; g.fillStyle='#f6e9ff'; g.strokeStyle='#8a5ec0'; g.lineWidth=3;
    [[508,168,7],[493,177,5],[481,184,3.4]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.stroke(); g.fill(); }); // bolinhas do "pensamento" até a cabeça do gato sábio
    g.beginPath(); for(let i=0;i<14;i++){ const t=i/14*6.2832, x=cx+Math.cos(t)*rx, y=cy+Math.sin(t)*ry; g.moveTo(x+14,y); g.arc(x,y,14,0,7); }
    g.moveTo(cx+rx,cy); g.ellipse(cx,cy,rx,ry,0,0,7); g.stroke(); g.fill();                                             // nuvem
    g.save(); g.beginPath(); g.ellipse(cx,cy,rx-7,ry-7,0,0,7); g.clip();                                                 // tela do flashback
    const sg=g.createLinearGradient(0,cy-ry,0,cy+ry); sg.addColorStop(0,'#1a0833'); sg.addColorStop(1,'#5a229a'); g.fillStyle=sg; g.fillRect(cx-rx,cy-ry,rx*2,ry*2);
    const gy=cy+ry-18, yx=cx+50, yy=cy-4+Math.sin(FXFR()/14)*4;
    g.fillStyle='rgba(255,214,107,.14)'; g.beginPath(); g.arc(yx,yy,34+Math.sin(FXFR()/10)*3,0,7); g.fill();
    g.fillStyle='rgba(0,0,0,.35)'; g.fillRect(cx-rx,gy,rx*2,24);
    const sc=.72, lunge=rev?Math.max(0,Math.sin(FXFR()/16))*12:0, f=rev?Math.floor(FXFR()/5)%RUN_N:0; // com o corpo revelado, ele avança correndo atrás do novelo
    g.imageSmoothingEnabled=false; g.drawImage(bossFrame(f,rev?0:2),cx-70+lunge,gy-61*sc,100*sc,64*sc); 
    if(rev){ const ex=cx-70+lunge+(8+64)*sc, ey=gy-61*sc+20*sc; g.fillStyle='#ff2a2a'; g.fillRect(ex,ey,3,3); g.fillRect(ex+8,ey+1,3,3); } // olhar cobiçoso
    drawBall(yx,yy,14);
    g.fillStyle='#fff3b0'; for(let i=0;i<(S.calm?0:3);i++){ const t=fr/18+i*2.1; /* ACESSIBILIDADE: sem brilhos */ g.fillRect(yx+Math.cos(t)*26-1,yy+Math.sin(t)*18-1,3,3); }   // brilhos do novelo
    g.fillStyle='rgba(200,150,80,.14)'; g.fillRect(cx-rx,cy-ry,rx*2,ry*2);                                               // sépia de lembrança
    g.fillStyle='rgba(0,0,0,.08)'; for(let y=cy-ry;y<cy+ry;y+=(S.calm?9999:3)) g.fillRect(cx-rx,y,rx*2,1);
    const vg=g.createRadialGradient(cx,cy,20,cx,cy,rx); vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(0,0,0,.5)'); g.fillStyle=vg; g.fillRect(cx-rx,cy-ry,rx*2,ry*2);
    tx('flashback',cx,cy+ry-12,9,'#e8b8f8','center');
    g.restore(); g.restore();
}

// ===== CENA DESTACADA DE ENCERRAMENTO: o gato escolhido pelo jogador é exaltado pelo resgate do maior novelo do mundo =====
const GLORY_T=640;
function drawGlory(){
    const t=fin.t, name=SKIN_NAME[S.catSkin]||'Herói', cx=W/2, fy=272, rg=Math.min(1,t/120);
    const bgG=g.createLinearGradient(0,0,0,H); bgG.addColorStop(0,"#0c0618"); bgG.addColorStop(.6,"#2a0d47"); bgG.addColorStop(1,"#4a1380"); g.fillStyle=bgG; g.fillRect(0,0,W,H);
    g.save(); g.translate(cx,150); for(let i=0;i<(S.calm?0:14);i++){ /* ACESSIBILIDADE: sem raios girando */ const a=i/14*6.2832+t*.005; g.fillStyle=`rgba(255,214,107,${(.10+.05*Math.sin(t*.04+i))*rg})`; g.beginPath(); g.moveTo(0,0); g.lineTo(Math.cos(a-.07)*520,Math.sin(a-.07)*520); g.lineTo(Math.cos(a+.07)*520,Math.sin(a+.07)*520); g.closePath(); g.fill(); } g.restore(); // raios dourados girando
    const gl=g.createRadialGradient(cx,140,10,cx,140,190); gl.addColorStop(0,`rgba(255,224,138,${.38*rg})`); gl.addColorStop(1,'rgba(255,224,138,0)'); g.fillStyle=gl; g.fillRect(0,0,W,H);
    g.fillStyle='#1a0833'; g.fillRect(0,fy,W,H-fy); g.fillStyle='#8a1f3a'; g.fillRect(0,fy+4,W,26); g.fillStyle='#ffd36b'; g.fillRect(0,fy+4,W,2); g.fillRect(0,fy+30,W,2); // palco + tapete vermelho
    [[90,6,'#6b5420'],[66,14,'#8a74b0'],[44,22,'#b89a5a']].forEach(([hw,h,c])=>{ g.fillStyle=c; g.fillRect(cx-hw,fy-h,hw*2,h); g.fillStyle='#ffd36b'; g.fillRect(cx-hw,fy-h,hw*2,2); }); // pedestal em degraus
    const cheer=t>128, crowd=['sabio','siames','banguela','branco','luke','poseidon'].filter(n=>n!=S.catSkin).slice(0,5), CX=[64,144,224,418,498];
    crowd.forEach((n,i)=>{ // plateia: antes curvada em reverência, depois pulando de alegria
        const hop=(cheer&&!S.calm)?Math.abs(Math.sin((t+i*17)/8))*14:0, base=290-hop, sq=cheer?1:.92;
        g.save(); g.translate(CX[i],base); g.scale(1,sq); spr(cat(n,'sit',Math.floor((t+i*15)/30)%2),-42,-81.4,84,84); g.restore();
        if(cheer&&(t+i*23)%120<40) tx('Miau!',CX[i],base-96,11,'#fff','center');
    });
    if(t>130&&!S.calm) for(let i=0;i<60;i++){ /* ACESSIBILIDADE: sem confete */ const sp=1+(i%5)*.35, y=((t-130)*sp+i*41)%(H+30)-15, x=(i*97)%W+Math.sin((t+i*9)/18)*14; g.fillStyle=['#ffd36b','#f0a8f0','#8a2be2','#fff','#7fe0ff'][i%5]; g.fillRect(Math.round(x),Math.round(y),4,6); } // confete
    // herói: corre até o palco com o ciclo de corrida, salta no pedestal e é coroado de luz
    const yb=fy+20, yt=fy-22, e=Math.min(1,t/100), hx=t<100?-70+(cx+70)*(1-(1-e)*(1-e)):cx, hop=Math.min(1,Math.max(0,(t-100)/22));
    const hy=yb+(yt-yb)*hop-Math.sin(Math.PI*hop)*36, pose=t<100?'run':(t<122?'jump':'sit');
    const fr2=pose=='run'?Math.floor((hx+100)/9)%CAT_RUN_N:Math.floor(t/30)%2; // quadro do spritesheet pela posição
    g.fillStyle='rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(hx,(t<100?yb:yt)+4,46,8,0,0,7); g.fill();
    spr(cat(S.catSkin,pose,fr2),hx-75,hy-145.3,150,150);
    if(t>=122){ // halo + estrelinhas
        g.strokeStyle=`rgba(255,224,138,${.6+(S.calm?0:.3*Math.sin(t/8))})`; g.lineWidth=3; g.beginPath(); g.ellipse(hx,yt-132,30,8,0,0,7); g.stroke(); g.lineWidth=1;
        for(let i=0;i<(S.calm?0:6);i++){ const a=t/20+i*1.05; g.fillStyle='#fff3b0'; g.fillRect(hx+Math.cos(a)*62-2,yt-80+Math.sin(a)*46-2,4,4); }
    }
    if(t>150){ // o Novelo Dourado Gigante desce do céu e flutua sobre o herói
        const k=Math.min(1,(t-150)/60), ey=1-(1-k)*(1-k), by=-30+(yt-168+30)*ey+Math.sin(t/14)*3;
        g.fillStyle='rgba(255,224,138,.28)'; g.beginPath(); g.arc(hx,by,34+Math.sin(t/9)*4,0,7); g.fill(); drawBall(hx,by,22);
    }
    if(t>175){ const pop=Math.max(0,10-(t-175)/3); tx('GLÓRIA A '+name.toUpperCase()+'!',cx,40,Math.round(28+pop),'#ffe08a','center'); }
    const lines=[[200,'O herói que resgatou o maior novelo do mundo!'],[340,'Todos os gatos celebram a sua coragem e a sua sabedoria!'],[480,name+': lenda do Novelo Dourado Gigante!']];
    let cur2=null; lines.forEach(l=>{ if(t>=l[0]) cur2=l; });
    if(cur2){ g.fillStyle='#14082acc'; g.fillRect(40,H-50,560,34); g.strokeStyle='#ffd36b'; g.strokeRect(40.5,H-49.5,559,33); tx(cur2[1].slice(0,Math.floor((t-cur2[0])*1.4)),cx,H-28,15,'#fff','center'); }
    if(t<40){ g.fillStyle=`rgba(0,0,0,${1-t/40})`; g.fillRect(0,0,W,H); }
    if(t>GLORY_T-40){ g.fillStyle=`rgba(0,0,0,${(t-(GLORY_T-40))/40})`; g.fillRect(0,0,W,H); }
}


// ===== DEV MODE: Autenticação 1319# + Painel do Desenvolvedor =====
// Observação: a senha é verificada no próprio navegador (jogo de arquivo único); serve como trava de acesso, não como segurança real.
const DEV_PASS='1319#'; let devAuth=false, devOpen=false, devRkArm=0;
const $d=id=>document.getElementById(id);
function devView(){ $d('dev-auth').hidden=devAuth; $d('dev-panel').hidden=!devAuth; $d('dev-err').textContent=''; $d('dev-msg').textContent='';
    if(devAuth){ devFill(); setTimeout(()=>{ const b=$d('dev-levels').querySelector('button'); if(b) b.focus(); },30); } else { // painel aberto: foco no 1º botão (teclado)
        $d('dev-pass').value=''; setTimeout(()=>$d('dev-pass').focus(),30); } }
function devShow(){ devClearInput(); devOpen=true; $d('dev-ov').classList.add('on'); devView(); try{ speechSynthesis.cancel(); }catch(e){} } // o jogo fica pausado enquanto o modal está aberto
function devClose(){ devOpen=false; if(typeof Calibracao!=='undefined') Calibracao.fechar(); devRkReset(); $d('dev-ov').classList.remove('on'); $d('dev-pass').value=''; try{ document.activeElement.blur(); }catch(e){} }
function devLogin(){ // DEV MODE: Autenticação 1319#
    if($d('dev-pass').value===DEV_PASS){ devAuth=true; $d('dev-btn').classList.add('ok'); beep(900,.12); devView(); }
    else { $d('dev-err').textContent='Senha incorreta.'; $d('dev-pass').select(); beep(150,.2,'sawtooth'); }
}
// DEBUG: Correção no Modo Dev ---------------------------------------------------------------------------------
// Atalhos agora rodam numa FILA: o modal fecha e a ação executa no início do próximo quadro (devFlush), dentro de try/catch.
// Corrigidos: teclas/botões presos ao abrir o painel, botão do ranking preso em "CONFIRMAR", atalho do chefe sem fios/posição,
// salto para fase sem fios anteriores, clique em fase bloqueada no menu de pausa (TypeError) e falha silenciosa ao apagar o ranking.
let devPend=null, devRkTimer=0;
function devClearInput(){ padSoltarTudo(); Entrada.limpar(); }
function devRkReset(){ devRkArm=0; clearTimeout(devRkTimer); const b=$d('dev-rk'); if(b) b.textContent='Zerar Ranking Top 10'; }
function devRun(fn){ devPend=fn; if(qbOpen) qbShow('game'); devClose(); } // atalho do painel dev fecha o Banco, se aberto                         // enfileira e fecha o modal
function devFlush(){ // executa o atalho pendente num ponto seguro do loop; se falhar, volta ao menu em vez de travar
    if(!devPend) return; const fn=devPend; devPend=null;
    try{ fn(); acumulado=0; }catch(e){ console.error('Modo dev: falha no atalho, voltando ao menu.',e); devRecover(); }
}
function devRecover(){ try{ B=null; L=null; resetMatch(); devClearInput(); }catch(e){} S.m='title'; }
function devPrep(){ // limpa estado transitório (chefe, diálogos, entradas, voz) antes de qualquer atalho
    if(!['play','pause','boss','bpause'].includes(S.m)) resetMatch(); // fora de partida: começa uma partida limpa
    B=null; TU=null; cut={i:0,t:0}; vc=0; devClearInput(); // v3.5: também descarta o tutorial try{ speechSynthesis.cancel(); }catch(e){}
}
function devFios(n,all){ for(let i=0;i<5;i++) if(all||i<n-1) S.fios[i]=1; } // pular de fase = fios das fases anteriores já coletados
function devGoLevel(n){ // DEV MODE: Seleção de Fases (ignora bloqueio)
    n=Math.max(1,Math.min(5,Math.floor(+n)||1));
    devRun(()=>{ devPrep(); setPh(n); S.unlockedPh=Math.max(S.unlockedPh,n); devFios(n); initLevel(false); S.prevM='play'; S.m='play'; });
}
function devGoCave(){ // atalho: Ártico já dentro da caverna (para testar a zona de áudio)
    devRun(()=>{ devPrep(); setPh(5); S.unlockedPh=5; devFios(5); initLevel(false); const p=L.p; p.x=1620; p.y=GY-28; L.cam.x=clamp(p.x+13-W/2,0,WW-W); L.cam.y=clamp(p.y-H*.6,0,WH-H); S.prevM='play'; S.m='play'; });
}
function devGoBoss(){ // atalho para a Boss Fight (estado idêntico ao de quem acabou de pegar o último fio, dentro do templo)
    devRun(()=>{ devPrep(); setPh(5); S.unlockedPh=5; devFios(5,1); initLevel(false); const p=L.p; p.x=TH[0]-13; p.y=GY-28; L.thread=1; L.perfect=1; L.ans=Q.length; L.q=Q.map(()=>1); L.dopen=DR.map(()=>1);
        L.cam.x=clamp(p.x+13-W/2,0,WW-W); L.cam.y=clamp(p.y-H*.6,0,WH-H);
        L.t=Math.max(L.t,60); aquecerCenaBoss(); // v3.5 · BUGFIX tela preta: contador de quadros do nível + pré-carga do Ártico/Boss/sprites ANTES da cena
        startBoss(); });
}
function devSkin(n){ // DEV MODE: troca livre de personagem (valida e aquece o cache dos quadros para não piscar no jogo)
    if(!CATIMG[n]||n=='sabio'){ $d('dev-msg').textContent='Personagem inválido.'; return; }
    S.catSkin=n; try{ cat(n,'sit',0); cat(n,'sit',1); cat(n,'jump',0); for(let f=0;f<CAT_RUN_N;f++) cat(n,'run',f); }catch(e){}
    beep(900,.1); devFill(); $d('dev-msg').textContent='Personagem: '+(SKIN_NAME[n]||n);
}
function devResetRank(){ // DEV MODE: Reset do Ranking (confirmação em dois cliques, sem estado preso)
    const b=$d('dev-rk');
    if(!devRkArm){ devRkArm=1; b.textContent='Clique de novo para CONFIRMAR'; clearTimeout(devRkTimer); devRkTimer=setTimeout(devRkReset,4000); return; }
    devRkReset(); RANK=[]; cur=null; let ok=1; try{ localStorage.setItem('ifc_rank','[]'); }catch(e){ ok=0; }
    $d('dev-msg').textContent=ok?'Ranking Top 10 apagado.':'Ranking apagado só nesta sessão (o navegador bloqueou o armazenamento).'; beep(500,.2);
}
function devBossDerrotavel(){
    return devAuth&&(S.m==='boss'||S.m==='bpause')&&B?.b?.hp>0&&['enter','intro','fight'].includes(B.ph);
}
function devAtualizarTestes(){
    for(const [id,ativo,nome] of [
        ['dev-imortal',devImortalAtivo(),'Imortalidade'],
        ['dev-infinita',devMunicaoInfinita(),'Munição infinita']
    ]){
        const botao=$d(id);
        botao.setAttribute('aria-pressed',String(ativo));
        botao.classList.toggle('sel',ativo);
        botao.textContent=nome+': '+(ativo?'ligada':'desligada');
    }
    const podeDerrotar=devBossDerrotavel();
    $d('dev-derrotar-boss').disabled=!podeDerrotar;
    $d('dev-boss-dica').textContent=podeDerrotar
        ?'Encerra esta luta e mantém a sequência normal de vitória.'
        :'Disponível durante a batalha contra o Cachorrão.';
}
function devAlternarTeste(k){
    if(!devAuth) return;
    DEV_TESTES[k]=!DEV_TESTES[k];
    devAtualizarTestes();
    $d('dev-msg').textContent=$d(k==='imortal'?'dev-imortal':'dev-infinita').textContent+'.';
    beep(700,.08);
}
function devDerrotarBoss(){
    if(!devBossDerrotavel()) return;
    devRun(()=>{
        if(!devBossDerrotavel()) return;
        // A animação, o diálogo e a transição para o final são os da vitória normal.
        S.m='boss'; S.prevM='boss';
        B.b.hp=0;
        winBoss();
    });
}
function devFill(){
    devAtualizarTestes();
    { const bs=[...document.querySelectorAll('#dev-panel button:not(:disabled)')], i=bs.indexOf(document.activeElement); if(i>=0) setTimeout(()=>{ const b=document.querySelectorAll('#dev-panel button:not(:disabled)')[i]; if(b) b.focus(); },0); } // mantém o foco do teclado ao reconstruir os botões
    const mk=(box,items)=>{ const el=$d(box); el.textContent=''; items.forEach(([t,fn,on])=>{ const b=document.createElement('button'); b.type='button'; b.textContent=t; if(on) b.className='sel'; b.onclick=fn; el.appendChild(b); }); };
    mk('dev-levels',[...[1,2,3,4,5].map(n=>['Fase '+n+' · '+['Ipanema','Egito','Lisboa','Japão','Ártico'][n-1],()=>devGoLevel(n)]),['Ártico · Caverna (áudio)',devGoCave],['Chefe: Cachorrão',devGoBoss]]);
    mk('dev-skins',[['banguela','Banguela'],['branco','Síria'],['luke','Luke'],['poseidon','Poseidon'],['siames','Anakim']].map(([k,nm])=>[nm,()=>devSkin(k),S.catSkin==k]));
}
$d('dev-btn').onclick=()=>devShow();
$d('dev-calibracao').onclick=()=>Calibracao.abrir();
$d('dev-ok').onclick=devLogin; $d('dev-cancel').onclick=devClose; $d('dev-close').onclick=devClose; $d('dev-rk').onclick=devResetRank;
$d('dev-imortal').onclick=()=>devAlternarTeste('imortal');
$d('dev-infinita').onclick=()=>devAlternarTeste('infinita');
$d('dev-derrotar-boss').onclick=devDerrotarBoss;
$d('dev-logout').onclick=()=>{ devAuth=false; DEV_TESTES.imortal=DEV_TESTES.infinita=false; if(qbOpen) qbShow('game'); $d('dev-btn').classList.remove('ok'); devClose(); };
$d('dev-pass').addEventListener('keydown',e=>{ if(e.key=='Enter') devLogin(); });
// ===== INPUT MAPPING · MODO DEV: setas movem o foco entre os botões do painel; Enter/Espaço ativam o botão; Esc fecha =====
$d('dev-panel').addEventListener('keydown',e=>{
    const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key]; if(!d) return;
    const bs=[...$d('dev-panel').querySelectorAll('button:not(:disabled)')]; if(!bs.length) return;
    e.preventDefault(); const i=bs.indexOf(document.activeElement); bs[(i+d+bs.length)%bs.length].focus();
});
$d('dev-ov').addEventListener('pointerdown',e=>{ if(e.target===$d('dev-ov')) devClose(); }); // clicar fora fecha

// ===== v3.3 · CORREÇÃO DO BOTÃO "MODO DEV": rede de segurança em JavaScript =====
// O CSS já ancora o botão no canto superior direito (position:fixed). Esta função confere, a cada redimensionamento,
// se ele continua totalmente dentro do viewport e, se não estiver, força de novo top/right = 15px (safe zone).
function devBtnGuard(){
    const b=$d('dev-btn'); if(!b) return;
    const r=b.getBoundingClientRect(), vw=document.documentElement.clientWidth||innerWidth, vh=document.documentElement.clientHeight||innerHeight;
    if(r.left<0||r.top<0||r.right>vw||r.bottom>vh){ b.style.top='15px'; b.style.right='15px'; b.style.left='auto'; b.style.bottom='auto'; }
}
addEventListener('resize',devBtnGuard); addEventListener('orientationchange',()=>setTimeout(devBtnGuard,200)); devBtnGuard();

// ===== v3.3 · BANCO DE PERGUNTAS INDEPENDENTE + LOCALSTORAGE =====
// O Banco de Perguntas deixou de ser uma tela do Canvas. Agora é uma aplicação HTML própria (camada #qm-app) que lê/grava
// a MESMA base de dados que o jogo usa: localStorage['ifc_questions_v1'] = {v:1, t:<timestamp>, banks:{p1..p5, boss:[{s,q,o,a,e}]}}.
//  - Na primeira execução a base é semeada com as perguntas originais do jogo (Q1..Q5 e QB).
//  - O jogo lê a base ao iniciar cada fase (initLevel) e a luta do chefe (startBoss): substitui o conteúdo de Q1..Q5/QB NO LUGAR,
//    então toda a lógica antiga (portas do Ártico, fios, radar, resumo, chefe) continua funcionando sem alterações.
//  - Cada fase tem uma cota por dificuldade. O sorteio evita as perguntas dos quatro lotes anteriores.
let qbOpen=false;                                  // true enquanto o Banco de Perguntas (só via Modo DEV) estiver visível: o jogo fica pausado e sem teclado
const QB_KEY='ifc_questions_v1', QB_HIST_KEY='ifc_quiz_history_v1';
const QB_VERSAO=4, QB_JOGADAS=6, QB_MEMORIA=16, QB_RODADA=new Map();
const QB_LOTES={
    p1:{facil:3,medio:3,dificil:3}, p2:{facil:5,medio:3,dificil:3},
    p3:{facil:5,medio:3,dificil:3}, p4:{facil:4,medio:3,dificil:3},
    p5:{facil:14,medio:6,dificil:6}
};
let QB_HIST_MEM={}, QB_HIST_MEM_ONLY=false;
const qbId=q=>q.q.normalize('NFC').trim().replace(/\s+/g,' ').toLocaleLowerCase('pt-BR');
function qbUnicas(perguntas, identificar=qbId){
    const ids=new Set();
    return perguntas.filter(q=>{ const id=identificar(q); if(ids.has(id)) return false; ids.add(id); return true; });
}
function qbEmbaralha(lista){
    const o=lista.slice();
    for(let i=o.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [o[i],o[j]]=[o[j],o[i]]; }
    return o;
}
function qbAlternativas(q){
    const copia=clonaQ(q), indice=qbEmbaralha([0,1,2,3]);
    copia.o=indice.map(i=>q.o[i]); copia.a=indice.indexOf(q.a);
    return copia;
}
function qbHistorico(){
    if(QB_HIST_MEM_ONLY) return QB_HIST_MEM;
    try {
        const h=JSON.parse(localStorage.getItem(QB_HIST_KEY)||'{}');
        return h&&typeof h==='object'&&!Array.isArray(h)?h:{};
    } catch(e){ return QB_HIST_MEM; }
}
function qbUltimos(h,chave){
    return (Array.isArray(h[chave])?h[chave]:[]).filter(Array.isArray)
        .slice(-QB_MEMORIA)
        .map(grupo=>grupo.filter(id=>typeof id==='string').slice(0,30));
}
function qbSorteio(perguntas,n,ultimos){
    const ordem=qbEmbaralha(qbUnicas(perguntas));
    const visto=new Map(), janela=ultimos.slice(1-QB_JOGADAS);
    janela.forEach((lote,i)=>lote.forEach(id=>visto.set(id,i)));
    const livres=ordem.filter(q=>!visto.has(qbId(q)));
    // Se editaram o banco e não dá para respeitar os cinco lotes anteriores,
    // completa apenas com as perguntas que ficaram mais tempo sem aparecer.
    if(livres.length<n){
        const restantes=ordem.filter(q=>visto.has(qbId(q)))
            .sort((a,b)=>visto.get(qbId(a))-visto.get(qbId(b)));
        return qbEmbaralha([...livres,...restantes.slice(0,n-livres.length)]);
    }
    // A assinatura não depende da ordem: reordenar as mesmas perguntas não vale como conjunto novo.
    const assinatura=ids=>JSON.stringify(ids.slice().sort());
    const usados=new Set(ultimos.map(assinatura));
    const lote=livres.slice(0,n);
    if(!usados.has(assinatura(lote.map(qbId)))) return lote;
    // A reserva deixa alternativas elegíveis sem recuperar perguntas recentes.
    for(let i=n;i<livres.length;i++){
        for(let j=0;j<lote.length;j++){
            const variante=lote.slice(); variante[j]=livres[i];
            if(!usados.has(assinatura(variante.map(qbId)))) return qbEmbaralha(variante);
        }
    }
    // Tenta outras combinações quando trocar uma só não é suficiente.
    for(let i=0;i<12;i++){
        const variante=qbEmbaralha(livres).slice(0,n);
        if(!usados.has(assinatura(variante.map(qbId)))) return variante;
    }
    return lote;
}
function qbNovaPartida(){ QB_RODADA.clear(); }
const QB_BANKS=[
    {k:'p1',  nome:'Fase 1 · Ipanema', arr:()=>Q1, cap:()=>qCapFase(1), min:1, dif:true},
    {k:'p2',  nome:'Fase 2 · Egito',   arr:()=>Q2, cap:()=>qCapFase(2), min:1, dif:true},
    {k:'p3',  nome:'Fase 3 · Lisboa',  arr:()=>Q3, cap:()=>qCapFase(3), min:1, dif:true},
    {k:'p4',  nome:'Fase 4 · Japão',   arr:()=>Q4, cap:()=>qCapFase(4), min:1, dif:true},
    {k:'p5',  nome:'Fase 5 · Ártico',  arr:()=>Q5, cap:()=>qCapFase(5), min:1, dif:true},
    {k:'boss',nome:'Chefe · Cachorrão (inativo: luta só de combate)',arr:()=>QB, cap:()=>4, min:4}   // v3.6: o chefe não faz mais perguntas; banco preservado por compatibilidade com o LocalStorage
];
const clonaQ=q=>({s:q.s,q:q.q,o:[...q.o],a:q.a,e:q.e,d:DIF_KEYS.includes(q.d)?q.d:'facil'});   // v4.0: carrega a tag de dificuldade (padrão: Fácil)
const QB_DEFAULT={}, QB_NOVAS={}, QB_RESERVAS={};
QB_BANKS.forEach(b=>{
    QB_RESERVAS[b.k]=b.dif?QB_RESERVA[b.k].map(clonaQ):[];
    QB_NOVAS[b.k]=b.dif?[...QB_EXPANSAO[b.k],...QB_RESERVAS[b.k]].map(clonaQ):[];
    QB_DEFAULT[b.k]=b.arr().map(clonaQ).concat(QB_NOVAS[b.k].map(clonaQ));
});   // cópia das perguntas originais (antes de qualquer leitura do localStorage)
let QB_MEM=null, QB_LSOK=true;                      // reserva em memória caso o navegador bloqueie o localStorage

const qbOk=q=>!!q&&typeof q.s=='string'&&q.s.trim()&&typeof q.q=='string'&&q.q.trim()&&Array.isArray(q.o)&&q.o.length==4&&q.o.every(o=>typeof o=='string'&&o.trim())&&Number.isInteger(q.a)&&q.a>=0&&q.a<4;
const qbClean=q=>({s:q.s.trim(), q:q.q.trim(), o:q.o.map(o=>o.trim()), a:q.a, e:(typeof q.e=='string'&&q.e.trim())?q.e.trim():'A resposta certa é: '+q.o[q.a].trim()+'.', d:DIF_KEYS.includes(q.d)?q.d:'facil'}); // v4.0: perguntas antigas sem tag viram 'facil'

function qbRead(){ // lê e VALIDA a base; bancos ausentes/corrompidos voltam às perguntas originais
    let raw=null, data=null;
    try{ raw=localStorage.getItem(QB_KEY); }catch(e){ QB_LSOK=false; }
    if(raw){ try{ data=JSON.parse(raw); }catch(e){ data=null; } }
    if(QB_MEM&&(!data||QB_MEM.t>=(data.t||0))) data=QB_MEM;
    const out={};
    QB_BANKS.forEach(b=>{
        const src=data&&data.banks&&Array.isArray(data.banks[b.k])?data.banks[b.k]:null;
        let lst=src?src.filter(qbOk).map(qbClean):[];
        if(lst.length<b.min) lst=QB_DEFAULT[b.k].map(clonaQ);
        else if(b.dif) DIFS.forEach(d=>{ if(!lst.some(q=>q.d==d.k)) lst.push(...QB_DEFAULT[b.k].filter(q=>q.d==d.k).map(clonaQ)); }); // v4.0 · MIGRAÇÃO: base antiga (só Fácil) ganha as perguntas Médio/Difícil; nenhuma dificuldade fica vazia
        out[b.k]=lst;
    });
    return out;
}
function qbWrite(banks){ // grava a base inteira; devolve false se o navegador bloqueou o localStorage (aí vale só nesta sessão)
    const data={v:QB_VERSAO,t:Date.now(),banks}; QB_MEM=data;
    try{ localStorage.setItem(QB_KEY,JSON.stringify(data)); QB_LSOK=true; }catch(e){ QB_LSOK=false; }
    return QB_LSOK;
}
function qbSeed(){
    let data=null;
    try{ data=JSON.parse(localStorage.getItem(QB_KEY)||'null'); }catch(e){}
    if(data?.v>=QB_VERSAO) return;
    // Uma base da v5.6 já tem a primeira expansão; acrescenta apenas a reserva inédita.
    const base=qbRead(), extras=data?.v===3?QB_RESERVAS:QB_NOVAS;
    QB_BANKS.forEach(b=>{ base[b.k]=qbUnicas([...base[b.k],...extras[b.k].map(clonaQ)],q=>q.d+':'+qbId(q)); });
    qbWrite(base);
}
function qbPick(lst,cap,shuffle){ // se há mais perguntas que posições, sorteia `cap` delas (mantendo a ordem da lista, exceto no chefe)
    if(lst.length<=cap) return lst.map(clonaQ);
    const idx=lst.map((_,i)=>i); for(let i=idx.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [idx[i],idx[j]]=[idx[j],idx[i]]; }
    const sel=idx.slice(0,cap); if(!shuffle) sel.sort((a,b)=>a-b);
    return sel.map(i=>clonaQ(lst[i]));
}
function qbApplyPhase(n, registrar=true){
    const b=QB_BANKS[n-1]; if(!b?.dif) return;
    const chave=b.k+':'+S.dif, arr=b.arr();
    let lote=registrar?QB_RODADA.get(chave):null;
    if(!lote){
        const todas=qbRead()[b.k];
        let ativas=todas.filter(q=>q.d===S.dif);
        if(!ativas.length) ativas=QB_DEFAULT[b.k].filter(q=>q.d===S.dif);
        const cap=Math.min(b.cap(),QB_LOTES[b.k][S.dif]||1);
        const h=registrar?qbHistorico():{}, prev=qbUltimos(h,chave);
        const selecionadas=qbSorteio(ativas,cap,prev);
        lote=selecionadas.map(qbAlternativas);
        if(registrar){
            QB_RODADA.set(chave,lote);
            if(selecionadas.length){
                h[chave]=[...prev,selecionadas.map(qbId)].slice(-QB_MEMORIA);
                QB_HIST_MEM=h;
                try{ localStorage.setItem(QB_HIST_KEY,JSON.stringify(h)); }catch(e){ QB_HIST_MEM_ONLY=true; }
            }
        }
    }
    arr.splice(0,arr.length,...lote.map(clonaQ));
}
function qbApplyBoss(){ // chamado por startBoss(): 4 perguntas do banco do chefe (sorteadas se houver mais de 4)
    QB.splice(0,QB.length,...qbPick(qbRead().boss,4,true)); // v3.6: mantido só para o Banco de Perguntas; a luta do chefe não usa mais essas perguntas
}


// ---- Interface do Gerenciador (CRUD) -----------------------------------------------------------------------------
const $q=id=>document.getElementById(id);
const QM={tab:'all',dif:'all',msgT:0,arm:null,armT:0,resetArm:0};
const SUBJ_ALIAS={'Língua Portuguesa':'Português','English':'Inglês'};   // junta rótulos equivalentes
const SUBJ_ORDER=['Matemática','Física','Química','Biologia','Ciências','Astronomia','História','Geografia','Português','Literatura','Redação','Inglês','Filosofia','Sociologia','Artes','Educação Física'];
const bankSubj=s=>{ s=String(s).split(' - ')[0].trim(); return SUBJ_ALIAS[s]||s; };   // "História - Brasil" -> "História"
const subjCmp=(a,b)=>{ const x=SUBJ_ORDER.indexOf(a), y=SUBJ_ORDER.indexOf(b); return (x<0?99:x)-(y<0?99:y)||a.localeCompare(b,'pt-BR'); };
function qmEl(tag,cls,txt){ const e=document.createElement(tag); if(cls) e.className=cls; if(txt!==undefined) e.textContent=txt; return e; } // textContent: nada digitado vira HTML
function qmMsg(t,bad){ const s=$q('qm-status'); s.textContent=t; s.className=bad?'bad':''; clearTimeout(QM.msgT); QM.msgT=setTimeout(()=>{ s.textContent=''; },7000); }

function qbShow(which){ // 'app' | 'game' (v3.4: sem tela de boot; 'app' exige o Modo DEV já autenticado com 1319#)
    if(which=='app'&&!devAuth) return;                  // ROTA PROTEGIDA: sem a senha 1319# o Banco de Perguntas não abre
    $q('qm-app').hidden=which!='app'; qbOpen=which=='app';
    if(qbOpen){ devClearInput(); try{ speechSynthesis.cancel(); }catch(e){} try{ if(bgmBus&&AC){ bgmBus.gain.setTargetAtTime(0,AC.currentTime,.05); bgmTg=-1; } }catch(e){} } // silencia a música enquanto o jogo está pausado
    else { try{ document.activeElement.blur(); }catch(e){} }
    if(which=='app') qmRender();
    devBtnGuard();
}
// v3.4 · Dev -> Banco: fecha o modal (devAuth continua true) e abre o CRUD. Banco -> Dev: reabre o painel direto, SEM pedir a senha de novo.
function qbFromDev(){ if(!devAuth) return; devClose(); qbShow('app'); }
function qbBackToDev(){ qbShow('game'); devShow(); }

function qmRender(){
    const banks=qbRead(), total=QB_BANKS.reduce((s,b)=>s+banks[b.k].length,0);
    const tabs=$q('qm-tabs'); tabs.textContent='';
    [['all','Todos',total],...QB_BANKS.map(b=>[b.k,b.nome,banks[b.k].length])].forEach(([k,n,c])=>{
        const bt=qmEl('button',QM.tab==k?'sel':'',n+' ('+c+')'); bt.type='button'; bt.onclick=()=>{ QM.tab=k; qmRender(); }; tabs.appendChild(bt);
    });
    // v4.0: filtro por dificuldade (tag) da lista
    const dtabs=$q('qm-dif-tabs'); dtabs.textContent='';
    const cnt=k=>QB_BANKS.filter(b=>QM.tab=='all'||QM.tab==b.k).reduce((t,b)=>t+banks[b.k].filter(q=>k=='all'||q.d==k).length,0);
    [['all','Todas as dificuldades'],...DIFS.map(d=>[d.k,d.nome+' · '+d.tag])].forEach(([k,n])=>{
        const bt=qmEl('button',QM.dif==k?'sel':'',n+' ('+cnt(k)+')'); bt.type='button'; bt.onclick=()=>{ QM.dif=k; qmRender(); }; dtabs.appendChild(bt);
    });
    const info=$q('qm-info');
    if(QM.tab=='all') info.textContent=total+' perguntas no total, agrupadas por matéria.'+(QB_LSOK?'':' ⚠ O navegador bloqueou o armazenamento: as alterações valem só enquanto esta página estiver aberta.');
    else { const b=QB_BANKS.find(x=>x.k==QM.tab), n=banks[b.k].length;
        if(b.dif){ const por=DIFS.map(d=>d.nome+': '+banks[b.k].filter(q=>q.d==d.k).length).join(' · ');
            info.textContent=n+' perguntas no banco ('+por+'). Por partida: '+DIFS.map(d=>d.nome+' '+QB_LOTES[b.k][d.k]).join(' · ')+'. O sorteio protege contra repetições das últimas cinco jogadas e evita conjuntos antigos idênticos quando há opções.'+(QB_LSOK?'':' ⚠ Armazenamento bloqueado.'); }
        else info.textContent=n+' perguntas arquivadas. A luta do Cachorrão é de combate e não sorteia perguntas.'; }
    // lista agrupada por matéria
    const items=[]; QB_BANKS.forEach(b=>{ if(QM.tab!='all'&&QM.tab!=b.k) return; banks[b.k].forEach((q,i)=>{ if(QM.dif!='all'&&q.d!=QM.dif) return; items.push({b,i,q,sub:bankSubj(q.s)}); }); });
    const groups={}; items.forEach(it=>(groups[it.sub]=groups[it.sub]||[]).push(it));
    const list=$q('qm-list'); list.textContent='';
    const subs=Object.keys(groups).sort(subjCmp);
    if(!subs.length) list.appendChild(qmEl('p','qm-empty','Nenhuma pergunta com este filtro.'));
    subs.forEach(s=>{
        list.appendChild(qmEl('h3','',s+' ('+groups[s].length+')'));
        groups[s].forEach(it=>{
            const card=qmEl('div','qm-item'), top=qmEl('div','qm-top'), left=qmEl('div');
            const tag=qmEl('div'); tag.appendChild(qmEl('span','qm-badge',it.b.nome)); tag.appendChild(qmEl('span','qm-badge dif-'+it.q.d,difInfo(it.q.d).nome+' · '+difInfo(it.q.d).tag)); if(it.q.s!=s) tag.appendChild(qmEl('span','qm-badge',it.q.s));
            left.appendChild(tag); left.appendChild(qmEl('div','qm-q',it.q.q));
            const key=it.b.k+':'+it.i, del=qmEl('button','danger'+(QM.arm==key?' arm':''),QM.arm==key?'Confirmar?':'Excluir'); // botão Excluir ao lado de cada pergunta (2 cliques)
            del.type='button'; del.setAttribute('aria-label','Excluir pergunta: '+it.q.q); del.onclick=()=>qmDelete(it.b.k,it.i,key);
            top.appendChild(left); top.appendChild(del); card.appendChild(top);
            const ul=qmEl('ul','qm-opts'); it.q.o.forEach((o,j)=>ul.appendChild(qmEl('li',j==it.q.a?'ok':'','ABCD'[j]+') '+o+(j==it.q.a?'  ✓ correta':'')))); card.appendChild(ul);
            card.appendChild(qmEl('div','qm-exp','Explicação: '+it.q.e)); list.appendChild(card);
        });
    });
    // sugestões de matéria + opções de banco do formulário
    const dl=$q('qm-subjs'); dl.textContent=''; [...new Set(QB_BANKS.flatMap(b=>banks[b.k].map(q=>q.s)))].sort(subjCmp).forEach(s=>{ const o=document.createElement('option'); o.value=s; dl.appendChild(o); });
    const sel=$q('qm-bank'); if(!sel.options.length) QB_BANKS.forEach(b=>{ const o=document.createElement('option'); o.value=b.k; o.textContent=b.nome; sel.appendChild(o); });
    const r=$q('qm-reset'); r.textContent=QM.resetArm?'Clique de novo para CONFIRMAR':'Restaurar perguntas originais'; r.classList.toggle('arm',!!QM.resetArm);
}
function qmDelete(bk,i,key){ // REMOVER: primeiro clique arma ("Confirmar?"), segundo clique exclui
    if(QM.arm!=key){ QM.arm=key; clearTimeout(QM.armT); QM.armT=setTimeout(()=>{ QM.arm=null; if(!$q('qm-app').hidden) qmRender(); },3500); qmRender(); return; }
    QM.arm=null; clearTimeout(QM.armT);
    const banks=qbRead(), b=QB_BANKS.find(x=>x.k==bk);
    const qd=banks[bk][i];
    if(b.dif){ if(banks[bk].filter(x=>x.d==qd.d).length<=1){ qmMsg('Não é possível excluir: '+b.nome+' precisa de pelo menos 1 pergunta '+difInfo(qd.d).nome+' ('+difInfo(qd.d).tag+'), senão a fase ficaria sem caixas nessa dificuldade.',true); qmRender(); return; } }
    else if(banks[bk].length<=b.min){ qmMsg('Não é possível excluir: '+b.nome+' precisa de pelo menos '+b.min+' pergunta(s).',true); qmRender(); return; }
    banks[bk].splice(i,1); const ok=qbWrite(banks);
    qmMsg(ok?'Pergunta excluída. A caixa dela some na próxima fase iniciada.':'Excluída só nesta sessão (o navegador bloqueou o armazenamento).',!ok); qmRender();
}
function qmAdd(e){ // ADICIONAR: valida o formulário e grava no localStorage
    e.preventDefault();
    const bk=$q('qm-bank').value, s=$q('qm-subj').value.trim(), dif=$q('qm-dif').value, q=$q('qm-q').value.trim(), ex=$q('qm-e').value.trim();
    const o=[0,1,2,3].map(i=>$q('qm-o'+i).value.trim()), rr=document.querySelector('input[name=qm-a]:checked'), a=rr?+rr.value:-1;
    const err=!s?'Informe a matéria.':!DIF_KEYS.includes(dif)?'Selecione o Ano Escolar / Dificuldade (obrigatório).':!q?'Digite a pergunta.':o.some(x=>!x)?'Preencha as 4 alternativas.':new Set(o.map(x=>x.toLowerCase())).size<4?'As 4 alternativas devem ser diferentes entre si.':a<0?'Marque qual é a resposta correta.':null;
    if(err){ qmMsg(err,true); return; }
    const banks=qbRead();
    if(banks[bk].some(x=>x.q.toLowerCase()==q.toLowerCase())){ qmMsg('Esta pergunta já existe neste banco.',true); return; }
    banks[bk].push(qbClean({s,q,o,a,e:ex,d:dif})); const ok=qbWrite(banks);
    ['qm-q','qm-o0','qm-o1','qm-o2','qm-o3','qm-e'].forEach(id=>$q(id).value=''); document.querySelector('input[name=qm-a][value="0"]').checked=true; // mantém banco, matéria e dificuldade para cadastrar em série
    QM.tab=bk; QM.dif='all'; qmMsg(ok?'Pergunta adicionada em '+QB_BANKS.find(x=>x.k==bk).nome+' ('+difInfo(dif).nome+' · '+difInfo(dif).tag+'). Ela entra no sorteio das próximas partidas nessa dificuldade.':'Adicionada só nesta sessão (o navegador bloqueou o armazenamento).',!ok); qmRender();
}
function qmResetAll(){ // restaura as perguntas originais (confirmação em dois cliques)
    if(!QM.resetArm){ QM.resetArm=1; clearTimeout(QM.armT); QM.armT=setTimeout(()=>{ QM.resetArm=0; if(!$q('qm-app').hidden) qmRender(); },4000); qmRender(); return; }
    QM.resetArm=0; const d={}; QB_BANKS.forEach(b=>d[b.k]=QB_DEFAULT[b.k].map(clonaQ)); const ok=qbWrite(d);
    qmMsg(ok?'Perguntas originais restauradas.':'Restauradas só nesta sessão (armazenamento bloqueado).',!ok); qmRender();
}
$q('qm-play').onclick=()=>qbShow('game');            // "Fechar Banco": volta ao jogo
$q('qm-back').onclick=qbBackToDev;                   // "Voltar ao Modo Desenvolvedor": reabre o painel sem senha
$q('dev-qb').onclick=qbFromDev;                      // botão dentro do painel DEV (v3.4)
$q('qm-reset').onclick=qmResetAll;
$q('qm-form').addEventListener('submit',qmAdd);
addEventListener('keydown',e=>{ if(e.code=='Escape'&&!devOpen&&!$q('qm-app').hidden) qbBackToDev(); }); // Esc: volta do Banco ao painel DEV
addEventListener('storage',e=>{ if(e.key==QB_KEY&&!$q('qm-app').hidden) qmRender(); });                 // outra aba mexeu na base: atualiza a lista
// ===== fim do módulo do Banco de Perguntas =====

// ===== v3.8 · TELA CHEIA (reescrita à prova de falhas) =====
// Usa a Fullscreen API na página inteira (document.documentElement), com todos os prefixos (standard, moz, webkit, ms), assim o botão DEV e os modais continuam visíveis.
// Onde ela não existe/é proibida (ex.: iPhone/Safari, iframe sem allowfullscreen), cai num "pseudo tela cheia" por CSS (body.fs.pseudo). O canvas se ajusta sozinho (CSS 16:9, sem distorcer) e o mouse/toque é remapeado em pos().
let fsPseudo=false;
let fsAutoFim=false, fsAutoPend=false, fsAutoTent=0; // estado do fullscreen automático (declarado antes de qualquer uso)
const FS_MAX_TENT=12; // limite de tentativas reais (uma por gesto) antes de desistir e ficar só no pseudo tela cheia
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement||document.mozFullScreenElement||document.msFullscreenElement||null;
function fsPermitido(){ // false apenas quando o navegador/iframe proíbe explicitamente a tela cheia
    const v=[document.fullscreenEnabled,document.webkitFullscreenEnabled,document.mozFullScreenEnabled,document.msFullscreenEnabled].find(x=>x!==undefined);
    return v!==false;
}
// ★ CORREÇÃO FULLSCREEN (v3.8): função única e robusta, com fallbacks/prefixos. Devolve uma Promise (resolve só se a tela cheia REALMENTE foi ativada) ou null se não há API.
function forcarTelaCheia(){
    const el=document.documentElement; // raiz do documento: mantém #bar, #pad, botão DEV e modais visíveis
    const req=el.requestFullscreen||el.mozRequestFullScreen||el.webkitRequestFullscreen||el.msRequestFullscreen;
    if(!req) return null;
    let r;
    try{ try{ r=req.call(el,{navigationUI:'hide'}); }catch(e1){ r=req.call(el); } } // navegadores antigos não aceitam o argumento de opções
    catch(e){ return Promise.reject(e); }
    if(r&&typeof r.then=='function') return r;
    // Safari/Edge legados: requestFullscreen não devolve Promise -> confirma pelo estado real do documento
    return new Promise((res,rej)=>setTimeout(()=>fsEl()?res():rej(new Error('fullscreen negado')),700));
}
function sairTelaCheia(){
    const d=document, ex=d.exitFullscreen||d.mozCancelFullScreen||d.webkitExitFullscreen||d.msExitFullscreen;
    try{ if(ex){ const r=ex.call(d); if(r&&r.catch) r.catch(()=>{}); } }catch(e){}
}
function travarPaisagem(){ try{ if(screen.orientation&&screen.orientation.lock) screen.orientation.lock('landscape').catch(()=>{}); }catch(e){} }
function fsSync(){
    if(fsEl()){ fsPseudo=false; fsFinalizarAuto(); } // tela cheia real ativa: o automático já cumpriu o papel e os ouvintes iniciais são removidos (se o jogador sair com Esc/F, não força de novo)
    const on=!!fsEl()||fsPseudo; document.body.classList.toggle('fs',on); document.body.classList.toggle('pseudo',fsPseudo&&!fsEl());
    // v4.8 · UI LIMPA: removido o rótulo dinâmico "(F) Tela cheia" / "Sair da tela cheia (F)" do botão (o botão não existe mais)
    setTimeout(devBtnGuard,150);
}
function alternarTelaCheia(){
    fsFinalizarAuto(); // ação manual do jogador (botão/F): o automático nunca mais interfere
    if(fsEl()){ sairTelaCheia(); return; }
    if(fsPseudo){ fsPseudo=false; fsSync(); return; }
    const r=fsPermitido()?forcarTelaCheia():null;
    if(!r){ fsPseudo=true; fsSync(); return; }
    r.then(()=>{ travarPaisagem(); fsSync(); }).catch(()=>{ fsPseudo=true; fsSync(); });
}
['fullscreenchange','webkitfullscreenchange','mozfullscreenchange','MSFullscreenChange'].forEach(n=>document.addEventListener(n,fsSync));
// v4.8 · UI LIMPA: ouvinte do antigo botão "(F) Tela cheia" removido; a entrada em tela cheia é automática (ver fsGesto abaixo)

// ★ FULLSCREEN AUTOMÁTICO (v3.8) — ATRELADO À PRIMEIRA INTERAÇÃO DO JOGADOR (User Gesture).
// Navegadores bloqueiam requestFullscreen() no carregamento; por isso a tentativa roda DENTRO do primeiro clique/toque/tecla (tela de boot/bloqueio, tecla T, etc.) e também em startGame().
// Melhorias sobre a v3.7: (1) removida a checagem de navigator.userActivation.isActive, que descartava gestos válidos (pointerdown/touchstart ainda não "ativam" em alguns navegadores);
// (2) escuta vários eventos de gesto (pointerdown/up, mousedown/up, click, touchend, keydown/up) e TENTA DE NOVO a cada um até conseguir (a v3.7 desistia/trocava p/ pseudo após falhas);
// (3) o sucesso só é contado quando a tela cheia REALMENTE ativa; (4) se falhar, entra no pseudo tela cheia (canvas 16:9 proporcional) e continua tentando a versão real nos próximos gestos.
// ── Estado do ouvinte inicial: lista de eventos e remoção (removeEventListener) assim que a tela cheia for resolvida ──
const FS_GESTOS=['pointerdown','pointerup','mousedown','touchend','click','keydown']; // eventos que contam como "gesto do usuário"
function fsFinalizarAuto(){ // encerra o modo automático e REMOVE os ouvintes do primeiro clique/toque/tecla (evita chamadas redundantes na partida)
    fsAutoFim=true;
    FS_GESTOS.forEach(tp=>removeEventListener(tp,fsGesto,true));
}

// ★★ FUNÇÃO DE ATIVAÇÃO AUTOMÁTICA DA TELA CHEIA: chama forcarTelaCheia() (requestFullscreen + prefixos webkit/moz/ms) — só roda dentro de um gesto do jogador.
function fsAutoTentar(){
    if(fsAutoFim) return;                                   // já resolvido (ou o jogador decidiu sozinho)
    if(fsEl()){ fsSync(); return; }                         // já está em tela cheia: encerra o automático e remove os ouvintes
    if(!fsPermitido()){ fsPseudo=true; fsFinalizarAuto(); fsSync(); return; } // proibido (ex.: iframe sem allowfullscreen): vai direto ao pseudo
    if(fsAutoPend) return;                                  // uma tentativa já está em andamento (o navegador consome a ativação na 1ª chamada e rejeitaria a 2ª)
    const r=forcarTelaCheia();                              // ← chamada da Fullscreen API dentro do gesto do usuário
    if(!r){ fsPseudo=true; fsFinalizarAuto(); fsSync(); return; }               // sem API (ex.: iPhone): pseudo tela cheia
    fsAutoPend=true;
    r.then(()=>{ fsAutoPend=false; fsPseudo=false; fsFinalizarAuto(); travarPaisagem(); fsSync(); })
     .catch(()=>{ fsAutoPend=false; if(fsEl()) return;      // uma tentativa anterior já venceu: ignora a falha tardia
                  if(++fsAutoTent>=FS_MAX_TENT) fsFinalizarAuto(); // desiste (e remove os ouvintes) após várias recusas reais
                  fsPseudo=true; fsSync(); });              // negado: pseudo agora, real de novo no próximo gesto válido (a guarda é liberada)
}
// v4.7 · só reage a eventos que o navegador reconhece como ATIVAÇÃO do usuário (keydown exceto Esc, mousedown/pointerdown de mouse,
// pointerup/touchend de toque, click). pointerdown/touchstart de TOQUE não ativam: tentar neles só gerava uma recusa e adiava a tela cheia para o 2º toque.
function fsGestoValido(ev){
    switch(ev.type){
        case 'keydown': return !Entrada.acoes(ev.code).some(a=>a==='voltar'||a==='telaCheia') && !ev.repeat; // Esc não é gesto válido; F já alterna sozinha
        case 'pointerdown': return ev.pointerType=='mouse';
        case 'pointerup': return ev.pointerType!='mouse';
        default: return true;                                                       // mousedown, touchend, click
    }
}
// ★★ OUVINTE DO PRIMEIRO CLIQUE/TOQUE/TECLA: dispara fsAutoTentar() no 1º gesto válido do jogador (removido por fsFinalizarAuto() quando a tela cheia é resolvida)
function fsGesto(ev){
    if(fsAutoFim || (typeof Calibracao!=='undefined'&&Calibracao.aberta)) return;
    if(!fsGestoValido(ev)) return;
    fsAutoTentar();
}
FS_GESTOS.forEach(tp=>addEventListener(tp,fsGesto,true)); // captura: roda antes de qualquer handler do jogo
['fullscreenerror','webkitfullscreenerror','mozfullscreenerror','MSFullscreenError'].forEach(n=>document.addEventListener(n,()=>{ if(!fsEl()&&!fsAutoFim){ fsPseudo=true; fsSync(); } })); // erro explícito do navegador: mantém o pseudo tela cheia
// ===== fim do módulo de Tela Cheia =====
