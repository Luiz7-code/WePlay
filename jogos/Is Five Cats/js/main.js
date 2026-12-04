/* Entrada do jogo, relógio de simulação, inatividade e desenho de cada tela. */
const PASSO_MS = 1000 / 60;
let ultimoQuadro = null;
let acumulado = 0;
let erroAnterior = '';

function desenharJogo(){
    if(S.m=='rankview') drawRank(()=>{ S.m=S.rkBack; },'Voltar');
    else if(S.m=='credits') drawCredits();
    else if(S.m=='tutpause'&&TU) drawTutorialPause();
    else if(S.m=='title') drawTitle();
    else if(S.m=='set') drawSet();
    else if(S.m=='cut') drawCut();
    else if(S.m=='cut2') drawCut2();
    else if(S.m=='cut1') drawCut1();
    else if(S.m=='cut3') drawCut3();
    else if(S.m=='cut4') drawCut4();
    else if(S.m=='cut5') drawCut5();
    else if(S.m=='final') drawFinal();
    else if(S.m=='tut'&&TU) drawTut();
    else if(S.m=='boss'||S.m=='bpause') drawBoss();
    else if(S.m=='play'||S.m=='pause') drawLevel();
    else { g.fillStyle='#000'; g.fillRect(0,0,W,H); }
    if(/^cut[1-5]$/.test(S.m)){
        const a=Math.max(1-cut.t/25,(cut.t-235)/25,0);
        if(a>0){ g.fillStyle=`rgba(0,0,0,${a})`; g.fillRect(0,0,W,H); }
    }
    if(FADE>0){ g.fillStyle=`rgba(0,0,0,${FADE/40})`; g.fillRect(0,0,W,H); FADE--; }
    kbValida();
}

function simular(){
    fr++;
    if(S.m=='cut'){ cut.t++; if(cut.i==1&&cut.t==TORN) say(C[1].t); }
    if(/^cut[1-5]$/.test(S.m)&&++cut.t>260) entrarFaseSegura(+S.m[3]);
    if(S.m=='final') finStep();
    if(S.m=='boss') bossStep();
    if(S.m=='tut'&&TU) tutStep();
    if(S.m=='play'){ upd(); if(L.done) L.fly=(L.fly||0)+1; }
    if(S.m=='black'&&++bt>70) startTutorial();
    Entrada.fimDoPasso();
}

function loop(agora){
    requestAnimationFrame(loop);
    const dt = ultimoQuadro === null ? 0 : Math.min(agora-ultimoQuadro, 100);
    ultimoQuadro = agora;
    try{
        devFlush();
        const bloqueado = document.hidden || qbOpen || devOpen || retratoAtivo() || (typeof Calibracao!=='undefined'&&Calibracao.aberta);
        const estavaNaDemo = Cutscene.ativa();
        const acoes = Entrada.consultarGamepads(bloqueado);
        if(acoes.length&&S.snd&&AC?.state!=='running') checarEAtivarAudio()?.catch(()=>{});
        if(!devOpen&&!qbOpen)dispararAcoes(acoes,false,true);
        if(bloqueado) Entrada.registrar();
        const telaOciosa = ['title','tut','tutpause','play','pause','bpause','rankview','set'].includes(S.m) ||
            S.m==='boss'&&B?.ph==='fight';
        if(!telaOciosa) Entrada.registrar();
        const emDemo = !bloqueado && telaOciosa && Cutscene.atualizar(agora);

        if(qbOpen||document.hidden){ acumulado=0; return; }
        if(emDemo||estavaNaDemo||bloqueado) acumulado=0;
        else acumulado+=dt;
        while(acumulado>=PASSO_MS){
            acumulado-=PASSO_MS;
            simular();
        }

        UI=[];
        g.imageSmoothingEnabled=false;
        if(emDemo) Cutscene.desenhar(agora);
        else desenharJogo();
        atualizaBotaoPausa();
        bgmUpdate();
    } catch(erro){
        if(erroAnterior!==String(erro)){
            console.error('[Is Five Cats] Erro no loop:', erro);
            erroAnterior=String(erro);
        }
        g.setTransform(1,0,0,1,0,0);
        g.globalAlpha=1;
        Entrada.fimDoPasso();
    }
}

async function iniciar(){
    if(inicioJogo.falhou) return;
    try{
        qbSeed();
        QB_BANKS.slice(0,5).forEach((_, i) => qbApplyPhase(i+1,false));
        qbApplyBoss();
        await loadAssets();
        if(inicioJogo.falhou) return;
        checkLevelOverlaps();
        Entrada.aoInteragir(Cutscene.sair);
        for(const tipo of ['pointermove','pointerdown','touchstart','wheel','click']){
            addEventListener(tipo, Entrada.registrar, {capture:true, passive:true});
        }
        const interromper = () => { devClearInput(); Entrada.registrar(); };
        addEventListener('blur', interromper);
        document.addEventListener('visibilitychange', interromper);
        Entrada.registrar();
        desenharJogo();
        inicioJogo.pronto();
        requestAnimationFrame(loop);
    } catch(erro){
        console.error(erro);
        inicioJogo.erro('Erro ao iniciar o jogo: ' + erro.message);
    }
}

iniciar();
