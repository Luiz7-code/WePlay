/* Is Fives Cats — js/game.js
 * Núcleo do jogo: controle de fases (setPh/initLevel), spawn dinâmico das caixas de pergunta, física e colisões AABB (upd),
 * respawn, cenários/desenho das fases e reset limpo de partida.
 * Carregado POR ÚLTIMO: ao final inicia o jogo.
 */

// Transição padronizada de avião (pouso no início de TODAS as fases): mesma trajetória, sombra e título
function arrive(t,title){ const e=Math.min(1,t), x=-90+e*560, y=Math.min(80+e*286,282);
    g.fillStyle='rgba(0,0,0,.22)'; g.fillRect(x-20,322,100,4); drawPlane(x+30,y+18); tx(title, W/2,50, 22, '#fff', 'center'); }

// ★ CORREÇÃO DA TRANSIÇÃO PARA O ÁRTICO (v5.0): a fase anterior é descartada ANTES de montar a nova (inimigos, novelos, partículas, boss e
// caches de sprites dos cães de outras fases), o que libera memória em aparelhos fracos. Antes, uma exceção em setPh/initLevel ficava
// repetindo a cada quadro (a tela escurecia pelo fade da cutscene e o jogo parecia travado, sem erro visível).
function limparFaseAnterior(novaFase){
    try{
        if(L){ L.dogs=[]; L.yarns=[]; L.parts=[]; L.quiz=null; L.pop=null; }
        B=null; TU=null;                                        // chefe/tutorial de partidas anteriores
        for(const k of Object.keys(cache)){ if(/^d[1-5]\d{2,3}$/.test(k) && k[1]!=String(novaFase)) delete cache[k]; } // sprites de cães de OUTRAS fases
    }catch(e){ console.warn('limparFaseAnterior:',e); }
}
let entradaTent=0;                                              // tentativas de entrada na fase (anti-loop infinito)
function entrarFaseSegura(n){
    n=Math.min(5,Math.max(1,Math.floor(Number(n))||1));         // índice da fase sempre dentro de 1..5 (sem out of bounds)
    try{
        limparFaseAnterior(n);
        setPh(n); initLevel();
        entradaTent=0; S.prevM='play'; S.m='play';
    }catch(e){
        console.error('Falha ao carregar a fase '+n+' (tentativa '+(entradaTent+1)+'):',e);
        if(++entradaTent<2){ try{ for(const k of Object.keys(cache)) delete cache[k]; }catch(_){} return; } // 1 nova tentativa no próximo quadro, com os caches limpos
        entradaTent=0; try{ voltarMenuLimpo(); }catch(_){ S.m='title'; } // saída segura: volta ao menu em vez de ficar preso na tela escura
    }
}
function setPh(n){
    n=Math.min(5,Math.max(1,Math.floor(Number(n))||1)); // v5.0: trava o índice da fase
    S.ph = n;
    if(n==5) ({Q,CN,plats,ST,DG,WW,WH,GY,TH,PL,CK,LK,PS,AK,DR,NP=[]} = P5); // Fase 5 Ártico
    else if(n==4) ({Q,CN,plats,ST,DG,WW,WH,GY,TH,PL,CK,LK,PS,AK,DR,NP=[]} = P4); // Fase Japão
    else if(n==3) ({Q,CN,plats,ST,DG,WW,WH,GY,TH,PL,CK,LK,PS,AK,DR,NP=[]} = P3);
    else if(n==2) ({Q,CN,plats,ST,DG,WW,WH,GY,TH,PL,CK,LK,PS,AK,DR,NP=[]} = P2);
    else ({Q,CN,plats,ST,DG,WW,WH,GY,TH,PL,CK,LK,PS,AK,DR,NP=[]} = P1);

    const atkBtn = document.getElementById('atk-btn');
    // v3.5 · UI LIMPA: não existe mais o texto fixo de teclas no rodapé; só o botão ATACAR (toque) continua alternando por fase
    if(atkBtn) atkBtn.style.display = (n >= 2) ? 'block' : 'none';
}

// ===== v4.1 · REMOÇÃO DO SISTEMA DE CRÉDITOS: insertCoin(), goLock(), tela de bloqueio e Attract Mode foram eliminados =====
// ===== Reinício isolado da partida =====
// Reinício da partida: zera APENAS o estado da partida. Persistem: RANK (ranking), skins (unlocked*, catSkin) e configurações
function resetMatch(){ S.sc2=0; S.ammo=0; S.fios=[0,0,0,0,0]; S.unlockedPh=1; S.ph=1; cur=null; nm=[0,0,0]; nmI=0; fin={t:0,i:0,ph:'dlg'}; }

// =====================================================================================================
// ===== v3.5 · STATE MANAGEMENT: RESET LIMPO SEM REFRESH (sem location.reload) =====
// Chamado no FIM DA PARTIDA (tela final: "Jogar novamente", "Menu principal", "Continuar"), ao SAIR para o menu no meio da partida
// e ao INICIAR uma nova partida. Zera: inventário de skins (fica só a padrão), pontos, fios, fase, vida/posição (L e B são descartados
// e recriados por initLevel/startBoss), cutscenes, tutorial e entradas. PERSISTEM: ranking Top 10 (localStorage intocado), configurações e Banco de Perguntas.
let FADE=0; // fade-in em canvas (quadros restantes) para a transição ser fluida, sem recarregar a página
const nomeSkinMaiusculo=()=>(SKIN_NAME[S.catSkin]||S.catSkin).toUpperCase(); // v3.5 · MENU DE PAUSA: "SÍRIA" (antes saía "BRANCO")
function resetJogoLimpo(){
    qbNovaPartida();
    resetMatch();                                              // pontos, fios, fase 1, cursor do ranking, estado da cutscene final
    S.unlockedWhite=0; S.unlockedLuke=0; S.unlockedPoseidon=0; // inventário de skins: some tudo...
    S.catSkin='banguela';                                      // ...e só a skin padrão permanece
    S.sc2=0; S.ammo=0; S.fios=[0,0,0,0,0]; S.unlockedPh=1; S.ph=1; S.prevM=null; // v5.0: a munição também zera no reset limpo
    L=null; B=null; TU=null;                                   // vida e posições: o nível/arena são recriados do zero (initLevel/startBoss)
    cut={i:0,t:0}; bt=0; vc=0; cur=null;
    devClearInput(); try{ speechSynthesis.cancel(); }catch(e){}
    setPh(1);                                                  // volta os dados da Fase 1 (e esconde o botão ATACAR)
    FADE=40;                                                   // transição suave via Canvas
}
function voltarMenuLimpo(){ resetJogoLimpo(); S.m='title'; }  // sair para o menu = partida encerrada


function startGame() {
    if(!navigator.userActivation||navigator.userActivation.isActive) fsAutoTentar(); // v4.7: no pointerdown de TOQUE ainda não há ativação; quem tenta é o pointerup/touchend (ouvinte em ui.js)
    // ★ v4.8 · TELA CHEIA AUTOMÁTICA ACOPLADA AO CLIQUE/TECLA DE INÍCIO (Jogar / Enter): a chamada acima entra em Fullscreen sem pedir confirmação
    // ★ FULLSCREEN AUTOMÁTICO: ao iniciar a partida (gesto do jogador) tenta entrar em tela cheia, se ainda não entrou
    // ★ v4.1 · CRÉDITOS REMOVIDOS: a partida inicia direto (sem checar nem consumir crédito)
    // v3.5 · STATE MANAGEMENT: cada partida nova começa do zero (skins, vida, posições) sem recarregar a página; no Modo DEV a skin escolhida é mantida
    const skinDev=S.catSkin; resetJogoLimpo(); if(devAuth && CATIMG[skinDev] && skinDev!='sabio') S.catSkin=skinDev;
    setPh(1);
    S.m = 'cut';
    cut = {i: 0, t: 0};
}


