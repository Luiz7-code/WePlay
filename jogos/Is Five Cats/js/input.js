/* Mapeamento da botoeira e compatibilidade de entradas. Configure os índices
 * de acordo com a placa USB quando os números diferirem dos do Gamepad padrão.
 */
const CONTROLES = {
    teclado: {
        esquerda:['ArrowLeft','KeyA'], direita:['ArrowRight','KeyD'],
        cima:['ArrowUp','KeyW'], baixo:['ArrowDown','KeyS'],
        pular:['Space'], atacar:['KeyX','ShiftLeft','ShiftRight'],
        confirmar:['Enter','NumpadEnter'], voltar:['Escape'], pausar:['KeyP'],
        radar:['KeyC'], telaCheia:['KeyF'], desenvolvedor:['F2'], foco:['Tab'],
        resposta1:['Digit1'], resposta2:['Digit2'], resposta3:['Digit3'], resposta4:['Digit4']
    },
    gamepad: {
        eixoHorizontal:0, eixoVertical:1, zonaMorta:.35,
        botoes:{
            esquerda:[14], direita:[15], cima:[12], baixo:[13],
            // X (cruz): pula na partida; confirma quando há um menu, quiz ou diálogo.
            pular:[0],
            atacar:[2],  // □ (quadrado)
            radar:[3],   // △ (triângulo)
            pausar:[9],  // ★ (estrela): ligada ao índice padrão de Options/Start.
            // Se a placa reportar a estrela em outro índice, ajuste pausar acima.
            voltar:[], confirmar:[]
        }
    }
};