// =====================================================================================================
// ===== v4.0 · SPAWN DINÂMICO DAS CAIXAS DE PERGUNTAS (Level Design procedural) =====
// O nº de caixas NÃO é mais fixo: a cada início de fase o jogo lê o array de perguntas ATIVAS (Q, já filtrado pela dificuldade
// escolhida no Menu e sincronizado com o Banco de Perguntas/CRUD) e instancia UMA caixa numerada por pergunta.
//   - Banco com 5 perguntas -> 5 caixas. Adicionou uma -> 6 caixas na próxima jogada. Removeu uma -> a caixa some.
//   - Fases 1-4: as caixas são distribuídas por igual ao longo do percurso, sobre o topo das plataformas, evitando bandeiras,
//     NPCs, fio dourado, avião, patrulhas de cachorros e moedas (se faltar espaço, relaxa moedas e depois patrulhas).
//   - Fase 5 (Ártico): as caixas ficam em pares no chão da caverna, com uma porta secreta a cada 2 perguntas; a caverna, o
//     templo, o Anakim e o fio dourado se deslocam conforme o nº de perguntas (14 perguntas = layout original).
// =====================================================================================================
const Q_ESPACO=60;     // distância mínima entre caixas (o gatilho de cada caixa tem raio de 30 px)
const Q_X_MIN=150;     // zona segura do início da fase (o gato nasce em x=60)
const Q5_MAX=30;       // máx. de caixas na Fase 5 (15 portas) para a fase não ficar longa demais
let TEMPLO_X=3800;     // x do início do Templo Sagrado (Fase 5); muda com o nº de perguntas

function qConflito(P,sx,sy,nivel){ // nivel 0: evita tudo | 1: ignora moedas | 2: ignora moedas e patrulhas
    const hit=(b,m)=>ov({x:sx-12-m,y:sy-30-m,w:24+2*m,h:30+2*m},b);   // caixa da pergunta + folga
    if((P.CK||[]).some(c=>hit({x:c[0],y:c[1]-44,w:21,h:44},16))) return true;
    if((P.NP||[]).some(c=>hit({x:c[3]-32,y:c[4]-56,w:64,h:64},16))) return true;
    if(P.AK && hit({x:P.AK[0]-32,y:P.AK[1]-56,w:64,h:64},16)) return true;
    if(P.TH && hit({x:P.TH[0]-24,y:P.TH[1]-30,w:48,h:60},16)) return true;
    if(P.PL && hit({x:P.PL[0]-70,y:P.PL[1]-100,w:140,h:130},8)) return true;
    if(nivel<2 && (P.DG||[]).some(d=>hit({x:d[0],y:d[2]-DH,w:d[1]-d[0],h:DH},16))) return true;
    if(nivel<1 && (P.CN||[]).some(c=>hit({x:c[0]-6,y:c[1]-6,w:12,h:12},4))) return true;
    return false;
}
function qCandidatos(P,nivel){ // posições possíveis sobre o topo das plataformas, na ordem do percurso (esquerda -> direita, baixo -> cima)
    const c=[];
    P.plats.forEach(([px,py,pw],pi)=>{
        // ★ v4.1 · REPOSICIONAMENTO DAS PERGUNTAS EM PORTUGAL (Lisboa): o chão inferior (plataforma 0, y=720) gerava dezenas de slots e
        // 2 perguntas "caíam" no chão. Agora, na Fase 3, o chão é ignorado: X e Y de TODAS as caixas vêm apenas das plataformas de parkour.
        if(P===P3 && pi===0) return;
        const k=Math.floor((pw-60)/Q_ESPACO)+1; if(k<1) return;
        const x0=px+(pw-(k-1)*Q_ESPACO)/2;                         // slots centralizados na plataforma
        for(let i=0;i<k;i++){ const sx=Math.round(x0+i*Q_ESPACO); if(sx>=Q_X_MIN && !qConflito(P,sx,py,nivel)) c.push([sx,py]); }
    });
    return c.sort((a,b)=>(a[0]+(P.GY-a[1]))-(b[0]+(P.GY-b[1])));
}
function qPosicoes(P,n){ // devolve n posições [x,y] espaçadas por igual ao longo do percurso (calcularEspacamento)
    let c=[];
    for(let nivel=0;nivel<=2;nivel++){ c=qCandidatos(P,nivel); if(c.length>=n) break; }
    const m=c.length; if(n>=m) return c;
    return Array.from({length:n},(_,i)=>c[Math.floor((i+.5)*m/n)]);
}
function qCapFase(ph){ // máximo de caixas que a fase comporta
    if(ph==5) return Q5_MAX;
    return qCandidatos([P1,P2,P3,P4][ph-1],2).length;
}
function montaFaseDinamica(n){ // chamado por initLevel(), depois de qbApplyPhase(): instancia as caixas a partir do array Q
    const P=[P1,P2,P3,P4,P5][n-1];
    if(n<5){ ST=qPosicoes(P,Q.length); if(ST.length<Q.length) Q.splice(ST.length); return; }
    // Fase 5: pares de caixas no chão da caverna, porta a cada 2 perguntas
    const N=Q.length, pares=Math.ceil(N/2), ref=1900+300*(pares-1);
    ST=Q.map((_,i)=>[1700+300*Math.floor(i/2)+(i%2)*90, GY]);
    DR=Array.from({length:Math.floor(N/2)},(_,k)=>1900+300*k);
    TH=[ref+440,P.TH[1]]; AK=[ref+560,P.AK[1]]; WW=ref+700; TEMPLO_X=TH[0]-340;
    plats=P.plats.map((p,i)=>i==0?[p[0],p[1],WW]:p);                // chão acompanha o novo comprimento
    CK=P.CK.filter(c=>c[0]<TEMPLO_X-100);                            // checkpoints que ficariam fora da fase saem
    CN=P.CN.filter(c=>c[0]<TH[0]-60);
}
// =====================================================================================================

function initLevel(usarHistorico=true){
    // v3.3 · LOCALSTORAGE: lê o Banco de Perguntas compartilhado a cada início de fase.
    // Q1..Q5 são atualizados no lugar; as posições (ST) e as portas do Ártico (DR) são recalculadas a partir da fase para casar com o nº de perguntas.
    S.ph=Math.min(5,Math.max(1,Math.floor(Number(S.ph))||1)); entradaTent=entradaTent|0;
    if(!Array.isArray(Q)) Q=[];
    if(!Q.length){ const bk=QB_BANKS[S.ph-1]; if(bk) Q.splice(0,0,...QB_DEFAULT[bk.k].map(clonaQ)); } // v5.0: nunca entra numa fase sem perguntas
    qbApplyPhase(S.ph,usarHistorico); montaFaseDinamica(S.ph); // v4.0: perguntas filtradas pela dificuldade -> caixas geradas na fase (SPAWN DINÂMICO)
    CK=Array.isArray(CK)?CK:[]; CN=Array.isArray(CN)?CN:[]; NP=Array.isArray(NP)?NP:[]; DG=Array.isArray(DG)?DG:[]; DR=Array.isArray(DR)?DR:[]; ST=Array.isArray(ST)?ST:[]; // v5.0: cenário do Ártico nunca fica indefinido
    L = {
        p: {x:60, y:GY-28, vx:0, vy:0, w:26, h:28, face:1, on:1, hp:3, inv:0, ax:0, ph:0, lf:0},
        dogs: DG.map(mkDog),
        yarns: [], atkCool: 0, ammoBase: getMunicao(),
        q: Q.map(_=>0), log: Q.map(_=>0), cg: [], coins: 0, ans: 0, thread: 0, parts: [],
        cam: {x:0, y:clamp(GY-216,0,WH-H)},
        quiz: null, ck: null, cka: [], ckI: -1, npm: [], base: S.sc2, pop: null, dopen: [], done: 0, t: 0, ts: '', tt: 0, unlockedWhiteAlert: 0
    };
    const msg = S.ph==1 ? 'Suba até o Cristo Redentor.' : (S.ph==2 ? 'Suba os andares da Pirâmide!' : (S.ph==3 ? 'Explore Lisboa e descubra a rota do Brasil!' : (S.ph==4 ? 'Suba o Monte Fuji resolvendo matemática!' : 'Entre na caverna secreta e abra as portas com o quiz!')));
    toast(msg); say(msg);
}

function toast(s){ L.ts=s; L.tt=170; }

// ===== v4.0 · auto-verificação do SPAWN DINÂMICO: informa no console a capacidade de caixas de cada fase =====
function checkLevelOverlaps(){
    [[1,P1],[2,P2],[3,P3],[4,P4]].forEach(([n,P])=>console.info('Fase '+n+': '+qCandidatos(P,0).length+' posições livres de conflito · máximo '+qCapFase(n)+' caixas.'));
}

function dust(x,y){ for(let i=0;i<(S.calm?0:8);i++) L.parts.push({x:x+(Math.random()-.5)*14, y, vx:(i%2?1:-1)*(.4+Math.random()*1.4), vy:-Math.random()*.9, l:26, m:26}); }

function respawn(){
    addScore(-0.5); // morte do jogador: -0,5 ponto
    const p=L.p; p.x=L.ck?L.ck[0]-13:60; p.y=L.ck?L.ck[1]-28:GY-28; p.vy=0; // Respawn no último checkpoint
    p.hp=3; p.inv=60;
    // Prevenção de respawn no nível atual: apenas recria cachorros que ainda não estão mortos
    L.dogs.forEach((d,i)=>{ if(!d.dead) Object.assign(d,{x:d.a, hp:3, cool:0, d:1}) }); 
    toast('Voltou ao checkpoint!'); say(L.ck?'Voltou ao checkpoint.':'Voltou ao início da fase.');
}

function hurt(){
    if(devImortalAtivo()) return;
    const p=L.p; p.hp--; p.inv=90; p.vy=-6; p.x=clamp(p.x-p.face*26,0,WW-p.w);
    beep(150,.2,'sawtooth'); vib(100);
    if(p.hp<=0) respawn();
}

function openQ(i){
    L.quiz={i, w:{}, ok:0}; const q=Q[i];
    KN.on=true; KN.key=''; // Mostra a opção A assim que a pergunta abrir; o joystick já muda a seleção.
    say(`Pergunta ${i+1}. ${q.s}. ${q.q}. Opções: ${q.o.join(', ou, ')}`);
}

function pick(o){
    const z=L.quiz; if(!z||z.ok||z.w[o]) return;
    if(o==Q[z.i].a){
        z.ok=1; addScore(Object.keys(z.w).length?5:10); beep(700,.15); vib(60); /* +10 de primeira, +5 após erro */ say('Correto! '+Q[z.i].e);
    }else{
        z.w[o]=1; beep(180,.2,'sawtooth'); vib([80,40,80]); say('Incorreto. Tente de novo.');
    }
}
function closeQ(){
    const z=L.quiz; L.q[z.i]=1; L.log[z.i]=Object.keys(z.w).length; L.ans++; L.quiz=null;
    if(L.ans<Q.length) {
        toast(`Resposta registrada! Faltam ${Q.length-L.ans}.`);
        say(`Resposta registrada! Faltam ${Q.length-L.ans} perguntas.`);
    }
    else {
        L.perfect = 1; // Ajuste do fio dourado: liberado ao concluir as perguntas (sem exigir 100%)
        toast('Perguntas concluídas! O Fio Dourado foi liberado!'); say('Perguntas concluídas! O fio dourado foi liberado!');
        if(S.ph >= S.unlockedPh) S.unlockedPh = Math.min(5, S.ph + 1);
    }
    if(S.ph==5) openDoors(); // Fase 5: portas abrem ao acertar as perguntas
}

function openDoors(){ DR.forEach((dx,k)=>{ if(!L.dopen[k] && L.q[2*k] && L.q[2*k+1]){ L.dopen[k]=1; toast('Uma porta secreta se abriu!'); beep(520,.3,'triangle'); } }); }

function upd(){
    L.t++; const p=L.p; if(L.quiz||L.done) return;
    
    const ax = Entrada.horizontal();
    p.ax=ax; p.vx=ax*FISICA_JOGADOR.passo; if(ax) p.face=ax;
    if(ax && p.on){ p.ph+=3; const fi=Math.floor(p.ph/8)%RUN_N; if(fi!==p.lf && fi%4==0) dust(p.x+13-ax*8, p.y+28); p.lf=fi; } // distância percorrida troca o quadro da corrida; poeira a cada passada
    if(Entrada.pulo() && p.on){
        p.vy=-FISICA_JOGADOR.salto; p.on=0; dust(p.x+13, p.y+28); somPulo();
    }
    
    if(S.ph >= 2){
        if(L.atkCool > 0) L.atkCool--;
        if(Entrada.ataque() && L.atkCool <= 0){
            // ★ MUNIÇÃO: só ataca com 1+ moeda-pata; dispararNovelo() instancia o novelo e subtrai exatamente 1 (trava em 0)
            if(dispararNovelo(L.yarns, {x: p.x+13, y: p.y+10, vx: p.face*6, life: 60})){
                L.atkCool = 35;
                somAtaque();
            } else {
                L.atkCool = 25; beep(110,.12,'sawtooth'); // som de falha: sem munição, nada é gasto
                toast('Sem moedas-patas! Colete patas para atacar.');
            }
        }
    }

    p.vy = Math.min(p.vy+FISICA_JOGADOR.gravidade, FISICA_JOGADOR.quedaMaxima); const caindo = p.vy>0; /* guarda se o gato estava caindo ANTES do chão zerar vy */ p.x = clamp(p.x+p.vx, 0, WW-p.w);
    if(S.ph==5) DR.forEach((dx,k)=>{ if(!L.dopen[k] && p.x+p.w>dx && p.x<dx+14) p.x = p.vx>0 ? dx-p.w : dx+14; }); // Fase 5: portas fechadas bloqueiam
    const pb = p.y+p.h; p.y += p.vy; let land = 0;
    
    for(const [x,y,w] of plats){
        if(p.x+p.w>x && p.x<x+w && p.vy>=0 && pb<=y+1 && p.y+p.h>=y){
            p.y = y-p.h; p.vy = 0; land = 1;
        }
    }
    if(land){ if(!p.on) dust(p.x+13, p.y+28); p.on=1; } else p.on=0;
    if(p.inv>0) p.inv--;
    if(p.y>WH+80){
        if(devImortalAtivo()){
            // Volta ao mesmo checkpoint sem descontar pontos ou recriar inimigos.
            Object.assign(p,{x:L.ck?L.ck[0]-13:60,y:L.ck?L.ck[1]-28:GY-28,vx:0,vy:0,on:1,inv:60});
            toast('Imortalidade · voltou ao checkpoint!');
            return;
        }
        respawn();
    }

    CN.forEach((c,i)=>{
        if(!L.cg[i] && Math.abs(p.x+13-c[0])<18 && Math.abs(p.y+14-c[1])<22){
            L.cg[i]=1; L.coins++; ganharMunicao(1); /* v5.0: cada moeda-pata coletada = +1 de munição */ addScore(0.5); /* +0,5 por moeda de pata */ beep(1100,.06); vib(30);
        }
    });

    for(const d of L.dogs){
        if(d.dead) continue;
        // ★ v4.6 · GATILHO DO LATIDO NO LOOP DO INIMIGO: late sempre que o gato entrar no raio (180 px, mesmo nível) ou o cão estiver em investida, com COOLDOWN (d.bk, 110 quadros ≈ 1,8 s)
        // em vez da flag permanente latidoTocado (que só deixava latir uma vez). Latidos não se sobrepõem e voltam a tocar a cada novo ataque/aproximação.

        const dcx=d.x+DW/2, pcx=p.x+13, perto=Math.abs(dcx-pcx)<150 && Math.abs(d.gy-(p.y+p.h))<70, raioLatido=Math.abs(dcx-pcx)<180 && Math.abs(d.gy-(p.y+p.h))<90;
        if(d.bk>0) d.bk--; if(d.lt>0) d.lt--;
        d.atk = (perto && pcx>d.a+10 && pcx<d.b-10) ? 1 : 0;
        if(d.atk && Math.abs(pcx-dcx)>10) d.d=pcx>dcx?1:-1; /* zona morta de 10 px: não vira de lado a cada quadro quando o gato passa por cima */
        if((d.atk||raioLatido) && !(d.bk>0)){ tocarSFXLatido(); d.bk=110; d.lt=40; } /* ← chamada do gatilho: late de novo quando o cooldown zera */

        const sp=d.atk?1.1:.8; // velocidade da investida (leve aumento); a animação das pernas acompanha (d.ph)
        d.y=d.gy-DH; d.x += d.d*sp; d.ph=(d.ph||0)+sp; d.af=(d.af||0)+sp/(d.atk?CARAM_PASSO_ATK:CARAM_PASSO); /* ★ v4.4: acumulador contínuo de quadros do Caramelo (não dá salto ao entrar/sair da investida) */ /* cachorro: anda => pernas animadas */ /* trava no chão: sem flutuar */ if(d.x<d.a){d.x=d.a; d.d=1;} if(d.x+DW>d.b){d.x=d.b-DW; d.d=-1;}
        if(d.cool>0) d.cool--;
        if(ov(p, {x:d.x, y:d.y, w:DW, h:DH})){
            const fundo = p.y+p.h-d.y; // profundidade vertical: quanto os pés do gato já entraram no cão
            if(caindo && (pb<=d.y+4 || fundo<=DH*.6)){ // colisão de topo: base do gato cruzou o topo do cão enquanto caía
                if(d.cool<=0){
                    d.hp--; d.cool=24; beep(300,.1);
                    if(d.hp<=0){ d.dead=1; addScore(1); dust(d.x+DW/2, d.y+DH); } // +1 inimigo
                }
                p.y=d.y-p.h; // reposiciona o gato sobre o cão: sai da sobreposição e não toma dano no quadro seguinte
                p.vy=-8.5; p.on=0;
            } else if(p.inv<=0){ if(!(d.bk>0)){ tocarSFXLatido(); d.bk=110; d.lt=40; } /* latido também na mordida (mesmo cooldown) */ hurt(); } // colisão lateral (ou por baixo): único caso com dano
        }
    }

    if(S.ph >= 2){
        L.yarns.forEach(y => {
            y.x += y.vx; y.life--;
            L.dogs.forEach(d => {
                if(!d.dead && y.life > 0 && Math.abs(y.x - (d.x+DW/2)) < 28 && Math.abs(y.y - (d.y+DH/2)) < 22) {
                    d.hp -= 2;
                    y.life = 0; beep(300, 0.1); dust(d.x+DW/2, d.y+DH/2);
                    if(d.hp <= 0){ d.dead = 1; addScore(1); } // +1 inimigo
                }
            });
        });
        L.yarns = L.yarns.filter(y => y.life > 0);
    }

    ST.forEach(([sx,sy],i)=>{
        if(!L.quiz && !L.q[i] && Math.abs(p.x+13-sx)<30 && Math.abs(p.y+28-sy)<16) openQ(i); // v4.0: só uma pergunta abre por vez
    });

    const cx=p.x+13, cy=p.y+14;
    // Checkpoint extra: ativa ao passar pela bandeira
    CK.forEach((c,i)=>{ if(i>L.ckI && Math.abs(cx-c[0])<30 && Math.abs(cy-(c[1]-14))<60){ L.ckI=i; L.cka[i]=1; L.ck=[c[0],c[1]]; beep(660,.15); toast('Checkpoint '+(i+1)+'/'+CK.length+' ativado!'); say('Checkpoint ativado.'); } }); // vários checkpoints
    // NPCs (Síria, Poseidon, Luke): a skin é desbloqueada ao passar perto
    NP.forEach(([n,nm2,key,x,y],i)=>{ if(!L.npm[i] && Math.abs(cx-x)<70 && Math.abs(cy-(y-14))<70){
        L.npm[i]=1; const novo=!S[key]; S[key]=1; meow(1.25,.6,.12); beep(1200,.25);
        toast(novo?`${nm2}: Miau! Skin ${nm2} desbloqueada no menu!`:`${nm2}: Miau!`); say(novo?`Você encontrou ${nm2}! Nova aparência liberada no menu.`:`${nm2} diz miau.`); } });

    if(!L.thread && Math.abs(cx-TH[0])<26 && Math.abs(cy-TH[1])<44){
        if(L.perfect){ L.thread=1; S.fios[S.ph-1]=1; beep(880,.3); toast('Pegou o Fio Dourado! Vá para o portal.'); if(S.ph==5) startBoss(); }  // Último fio: inicia a luta final contra o Cachorrão (depois dela vem a cutscene final) // Fio dourado da fase
        else if(L.tt<30) toast(L.ans>=Q.length ? 'Sem fio dourado: houve erros nas perguntas.' : `Responda as ${Q.length} perguntas primeiro (${L.ans}/${Q.length}).`);
    }
    if(Math.abs(cx-PL[0])<40 && Math.abs(cy-PL[1])<40){
        if(L.thread || (L.ans>=Q.length && !L.perfect)){ L.done=1; addScore(20); beep(990,.4); } // +20 fase concluída
        else if(L.tt<30) toast(L.ans>=Q.length ? 'Pegue o Fio Dourado primeiro!' : 'Responda todas as perguntas primeiro!');
    }

    L.parts.forEach(q=>{q.x+=q.vx; q.y+=q.vy; q.vy*=.96; q.l--;});
    L.parts = L.parts.filter(q=>q.l>0);

    L.cam.x += (clamp(cx-W/2, 0, WW-W) - L.cam.x) * .12;
    L.cam.y += (clamp(p.y-H*.6, 0, WH-H) - L.cam.y) * .12;
    if(L.tt>0) L.tt--;
}