const Entrada = (() => {
    const teclas = new Set();
    const toque = new Set();
    const portas = new Map();
    const bloqueados = new Set();
    const direcoes = ['esquerda','direita','cima','baixo'];
    const ordemAcoes = [...direcoes, 'pular','atacar','radar','pausar','confirmar','voltar'];
    // Essas teclas são reservadas ao movimento/direcional mesmo se listadas em pular.
    const teclasDirecionais = new Set([
        'ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyW',
        ...direcoes.flatMap(acao => CONTROLES.teclado[acao])
    ]);
    const botoesDirecionais = new Set(direcoes.flatMap(acao => CONTROLES.gamepad.botoes[acao]));
    const porTecla = new Map(Object.entries(CONTROLES.teclado).flatMap(([acao, codigos]) =>
        codigos.filter(codigo => acao !== 'pular' || !teclasDirecionais.has(codigo)).map(codigo => [codigo, acao])
    ));
    const acoesDaTecla = codigo => (typeof Fliperama==='undefined'?undefined:Fliperama.lerTecla(codigo)) ??
        (porTecla.has(codigo)?[porTecla.get(codigo)]:[]);
    let perfilPadAnterior = '';
    let aguardandoRepouso = new Set();
    let apertouPulo = false;
    let puloSegurado = false;
    let puloBloqueadoAteSoltar = false;
    let ataqueBloqueadoAteSoltar = false;
    let ultimaAtividade = performance.now();
    let aoInteragir = () => false;

    function registrar(){
        ultimaAtividade = performance.now();
        return aoInteragir();
    }

    function pressionado(acao){
        if (toque.has(acao)) return true;
        for (const codigo of teclas) if (acoesDaTecla(codigo).includes(acao)) return true;
        for (const [indice, porta] of portas){
            if (!bloqueados.has(indice) && porta.acoes.has(acao)) return true;
        }
        return false;
    }

    function atualizarPulo(){
        if(!pressionado('atacar'))ataqueBloqueadoAteSoltar=false;
        const segurado = pressionado('pular');
        if (!segurado) puloBloqueadoAteSoltar = false;
        if (segurado && !puloSegurado && !puloBloqueadoAteSoltar) apertouPulo = true;
        puloSegurado = segurado;
    }

    function tecla(codigo, ativa, repetida = false){
        if (!ativa) teclas.delete(codigo);
        else if (!repetida && acoesDaTecla(codigo).length) teclas.add(codigo);
        atualizarPulo();
    }

    function definirToque(acoes){
        toque.clear();
        for (const acao of acoes) toque.add(acao);
        atualizarPulo();
    }

    function limpar(){
        teclas.clear();
        toque.clear();
        for (const [indice, porta] of portas) if (porta.acoes.size) bloqueados.add(indice);
        puloSegurado = apertouPulo = puloBloqueadoAteSoltar = ataqueBloqueadoAteSoltar = false;
    }

    function lerControle(pad){
        const {botoes, eixoHorizontal, eixoVertical, zonaMorta} = CONTROLES.gamepad;
        const pressionados = Array.from(pad.buttons, botao => !!botao && (botao.pressed || botao.value > .5));
        const eixos = Array.from(pad.axes, eixo => Number.isFinite(eixo) && Math.abs(eixo) <= 1 ? eixo : 0);
        const acoes = new Set();
        for (const [acao, indices] of Object.entries(botoes)){
            if (indices.some(indice => pressionados[indice] && !window.WePlayVoltar?.bloquearBotao(pad,indice) &&
                (acao !== 'pular' || (!botoesDirecionais.has(indice) && !(pad.mapping === 'standard' && indice >= 12 && indice <= 15))))){
                acoes.add(acao);
            }
        }
        const horizontal = eixos[eixoHorizontal] || 0;
        const vertical = eixos[eixoVertical] || 0;
        if (horizontal < -zonaMorta) acoes.add('esquerda');
        if (horizontal > zonaMorta) acoes.add('direita');
        if (vertical < -zonaMorta) acoes.add('cima');
        if (vertical > zonaMorta) acoes.add('baixo');
        return {pressionados, eixos, acoes};
    }

    function consultarGamepads(ignorarAcoes){
        const novasAcoes = new Set();
        let pads;
        try { pads = navigator.getGamepads?.() || []; }
        catch { pads = []; }
        const pareados = typeof Fliperama==='undefined'?[]:Fliperama.parear(Array.from(pads));
        const perfilPad = pareados.map(p=>p.index+'|'+p.id).join(';');
        let atividade = false;
        const presentes = new Set();

        for (const pad of pads){
            if (!pad?.connected) continue;
            const indice = pad.index;
            presentes.add(indice);
            const anterior = portas.get(indice);
            const atual = lerControle(pad);
            if(pareados.length){
                atual.acoes=pareados.length===1&&pareados[0].index===indice?
                    Fliperama.ler(pad,perfilPad===perfilPadAnterior?anterior:null):new Set();
                if(perfilPad!==perfilPadAnterior) aguardandoRepouso.add(indice);
            }else if(perfilPadAnterior) aguardandoRepouso.add(indice);
            if(aguardandoRepouso.has(indice)){
                if(!atual.acoes.size) aguardandoRepouso.delete(indice);
                else atual.acoes.clear();
            }
            portas.set(indice, atual);
            const {zonaMorta} = CONTROLES.gamepad;
            // Botões sem mapeamento e outros eixos também podem encerrar a demonstração.
            atividade ||= atual.pressionados.some(Boolean) ||
                atual.acoes.size > 0 ||
                !!anterior && atual.eixos.some((eixo, i) =>
                    Math.abs(eixo) >= zonaMorta && Math.abs(eixo - anterior.eixos[i]) >= zonaMorta);
            if (!atual.acoes.size) bloqueados.delete(indice);
            else if (ignorarAcoes) bloqueados.add(indice);
            if (bloqueados.has(indice)) continue;
            for (const acao of atual.acoes) if (!anterior?.acoes.has(acao)) novasAcoes.add(acao);
        }
        for (const indice of portas.keys()){
            if (!presentes.has(indice)){
                portas.delete(indice);
                bloqueados.delete(indice);
                aguardandoRepouso.delete(indice);
            }
        }
        perfilPadAnterior=perfilPad;
        const acordou = (atividade || teclas.size > 0 || toque.size > 0) && registrar();
        // A ação que acordou a demo não entra na partida, nem no frame seguinte
        // se o jogador continuar segurando o botão ou o joystick.
        if (acordou) limpar();
        atualizarPulo();
        // Se o joystick e X chegam juntos, mova o foco antes de confirmar.
        return acordou || ignorarAcoes ? [] : ordemAcoes.filter(acao => novasAcoes.has(acao));
    }

    function consumirPulo(){
        // O contato com o chão é verificado pela física; segurar não cria pulo no ar.
        const acionado = !puloBloqueadoAteSoltar && (apertouPulo || puloSegurado);
        apertouPulo = false;
        return acionado;
    }

    return {
        acao: codigo => acoesDaTecla(codigo)[0],
        acoes: acoesDaTecla,
        horizontal: () => Number(pressionado('direita')) - Number(pressionado('esquerda')),
        ataque: () => !ataqueBloqueadoAteSoltar&&pressionado('atacar'),
        descartarAtaque: () => {if(pressionado('atacar'))ataqueBloqueadoAteSoltar=true;},
        pulo: consumirPulo,
        descartarPulo: () => {
            apertouPulo = false;
            if (puloSegurado) puloBloqueadoAteSoltar = true; // X usado para confirmar é só confirmação.
        },
        fimDoPasso: () => { apertouPulo = false; },
        ocioso: agora => agora - ultimaAtividade >= OCIOSIDADE_MS,
        aoInteragir: callback => { aoInteragir = callback; },
        teclaSegurada: codigo=>teclas.has(codigo),
        registrar, tecla, definirToque, limpar, consultarGamepads
    };
})();