function bg3(cam){
    const cx=cam.x, dy=(440-cam.y)*.1, B=H-72+dy;
    const gr=g.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#69b0ea'); gr.addColorStop(.7,'#cfe6f7'); gr.addColorStop(1,'#f6e9d0');
    g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle='#fff6c8'; g.beginPath(); g.arc(80,60,24,0,7); g.fill();
    let o=-cx*.04;
    g.fillStyle='#4f93c9'; g.fillRect(0,B-92,W,40);
    g.fillStyle='#c0392b'; [o+430,o+560].forEach(x=>g.fillRect(x,B-190,5,100));
    g.strokeStyle='#c0392b'; g.lineWidth=2; g.beginPath(); g.moveTo(o+380,B-100);
    g.quadraticCurveTo(o+432,B-190,o+492,B-130); g.quadraticCurveTo(o+562,B-190,o+620,B-100); g.stroke(); g.lineWidth=1;
    g.fillStyle='#8a9aa8'; g.fillRect(o+380,B-100,240,4);
    o=-cx*.1;
    for(let i=0;i<30;i++){
        const x=o+i*34, h=34+(i*37)%30, y=B-20-h;
        g.fillStyle=['#f3e6c8','#ecd2a8','#f2dcd3','#d3e2ea'][i%4]; g.fillRect(x,y,32,h+30);
        g.fillStyle='#c8553d'; g.beginPath(); g.moveTo(x-2,y); g.lineTo(x+16,y-10); g.lineTo(x+34,y); g.fill();
        g.fillStyle='#7a8a99'; g.fillRect(x+7,y+9,5,7); g.fillRect(x+19,y+9,5,7);
    }
    g.fillStyle='#f4f1ea'; g.fillRect(o+290,B-110,50,92); g.beginPath(); g.arc(o+315,B-110,22,Math.PI,0); g.fill(); g.fillRect(o+313,B-146,4,10);
    o=-cx*.2; const u=o+500;
    g.fillStyle='#ece3cd'; g.fillRect(u-340,B-70,680,70);
    g.fillStyle='#6b7c8c';
    for(let x=u-330;x<u+330;x+=26){ if(Math.abs(x-u)<120) continue; g.fillRect(x,B-58,10,16); g.fillRect(x,B-30,10,14); }
    g.fillStyle='#d5c9aa'; g.fillRect(u-340,B-74,680,5);
    g.fillStyle='#f7f0df'; g.fillRect(u-110,B-124,220,124);
    g.fillStyle='#cbbd9a'; g.fillRect(u-116,B-132,232,10);
    g.fillStyle='#463f4e'; g.fillRect(u-96,B-112,192,112);
    g.fillStyle='#d9ccaa'; g.fillRect(u-96,B-120,192,8);
    g.fillStyle='#fffaf0'; for(let i=0;i<7;i++) g.fillRect(u-100+i*32,B-112,14,112);
    g.fillStyle='#e6dcc3'; for(let i=0;i<4;i++) g.fillRect(u-100-i*10,B-16+i*4,200+i*20,4);
    g.fillStyle='#1d3f73'; g.fillRect(u-90,B-152,180,16);
    tx('REITORIA · UNIVERSIDADE DE LISBOA', u,B-140, 8, '#fff', 'center');
    g.fillStyle='#555'; g.fillRect(u-132,B-142,2,68);
    g.fillStyle='#006600'; g.fillRect(u-130,B-142,7,10); g.fillStyle='#ff0000'; g.fillRect(u-123,B-142,12,10);
    [u-175,u+175].forEach(x=>{
        g.fillStyle='#6b4a2f'; g.fillRect(x-3,B-34,6,34);
        g.fillStyle='#9a6ccb'; g.beginPath(); g.arc(x,B-50,24,0,7); g.fill();
        g.fillStyle='#b58be0'; g.beginPath(); g.arc(x-8,B-56,12,0,7); g.fill();
    });
    g.fillStyle='#e8e1d0'; g.fillRect(0,B,W,H+80-B); g.fillStyle='#2b2b30';
    for(let r=0;r<8;r++) for(let x=-10;x<W+10;x+=10) g.fillRect(x+(r%2)*5-((cx*.5)%10), B+4+r*10, 5, 5);
    const tx0=((FXFR()*.7)%900)-200, ty=B-26;
    g.fillStyle='#333'; g.fillRect(0,B-2,W,2);
    g.fillStyle='#f2c418'; g.fillRect(tx0,ty,80,24); g.fillStyle='#fffbe0'; g.fillRect(tx0,ty+14,80,3);
    g.fillStyle='#bfe3f2'; for(let i=0;i<4;i++) g.fillRect(tx0+6+i*18,ty+4,12,9);
    g.fillStyle='#b88a00'; g.fillRect(tx0-2,ty-3,84,4); g.fillStyle='#222'; g.fillRect(tx0+36,ty-12,2,9); g.fillRect(tx0+8,ty+24,10,4); g.fillRect(tx0+62,ty+24,10,4);
    scat(cam.x, 'cloud',.03,110,260,100,0,.85); scat(cam.x, 'tree',.45,B+10,200,100,30); // cenário 128px
}

function bg2(cam){
    const gr=g.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#f08a4b'); gr.addColorStop(1,'#ffe6a8');
    g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle='#fff3c4'; g.beginPath(); g.arc(520,90,34,0,7); g.fill();
    const o=-cam.x*.1; g.fillStyle='#d9a566';
    [[100,120],[300,80],[480,150]].forEach(([x,s])=>{
        g.beginPath(); g.moveTo(o+x-s, H-40); g.lineTo(o+x, H-40-s*.8); g.lineTo(o+x+s, H-40); g.fill();
    });
    g.fillStyle='#e8bd7a'; g.fillRect(0,H-40,W,40);
    scat(cam.x, 'cloud',.02,120,300,100,60,.7); scat(cam.x, 'pyr',.12,H-36,260,128,0); scat(cam.x, 'palm',.35,H-30,330,90,100); // cenário 128px
}

// Monte Fuji desenhado com picos nevados
function drawFuji(cx,by,w,h){
    g.fillStyle='#6b7fa8'; g.beginPath(); g.moveTo(cx-w/2,by); g.lineTo(cx-w*.08,by-h); g.lineTo(cx+w*.08,by-h); g.lineTo(cx+w/2,by); g.fill();
    const e=(w/2-w*.08)*.72; g.fillStyle='#fff'; g.beginPath(); g.moveTo(cx-w/2+e,by-h*.72); g.lineTo(cx-w*.08,by-h); g.lineTo(cx+w*.08,by-h); g.lineTo(cx+w/2-e,by-h*.72);
    g.lineTo(cx+w*.2,by-h*.8); g.lineTo(cx+w*.1,by-h*.7); g.lineTo(cx,by-h*.8); g.lineTo(cx-w*.12,by-h*.68); g.lineTo(cx-w*.2,by-h*.78); g.closePath(); g.fill();
}

// Fundo contínuo do Monte Fuji (Japão) com parallax: Fuji, sol, pagode, torii e cerejeiras
function bg4(cam, alturaMapa){
    const cx=cam.x, dy=(alturaMapa-H-cam.y)*.1, B=H-70+dy, wr=(v,m)=>((v%m)+m)%m;
    const gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'#7fb8ee'); gr.addColorStop(.6,'#fbd7e0'); gr.addColorStop(1,'#fff1d6');
    g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle='#e0302f'; g.beginPath(); g.arc(520,70,26,0,7); g.fill();
    g.fillStyle='rgba(255,255,255,.8)'; [[80,60],[300,40],[430,100]].forEach(([x,y])=>{ g.fillRect(x-cx*.02,y,70,10); g.fillRect(x+12-cx*.02,y-8,40,10); });
    drawFuji(-cx*.03+380,B,560,260);
    g.fillStyle='#8aa6b8'; for(let i=0;i<6;i++){ const x=wr(i*150-cx*.06,900)-120; g.beginPath(); g.moveTo(x,B); g.lineTo(x+70,B-50-(i%3)*14); g.lineTo(x+140,B); g.fill(); }
    const px=wr(300-cx*.15,1400)-100;  // pagode
    for(let i=0;i<4;i++){ const w=60-i*10, y=B-30-i*26; g.fillStyle='#f2e6c9'; g.fillRect(px-w/2+6,y,w-12,22); g.fillStyle='#b0382e'; g.fillRect(px-w/2,y-6,w,8); }
    g.fillStyle='#b0382e'; g.fillRect(px-1,B-146,2,16);
    const tx0=wr(900-cx*.22,1400)-100; // torii
    g.fillStyle='#d22'; g.fillRect(tx0,B-70,8,70); g.fillRect(tx0+52,B-70,8,70); g.fillRect(tx0-10,B-78,80,8); g.fillRect(tx0-4,B-62,68,5);
    for(let i=0;i<10;i++){ const x=wr(i*130-cx*.2,1300)-80; // cerejeiras
        g.fillStyle='#6b4a2f'; g.fillRect(x-3,B-40,6,40); g.fillStyle='#f6b3c8'; g.beginPath(); g.arc(x,B-52,22,0,7); g.fill();
        g.fillStyle='#ffd0df'; g.beginPath(); g.arc(x-8,B-58,11,0,7); g.fill(); }
    g.fillStyle='#cfd8e3'; g.fillRect(0,B,W,H+80-B);
    scat(cam.x, 'cloud',.04,100,240,100,20,.85); scat(cam.x, 'sakura',.4,B+8,190,108,60); // cenário 128px
}

// Fase 5: Ártico (aurora e montanhas), caverna secreta (x 1580-3800) e Templo Sagrado da Sabedoria (x 3800+)
function bg5(cam, chao, templo){
    const cx=cam.x, cy=cam.y;
    const gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'#0d1b3a'); gr.addColorStop(.55,'#2a7c8c'); gr.addColorStop(1,'#cfeaf5');
    g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle='#fff'; for(let i=0;i<30;i++) g.fillRect((i*97)%W,(i*53)%140,2,2);
    for(let i=0;i<3;i++){ g.fillStyle=`rgba(80,255,170,${.10+i*.03})`; for(let x=0;x<W;x+=8) g.fillRect(x,50+i*22+Math.sin(x*.02+FXFR()*.02+i)*14,8,40); } // aurora
    const o=-cx*.08; g.fillStyle='#9fc3da';
    for(let i=0;i<6;i++){ const x=o+i*200-40; g.beginPath(); g.moveTo(x,H); g.lineTo(x+100,150+(i%3)*30); g.lineTo(x+200,H); g.fill(); g.fillStyle='#fff'; g.beginPath(); g.moveTo(x+100,150+(i%3)*30); g.lineTo(x+82,180+(i%3)*30); g.lineTo(x+118,180+(i%3)*30); g.fill(); g.fillStyle='#9fc3da'; }
    scat(cam.x, 'pine',.2,H+4,150,100,10,.9); scat(cam.x, 'crystal',.3,H-4,420,70,0,.9); // cenário 128px
    // Caverna secreta
    const sx=1580-cx, roof=620-cy, CW=templo-1580; // v4.0: a caverna acompanha o nº de caixas
    if(sx<W && sx+CW>0){
        g.fillStyle='#2b3646'; g.fillRect(sx,0,CW,roof); g.fillStyle='#141c2c'; g.fillRect(sx,roof,CW,chao-620+120);
        g.fillStyle='#3b4a5c'; for(let x=Math.max(0,Math.floor((-sx-44)/44))*44; x<CW && sx+x<W+44; x+=44){ g.beginPath(); g.moveTo(sx+x,roof); g.lineTo(sx+x+22,roof+28+(x%3)*10); g.lineTo(sx+x+44,roof); g.fill(); } // v5.0: só estalactites visíveis
        g.fillStyle='#7fe0ff'; for(let i=0;i<12 && 80+i*180<CW-40;i++){ const x=sx+80+i*180, by=chao-cy; g.beginPath(); g.moveTo(x,by); g.lineTo(x+8,by-30-(i%3)*10); g.lineTo(x+16,by); g.fill(); }
    }
    // Templo Sagrado da Sabedoria
    const tx0=templo-cx, ty=560-cy;
    if(tx0<W && tx0+600>0){
        g.fillStyle='#1b1626'; g.fillRect(tx0,ty,600,chao-560+120); // templo sombrio
        const gl=g.createRadialGradient(templo+340-cx,chao-60-cy,10,templo+340-cx,chao-60-cy,200); gl.addColorStop(0,'rgba(140,90,200,.28)'); gl.addColorStop(1,'rgba(140,90,200,0)'); g.fillStyle=gl; g.fillRect(tx0,ty,600,chao-560+120);
        for(let i=0;i<5;i++){ const x=tx0+30+i*120; g.fillStyle='#3a3248'; g.fillRect(x,ty,22,280); g.fillStyle='#6b5420'; g.fillRect(x-6,ty,34,10); g.fillRect(x-6,ty+270,34,10); }
        g.fillStyle='#2a2236'; g.beginPath(); g.moveTo(tx0-20,ty); g.lineTo(tx0+300,ty-90); g.lineTo(tx0+620,ty); g.fill();
        tx('Templo Sagrado da Sabedoria', tx0+300, ty-30, 13, '#b89a5a', 'center');
    }
}

function bg(fase=S.ph, cam=L.cam, alturaMapa=WH, chao=GY, templo=TEMPLO_X){
    if(fase==5) return bg5(cam, chao, templo);
    if(fase==4) return bg4(cam, alturaMapa);
    if(fase==3) return bg3(cam);
    if(fase==2) return bg2(cam);
    const gr=g.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#5cb8ec'); gr.addColorStop(1,'#ffe0a8');
    g.fillStyle=gr; g.fillRect(0,0,W,H);
    const o=-cam.x*.1, y=cam.y*.12;
    g.fillStyle='#7d93a8'; g.beginPath(); g.moveTo(o+300,H); g.lineTo(o+330,175); g.lineTo(o+385,150); g.lineTo(o+430,H); g.fill();
    g.fillStyle='#6a8f6e'; g.beginPath(); g.moveTo(o,H); g.lineTo(o+90,190); g.lineTo(o+200,230); g.lineTo(o+300,H); g.fill();
    g.fillStyle='#3f93c9'; g.fillRect(0,H-60+y,W,80);
    g.fillStyle='#5f8a6a'; g.beginPath(); g.moveTo(o+470,H-60+y); g.lineTo(o+520,150+y); g.lineTo(o+545,175+y); g.lineTo(o+575,138+y); g.lineTo(o+640,H-60+y); g.fill();
    g.fillStyle='#f1d9a0'; g.fillRect(0,H-62+y,W,8);
    for(let i=0;i<22;i++){
        const sx=((i*34-cam.x*.3)%748+748)%748-40, h=40+(i*53)%70;
        g.fillStyle='#4e6f8f'; g.fillRect(sx,H-h-14+y,28,h+30);
        g.fillStyle='#8fb0cf';
        for(let j=0;j<h;j+=14) { g.fillRect(sx+6,H-h-8+y+j,5,5); g.fillRect(sx+17,H-h-8+y+j,5,5); }
    }
    scat(cam.x, 'cloud',.03,130,250,112,30,.9); scat(cam.x, 'palm',.5,H-6+y,220,100,40); // cenário 128px
}

// ===== Cenário 128px: props (nuvem, palmeira, árvores, pinheiro, pirâmide, cristal) e textura de chão =====
function prop(n){
    const k='p'+n; if(cache[k]) return cache[k];
    const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'); x.lineCap='round';
    const E=(a,b,rx,ry,o,r=0)=>{x.fillStyle=o; x.beginPath(); x.ellipse(a,b,rx,ry,r,0,7); x.fill()};
    const Ln=(o,w,pts)=>{x.strokeStyle=o; x.lineWidth=w; x.beginPath(); pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b)); x.stroke()};
    const Tri=(o,a,b,cc)=>{x.fillStyle=o; x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.lineTo(...cc); x.closePath(); x.fill()};
    if(n=='cloud'){ [[40,82,26],[66,68,32],[94,84,24],[70,90,30]].forEach(([a,b,r])=>E(a,b,r,r*.8,'rgba(255,255,255,.92)')); }
    else if(n=='palm'){ Ln('#7a5a2f',9,[[60,126],[66,82],[62,42]]); [[-24,6,-.5],[24,6,.5],[-14,-6,-.9],[14,-6,.9],[0,-12,0]].forEach(([a,b,r])=>E(62+a,42+b,24,7,'#2f8f4a',r)); E(58,50,4,4,'#6b4a2f'); E(67,50,4,4,'#6b4a2f'); }
    else if(n=='tree'){ Ln('#6b4a2f',10,[[64,126],[64,72]]); E(64,56,34,28,'#9a6ccb'); E(46,64,20,15,'#b58be0'); E(84,62,20,15,'#9a6ccb'); }
    else if(n=='sakura'){ Ln('#6b4a2f',10,[[64,126],[64,72]]); E(64,56,36,28,'#f6b3c8'); E(44,64,20,16,'#ffd0df'); E(84,62,20,16,'#f6b3c8'); [[50,48],[78,44],[64,70],[90,66]].forEach(([a,b])=>E(a,b,3,3,'#fff')); }
    else if(n=='pine'){ Ln('#5a4030',8,[[64,126],[64,100]]); Tri('#2c6b57',[64,56],[30,106],[98,106]); Tri('#2c6b57',[64,30],[36,76],[92,76]); Tri('#2c6b57',[64,8],[42,48],[86,48]); Tri('#fff',[64,8],[54,26],[74,26]); Tri('#fff',[64,30],[52,50],[76,50]); }
    else if(n=='pyr'){ Tri('#d9a566',[64,14],[4,122],[124,122]); Tri('#c08a48',[64,14],[124,122],[64,122]); for(let i=1;i<5;i++) Ln('rgba(90,50,10,.25)',2,[[64-i*12,14+i*22],[64+i*12+8,14+i*22]]); }
    else if(n=='crystal'){ Tri('#7fe0ff',[40,126],[52,52],[64,126]); Tri('#a8ecff',[60,126],[78,24],[96,126]); Tri('#5cc4ea',[84,126],[96,70],[108,126]); }
    return cache[k]=c;
}
function scat(cx,n,par,by,gap,sz,off=0,al=1){ // repete o prop com parallax
    const im=prop(n), tot=Math.ceil((W+sz)/gap)+2, T=tot*gap; g.globalAlpha=al;
    for(let i=0;i<tot;i++){ const x=((i*gap-cx*par+off)%T+T)%T-gap; g.drawImage(im,x,by-sz,sz,sz); }
    g.globalAlpha=1;
}
const tcache={};
function tilePat(A){ // textura de chão em tile 128x128 (pedrinhas macias, repetição contínua)
    const k=A[0]; if(tcache[k]) return tcache[k];
    const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d');
    x.fillStyle=A[0]; x.fillRect(0,0,128,128);
    for(let i=0;i<24;i++){ const a=(i*53)%128, b=(i*97)%128, r=5+(i%4)*2;
        for(const dx of [-128,0,128]) for(const dy of [-128,0,128]){
            x.fillStyle=A[1]; x.beginPath(); x.ellipse(a+dx,b+dy,r+3,r,0,0,7); x.fill();
            x.fillStyle='rgba(255,255,255,.13)'; x.beginPath(); x.ellipse(a+dx-1,b+dy-2,r,r*.5,0,0,7); x.fill(); } }
    return tcache[k]=g.createPattern(c,'repeat');
}
function egPlat(x,y,w,hh){
    g.save(); g.beginPath(); g.rect(x,y,w,hh); g.clip();
    g.fillStyle='#d2a456'; g.fillRect(x,y,w,hh);
    const bw=40, bh=20;
    for(let r=0, by=y+18; by<y+hh; r++, by+=bh){
        for(let bx=Math.floor(x/bw)*bw-(r%2)*bw/2; bx<x+w; bx+=bw){
            g.fillStyle=(Math.floor(bx/bw)+r)%2?'#c99a4a':'#d8ad60'; g.fillRect(bx+1,by+1,bw-2,bh-2);
            g.fillStyle='#e6c37c'; g.fillRect(bx+1,by+1,bw-2,2);
            g.strokeStyle='#8f6428'; g.strokeRect(bx+.5,by+.5,bw-1,bh-1);
        }
    }
    const sh=g.createLinearGradient(0,y,0,y+hh); sh.addColorStop(0,'rgba(60,30,0,0)'); sh.addColorStop(1,'rgba(60,30,0,.45)');
    g.fillStyle=sh; g.fillRect(x,y,w,hh);
    g.fillStyle='#efcf85'; g.fillRect(x,y,w,8); g.fillStyle='#fbe6b0'; g.fillRect(x,y,w,2);
    g.fillStyle='#7a5320'; g.fillRect(x,y+8,w,2);
    g.fillStyle='#1f5f7a'; g.fillRect(x,y+10,w,8);
    for(let i=x+(12-x%12)%12; i<x+w; i+=12) g.fillRect(i+2,y+12,4,4);
    g.fillStyle='rgba(255,255,255,.18)'; g.fillRect(x,y,2,hh); g.fillStyle='rgba(0,0,0,.25)'; g.fillRect(x+w-3,y,3,hh);
    g.restore();
    if(y<GY){ g.fillStyle='rgba(0,0,0,.18)'; g.fillRect(x+4,y+hh,w-8,5); }
}

// ===== IMAGE MAPPING · AVIÃO: sprite com resolução cravada em 128x128 px (sem redimensionar) =====
const PLANE_PX=128, PLANE_FEET=112; // PLANE_FEET = linha das rodas dentro do sprite
function drawPlane(cx,by){ // cx = centro horizontal, by = linha do chão (rodas)
    const im=IMG.plane; if(!im) return;
    g.save(); g.imageSmoothingEnabled=false; g.drawImage(im,Math.round(cx-PLANE_PX/2),Math.round(by-PLANE_FEET),PLANE_PX,PLANE_PX); g.restore();
}


function drawLevel(){
    const p=L.p, cx=Math.round(L.cam.x), cy=Math.round(L.cam.y);
    bg(); g.save(); g.translate(-cx,-cy);
    
    const A = S.ph==5 ? ['#6fa0c8','#4d7fa8','#eaf6ff','#ffffff'] : S.ph==4 ? ['#5b6270','#474d59','#e8eef5','#ffffff'] : S.ph==3 ? ['#7a7468','#5a554b','#ece6d6','#ffffff'] : (S.ph==2 ? ['#b5873a','#946927','#d1a559','#f5d289'] : ['#6b4f3a','#57402e','#3c9a45','#57c15f']);
    for(const [x,y,w] of plats){
        const hh = (y>=GY||S.ph==1) ? Math.max(WH-y, 46) : 36;
        if(S.ph==2){ egPlat(x,y,w,hh); continue; }
        // ★ v5.0 · DESEMPENHO (Ártico): só desenha a parte da plataforma que aparece na tela (o chão do Ártico chega a ~6800 px = ~1100 arcos por quadro)
        const vx0=Math.max(x,cx-24), vx1=Math.min(x+w,cx+W+24); if(vx1<=vx0) continue;
        g.fillStyle=tilePat(A); g.fillRect(vx0, y+6, vx1-vx0, hh-6); // textura 128px
        g.fillStyle=A[2]; g.fillRect(vx0, y+2, vx1-vx0, 7); for(let i=6+Math.max(0,Math.floor((vx0-x-6)/12))*12;i<w && x+i<vx1;i+=12){ g.beginPath(); g.arc(x+i,y+4,7,0,7); g.fill(); } // topo arredondado
        g.fillStyle=A[3]; for(let i=4+Math.max(0,Math.floor((vx0-x-4)/12))*12;i<w && x+i<vx1;i+=12){ g.beginPath(); g.arc(x+i,y+2,3,0,7); g.fill(); }
    }

    if(S.ph==5){ g.fillStyle='rgba(12,8,24,.78)'; g.fillRect(TEMPLO_X,GY,WW-TEMPLO_X,WH-GY); } // chão do templo escuro
    if(S.ph == 1){
        // ★ v4.2 · NOVO MONUMENTO: Cristo Redentor em pixel art (imagem anexada) renderizado sobre a plataforma final, centrado em x=3402, base em y≈172
        if(IMG.cristo){ const ch=150, cw=ch*IMG.cristo.width/IMG.cristo.height; g.drawImage(IMG.cristo,Math.round(3402-cw/2),172-ch,cw,ch); }
        else { g.fillStyle='#b8b8c4'; g.fillRect(3380,140,44,30); g.fillStyle='#dfe7e2'; g.fillRect(3395,60,14,80); g.fillRect(3355,66,94,12); g.fillRect(3395,46,14,14); } // reserva caso a imagem não carregue
        g.fillStyle='#fff'; g.fillRect(30,620,3,40); g.fillStyle='#e33'; g.fillRect(33,620,16,10);
        tx('Ipanema · Rio de Janeiro', 70,640, 12, '#fff');
    } else if(S.ph == 2){
        g.fillStyle='#fff'; g.fillRect(30,960,3,40); g.fillStyle='#e33'; g.fillRect(33,960,16,10);
        tx('Pirâmide de Gizé', 70,980, 12, '#fff');
    } else if(S.ph == 3){
        g.fillStyle='#fff'; g.fillRect(30,680,3,40); g.fillStyle='#e33'; g.fillRect(33,680,16,10);
        tx('Lisboa · Alameda da Universidade', 70,700, 12, '#fff');
    } else if(S.ph == 4){
        g.fillStyle='#fff'; g.fillRect(30,800,3,40); g.fillStyle='#d22'; g.fillRect(33,800,16,10);
        tx('Monte Fuji · Japão', 70,820, 12, '#fff');
    } else {
        g.fillStyle='#fff'; g.fillRect(30,800,3,40); g.fillStyle='#3a78c2'; g.fillRect(33,800,16,10);
        tx('Ártico · Caverna Secreta', 70,820, 12, '#fff');
        // Fase 5: portas secretas (fecham a caverna até o quiz ser acertado)
        DR.forEach((dx,k)=>{
            if(L.dopen[k]) return;
            g.fillStyle='#7d8aa0'; g.fillRect(dx,GY-170,14,170); g.fillStyle='#e8b830'; g.fillRect(dx+4,GY-100,6,6); g.fillRect(dx+5,GY-94,4,10);
            tx('?', dx+7,GY-120, 14, '#e8b8f8', 'center');
        });
    }

    // Checkpoint extra: bandeira
    CK.forEach((c,i)=>{ g.fillStyle='#c9b6e8'; g.fillRect(c[0],c[1]-44,3,44); g.fillStyle=L.cka[i]?'#3ddc84':'#888'; g.fillRect(c[0]+3,c[1]-44,18,12); }); // bandeiras

    ST.forEach(([sx,sy],i)=>{
        g.fillStyle=L.q[i]?'#8a2be2':'#4a1380'; g.fillRect(sx-12,sy-30,24,30);
        g.fillStyle='#ffd36b'; g.fillRect(sx-12,sy-30,24,3);
        tx(L.q[i]?'✓':(i+1), sx,sy-9, 16, '#fff', 'center');
    });

    if(!L.thread && L.perfect){ // Fio dourado só é instanciado se acertou tudo
        const b = S.calm?0:Math.sin(L.t/15)*4; g.globalAlpha = L.ans>=Q.length?1:.45;
        drawFio(TH[0],TH[1]+b); g.globalAlpha=1; // Ajuste visual do fio dourado (fio torto)
    }

    NP.forEach(([n,nm2,key,x,y])=>drawNpc(n,[x,y],nm2+(S[key]?' ✓':''))); // NPCs sempre visíveis (não são colecionáveis)
    if(AK) drawNpc('siames',AK,'Anakim'); // Anakim, guardião do Templo

    const f=L.fly||0;
    drawPlane(PL[0]+f*f*.1, PL[1]+20-f*.8); // avião 128px apoiado na plataforma
    if(!f) tx('PORTAL', PL[0],PL[1]-96, 11, '#fff', 'center');

    

    CN.forEach((c,i)=>{
        if(!L.cg[i]){
            const b=S.calm?0:Math.sin(L.t/12+i)*3; g.fillStyle='#ffd36b'; g.fillRect(c[0]-6, c[1]-6+b, 12,12);
            g.fillStyle='#b8860b'; g.fillRect(c[0]-2, c[1]-2+b, 4,4);
        }
    });

    L.dogs.forEach(d=>{
        if(d.dead) return;
        const r=d.d>0, car=(S.ph==1&&IMG.caramelo), spr=dogSpr(S.ph, car?Math.floor(d.af||0)%CARAM_N:Math.floor((d.ph||0)/4)%RUN_N, (!S.calm&&d.cool>10)?1:0, d.atk?1:0); /* quadro: Caramelo = acumulador d.af; demais cães = distância andada */
        // ★ v4.4 · ESPELHAMENTO BI-DIRECIONAL DO CACHORRO CARAMELO (aqui!): save/translate/scale(-1,1)/restore. Direita = sprite original; esquerda = eixo X invertido
        // em torno do centro do cão (d.x+DW/2), então cabeça e patas sempre apontam para onde ele anda e os pés não saem do chão.
        g.save(); g.translate(d.x+DW/2,d.gy+1); /* <- origem no centro do cão, pés no chão */ if(!r) g.scale(-1,1); /* <- ESPELHAMENTO HORIZONTAL (esquerda): inverte o eixo X; direita = sprite original */ g.imageSmoothingEnabled=false; g.drawImage(spr,-35,-60,71,64);  g.restore(); /* <- fim do espelhamento */ // IMAGE MAPPING: sprite do pitbull, pés no chão
        g.fillStyle='#ff4d9a'; for(let i=0;i<d.hp;i++){ g.beginPath(); g.arc(d.x+DW/2-(d.hp-1)*4.5+i*9,d.gy-64,3.2,0,7); g.fill(); } // vidas do cão
        if(d.lt>0) tx('AU! AU!', d.x+DW/2, d.gy-72, 11, '#fff', 'center'); // ★ v4.2: balão do latido (acompanha o SFX)
    });

    if(S.ph >= 2){
        L.yarns.forEach(y => {
            g.fillStyle='#ffe08a'; g.beginPath(); g.arc(y.x, y.y, 5, 0, 7); g.fill();
            g.fillStyle='#ffc83d'; g.beginPath(); g.arc(y.x-1, y.y-1, 2, 0, 7); g.fill();
        });
    }

    if(!L.done && !(p.inv>0 && !S.calm && L.t%8<4)){ if(S.calm&&p.inv>0) g.globalAlpha=.5; /* ACESSIBILIDADE: sem piscar, só translúcido */
        const pose = p.sentado?'sit':(!p.on?'jump':p.ax?'run':'sit') /* v3.5: p.sentado força a pose sentada (diálogo com Anakim) */, f = pose=='run'?catRunFrame(p.ph):Math.floor(L.t/30)%2; // corrida: quadro do spritesheet pela distância andada (frameX/staggerFrames)
        const dx=Math.round(p.x+13-32), dy=Math.round(p.y+28-56);
        if(p.face<0){ // espelha só a imagem (save/translate/scale(-1,1)/restore): hitbox e proporção intactos
            g.save(); g.translate(dx+64,dy); g.scale(-1,1); spr(cat(S.catSkin,pose,f),0,0,64,64); g.restore();
        }else spr(cat(S.catSkin,pose,f),dx,dy,64,64);
        g.globalAlpha=1;
    }
    
    L.parts.forEach(q=>{
        g.globalAlpha=q.l/q.m; g.fillStyle='#eadfc4'; const s=2+Math.floor((1-q.l/q.m)*5);
        g.fillRect(Math.round(q.x), Math.round(q.y)-s, s, s);
    }); g.globalAlpha=1; g.restore();

    faixaArcade(5,5,95,24);
    faixaArcade(W-157,5,152,24);
    const statusFase=`Perguntas ${L.ans}/${Q.length} · Fios ${S.fios.filter(Boolean).length}/5 · Patas ${L.coins}/${CN.length} · Munição ${exibirMunicao()}`;
    g.font='bold '+(S.big?16:12)+'px monospace';
    faixaArcade(5,30,Math.ceil(g.measureText(statusFase).width)+16,22);
    faixaArcade(W/2-17,5,34,24);
    drawImg('five',W/2,16,22); // IMAGE MAPPING: "5" com patinhas no HUD
    tx('♥'.repeat(p.hp)+'♡'.repeat(3-p.hp), 10,24, 20, '#ff6fae');
    tx('Pontos: '+fmtScore(), W-10,24, 16, '#e8b8f8', 'right'); // pontuação total
    if(L.pop&&L.pop.t>0){ tx(L.pop.s, W-10,44, 15, L.pop.s[0]=='-'?'#ff8fc0':'#e0b0ff', 'right'); L.pop.t--; } // +/- pontos
    tx(statusFase,12,45,12);
    
    if(L.tt>0){ faixaArcade(W/2-250,H-40,500,28); tx(L.ts, W/2,H-21, 13, '#fff', 'center'); }

    if(L.quiz&&S.m!='pause') drawQuiz();

    if(L.done && L.fly>=80){
        g.fillStyle='#0c051cde'; g.fillRect(0,0,W,H);
        faixaArcade(12,14,616,340);
        tx('Fase '+S.ph+' concluída!', W/2,50, 28, '#e8b8f8', 'center');
        if(L.rev){
            Q.forEach((q,i)=>{
                tx(q.s+': '+q.o[q.a], 24,65+i*45, 12, '#e0b0ff');
                wrap(q.e,590,11).forEach((l,j)=>tx(l, 24,78+i*45+j*12, 11, '#d898f8'));
            });
            btn(W/2-90, 325, 180, 28, 'Voltar ao resumo', ()=>L.rev=0, null, 'Botão: Voltar');
        } else {
            if(S.ph==4) tx('Japão concluído! Falta o Ártico!', W/2,76, 14, '#e0b0ff', 'center');
            if(S.ph==4 && S.fios.every(Boolean)){ // Todos os fios completos: formam o novelo dourado gigante
                tx('Os fios se uniram: Novelo Dourado Gigante!', W/2,95, 15, '#e8b8f8', 'center');
                drawGiantBall(Math.max(0,(L.fly||0)-80));
            } else {
                tx(L.thread?'Fio Dourado desta fase conquistado!':'Fio Dourado não liberado (houve erros)', W/2,95, 15, L.thread?'#e8b8f8':'#fff', 'center');
                if(L.thread) drawFio(W/2,128,1.8); // fio torto (não bola)
                tx('Fios reunidos: '+S.fios.filter(Boolean).length+'/5', W/2,148, 12, '#d898f8', 'center');
            }
            tx('Moedas-pata: '+L.coins+'/'+CN.length+'  ·  Pontos: '+fmtScore(), W/2,165, 14, '#e8b8f8', 'center'); // pontos
            Q.forEach((q,i)=>tx(q.s+': '+(L.log[i]?'acertou após '+L.log[i]+' erro(s)':'acertou de primeira!'), W/2,184+i*17, 13, '#fff', 'center'));
            
            btn(20,290, 190,38, 'Rever respostas', ()=>L.rev=1, null, 'Botão: Rever');
            if(S.ph < 5) btn(225,290, 190,38, 'Próxima fase ✈', ()=>{
                const nextN = Math.min(5, S.ph + 1);
                limparFaseAnterior(nextN); // v5.0: libera inimigos/novelos/caches da fase que acabou
                setPh(nextN);
                S.m='cut'+nextN; cut.t=0; // transição padronizada 
            }, null, 'Botão: Próxima fase');
            btn(430,290, 190,38, 'Voltar ao início', voltarMenuLimpo, null, 'Botão: Voltar ao menu'); // v3.5: reset limpo
        }
    }
    if(S.m==='pause'){ UI.length=0; drawPauseMenu(); }
    if(L.t<40){ g.fillStyle=`rgba(0,0,0,${1-L.t/40})`; g.fillRect(0,0,W,H); }
}


