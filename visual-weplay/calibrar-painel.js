/* Assistente de calibração do painel: repouso, acionamento e soltura. */
const WePlayCalibracao=(()=>{
    'use strict';
    const A=window.WePlaySinais, F=WePlayPainel, $=id=>document.getElementById('cal-'+id);
    const dlg=$('dialogo'), modo=$('modo'), devices=$('dispositivo'), linhas=$('linhas');
    const cells={}, seletores={};
    let aberta=false, rascunho, fila=[], captura=null, repouso=null, teclando=null;
    let assinaturaPads='', assinaturaSinais='', mensagem='', ultimo=null, perfilModificado=false;
    const aviso=t=>{mensagem=t;$('status').textContent=t;};
    const padAtual=()=>F.pads().find(p=>String(p.index)===devices.value);
    const teclado=()=>modo.value==='teclado';
    const botoesSoltos=p=>!p.buttons.some(b=>b.pressed||b.value>.5);
    function cancelar(){fila=[];captura=repouso=teclando=null;ultimo=null;}
    function formatar(b){
        if(!b)return 'Não configurado';
        if(b.type==='button')return 'B'+b.index;
        if(b.type==='axis')return 'Eixo '+b.index+(b.sign>0?' +':' −');
        return 'POV '+b.index+' ('+b.values.map(v=>v.toFixed(2)).join(' / ')+')';
    }
    function atualizar(){
        for(const k of F.ordem){
            cells[k].textContent=teclado()?(rascunho.teclas[k]||'Não configurado'):formatar(rascunho.controle?.bindings[k]);
            const {caixas,resumo}=seletores[k];
            const acoes=rascunho.acoes[k];
            for(const [nome,caixa] of Object.entries(caixas))caixa.checked=acoes.includes(nome);
            resumo.textContent=acoes.length?acoes.length+' '+(acoes.length===1?'ação':'ações'):'Sem ação';
            resumo.title=acoes.map(a=>F.acoes[a]).join(' · ')||'Sem ação';
        }
        $('usb').hidden=teclado();
        $('ativos').textContent='Ativos: nenhum';
        $('origem').textContent=rascunho.controle?.device.id||'Sem controle USB calibrado';
        $('salvar').textContent=perfilModificado?'Aplicar e salvar':'Salvar e voltar';
    }
    function editar(k){
        cancelar();fila=k?[k]:F.ordem.slice();proxima();
    }
    function proxima(){
        captura=teclando=null;
        if(!fila.length){aviso('Calibração pronta. Confira as entradas ao vivo e salve.');return;}
        const k=fila[0];
        if(teclado()){
            teclando={k,code:null};
            aviso(k+' · '+F.nomes[k]+': pressione e solte somente este comando.');
            return;
        }
        const pad=padAtual(), p=rascunho.controle;
        if(!pad||!p||!A.matches(pad,p)){
            cancelar();aviso('Primeiro registre o repouso do controle USB selecionado.');return;
        }
        captura={pad:A.identity(pad),c:new A.Capture(p.neutral,k,$('eixo').value,$('sinal').value)};
        aviso(k+' · '+F.nomes[k]+': solte os controles.');
    }
    function gravarVinculo(k,v){
        try{
            const novo=A.clone(rascunho);
            if(teclado())novo.teclas[k]=v;
            else novo.controle.bindings[k]=v;
            rascunho=F.validar(novo);perfilModificado=true;
            fila.shift();atualizar();proxima();
        }catch(e){
            aviso(e.message+' Tente outro sinal para '+k+'.');
            if(captura)captura.c.reset();
            if(teclando)teclando.code=null;
        }
    }
    function atualizarDispositivos(){
        const pads=F.pads(), id=pads.map(A.identity).join(';');
        if(id===assinaturaPads)return;
        assinaturaPads=id;
        const salvo=devices.value;
        devices.replaceChildren();
        if(!pads.length)devices.append(new Option('Nenhum controle detectado',''));
        for(const p of pads)devices.append(new Option(p.id+' · porta '+(p.index+1),String(p.index)));
        if(pads.some(p=>String(p.index)===salvo))devices.value=salvo;
        else{
            const preferido=pads.find(p=>rascunho.controle&&A.matches(p,rascunho.controle));
            if(preferido)devices.value=String(preferido.index);
        }
    }
    function atualizarSinais(pad){
        const id=A.identity(pad);
        if(id===assinaturaSinais)return;
        assinaturaSinais=id;
        $('sinal').replaceChildren(new Option('Automático',''));
        if(!pad)return;
        pad.buttons.forEach((_,i)=>$('sinal').append(new Option('Botão B'+i,'button:'+i)));
        pad.axes.forEach((_,i)=>$('sinal').append(new Option('Eixo A'+i,'axis:'+i)));
    }
    function tick(agora){
        requestAnimationFrame(tick);
        if(!aberta||document.hidden)return;
        atualizarDispositivos();
        const pad=padAtual(), id=A.identity(pad);
        atualizarSinais(pad);
        if(teclado())return;
        if((repouso||captura)&&((repouso||captura).pad!==id||(ultimo!==null&&agora-ultimo>350))){
            cancelar();aviso('Leitura interrompida. Reconecte o controle e inicie de novo.');
        }
        ultimo=agora;
        if(repouso&&pad){
            const soltos=botoesSoltos(pad), eixos=Array.from(pad.axes);
            if(!soltos||!repouso.eixos||!eixos.every((v,i)=>Number.isFinite(v)&&Math.abs(v-repouso.eixos[i])<.045)){
                repouso.desde=agora;repouso.eixos=eixos;
            }else if(agora-repouso.desde>=500){
                const dispo={id:pad.id,buttons:pad.buttons.length,axes:eixos.length};
                let bindings=rascunho.controle&&A.matches(pad,rascunho.controle)?A.clone(rascunho.controle.bindings):A.emptyBindings();
                for(const k of F.ordem){
                    const b=bindings[k];
                    if(!b||b.type==='button')continue;
                    if(Math.abs(eixos[b.index]-b.neutral)>.12)bindings[k]=null;
                    else b.neutral=eixos[b.index];
                }
                try{
                    rascunho=F.validar({...rascunho,controle:{version:1,device:dispo,neutral:eixos,bindings,holdMs:null}});
                    perfilModificado=true;atualizar();
                    aviso('Repouso registrado. Inicie a sequência ou escolha um comando.');
                }catch(e){aviso(e.message);}
                repouso=null;
            }
        }
        if(captura&&pad){
            const cap=captura.c, b=cap.sample(pad,agora), k=cap.command;
            if(b)gravarVinculo(k,b);
            else{
                const instr={rest:'Solte os controles.',press:'Acione somente este comando e segure brevemente.',release:'Solte e centralize o joystick.'};
                const extras=cap.phase==='press'&&!cap.source&&A.candidates(pad,cap.neutral,cap.mode,k).length>1?
                    ' Mais de um sinal detectado; escolha o botão ou eixo no campo Sinal.':'';
                const texto=k+' · '+F.nomes[k]+': '+instr[cap.phase]+extras;
                if(texto!==mensagem)aviso(texto);
            }
        }
        const live=pad&&rascunho.controle&&A.matches(pad,rascunho.controle)?
            F.ordem.filter(k=>A.active(rascunho.controle.bindings[k],pad)).join(' + '):'';
        const texto='Ativos: '+(live||'nenhum')+(pad?'':' · pressione uma botoeira para o navegador detectar');
        if($('ativos').textContent!==texto)$('ativos').textContent=texto;
    }
    function abrir(){
        if(aberta||!WePlayDev.autorizado())return;
        rascunho=F.perfil();cancelar();assinaturaPads=assinaturaSinais='-';
        perfilModificado=false;modo.value=rascunho.controle||!Object.keys(rascunho.teclas).length?'usb':'teclado';
        atualizar();atualizarDispositivos();
        aberta=true;
        dlg.showModal();
        aviso('Escolha o tipo de entrada. Para USB, comece registrando o repouso.');
    }
    function fechar(){
        if(!aberta)return;
        cancelar();aberta=false;
        if(dlg.open)dlg.close();
        if(WePlayDev.autorizado())document.getElementById('dev-calibracao').focus();
    }
    for(const k of F.ordem){
        const row=document.createElement('tr'), nome=document.createElement('th'), valor=document.createElement('td'), tools=document.createElement('td');
        const acaoCel=document.createElement('td'), lista=document.createElement('details'), resumo=document.createElement('summary');
        lista.className='cal-lista-acoes';resumo.setAttribute('aria-label','Editar ações de '+k);
        lista.append(resumo);
        const caixas={};
        for(const [acao,titulo] of Object.entries(F.acoes)){
            if(acao==='nenhuma')continue;
            const label=document.createElement('label'), input=document.createElement('input'), texto=document.createElement('span');
            input.type='checkbox';texto.textContent=titulo;label.append(input,texto);lista.append(label);caixas[acao]=input;
            input.onchange=()=>{
                cancelar();
                const ativas=new Set(rascunho.acoes[k]);
                let outro=null;
                if(!input.checked)ativas.delete(acao);
                else{
                    if(F.navegacao.includes(acao))F.navegacao.forEach(a=>ativas.delete(a));
                    if(F.partes.includes(acao)){
                        F.partes.forEach(a=>ativas.delete(a));
                        outro=F.ordem.find(j=>j!==k&&rascunho.acoes[j].includes(acao));
                        if(outro)rascunho.acoes[outro]=rascunho.acoes[outro].filter(a=>a!==acao);
                    }
                    ativas.add(acao);
                }
                rascunho.acoes[k]=Array.from(ativas);perfilModificado=true;atualizar();
                const instru=outro?F.acoes[acao]+' passou de '+outro+' para '+k+'.':
                    k+': '+(ativas.size?Array.from(ativas).map(a=>F.acoes[a]).join(' + '):'sem ação')+'.';
                aviso(instru+' Salve para aplicar.');
            };
        }
        seletores[k]={caixas,resumo};
        acaoCel.append(lista);
        const editarBotao=document.createElement('button'), limparBotao=document.createElement('button');
        nome.scope='row';nome.textContent=k+' · '+F.nomes[k];cells[k]=valor;
        editarBotao.type=limparBotao.type='button';editarBotao.textContent='Ajustar';limparBotao.textContent='Limpar';
        editarBotao.setAttribute('aria-label','Ajustar '+k);limparBotao.setAttribute('aria-label','Limpar '+k);
        editarBotao.onclick=()=>editar(k);
        limparBotao.onclick=()=>{
            cancelar();
            if(teclado())delete rascunho.teclas[k];else if(rascunho.controle)rascunho.controle.bindings[k]=null;
            perfilModificado=true;atualizar();aviso('Vínculo '+k+' removido no rascunho.');
        };
        tools.append(editarBotao,limparBotao);row.append(nome,valor,acaoCel,tools);linhas.append(row);
    }
    modo.onchange=()=>{cancelar();atualizar();aviso(teclado()?'Use este modo se a placa envia teclas ao computador.':'Selecione o controle USB e registre o repouso.');};
    devices.onchange=()=>{cancelar();atualizarSinais(padAtual());aviso('Dispositivo selecionado. Registre o repouso antes de calibrar.');};
    $('eixo').onchange=$('sinal').onchange=()=>{if(captura)proxima();};
    $('repouso').onclick=()=>{
        const pad=padAtual();cancelar();
        if(!pad){aviso('Conecte o controle e pressione uma botoeira primeiro.');return;}
        repouso={pad:A.identity(pad),desde:performance.now(),eixos:null};
        aviso('Solte as botoeiras e mantenha o joystick parado no centro.');
    };
    $('sequencia').onclick=()=>editar();
    $('pular').onclick=()=>{if(fila.length){fila.shift();proxima();}};
    $('cancelar').onclick=()=>{cancelar();aviso('Captura cancelada. Os vínculos já feitos continuam no rascunho.');};
    $('fechar').onclick=fechar;
    $('padrao').onclick=()=>{
        cancelar();rascunho=F.vazia();perfilModificado=true;atualizar();
        aviso('Padrão selecionado. Use Aplicar e salvar para confirmar.');
    };
    $('salvar').onclick=()=>{
        try{
            cancelar();
            if(rascunho.controle&&!F.ordem.some(k=>rascunho.controle.bindings[k]))rascunho.controle=null;
            const persistido=F.aplicar(rascunho);
            if(persistido){
                fechar();
                document.getElementById('dev-msg').textContent='Calibração salva neste navegador.';
            }
            else aviso('Aplicado nesta sessão. O navegador bloqueou a gravação; exporte o JSON.');
        }catch(e){aviso(e.message);}
    };
    $('exportar').onclick=()=>{
        try{
            const json=JSON.stringify(F.validar(rascunho),null,2);
            const url=URL.createObjectURL(new Blob([json],{type:'application/json'}));
            const link=document.createElement('a');link.href=url;link.download='weplay-fliperama.json';
            link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);aviso('Perfil exportado em JSON.');
        }catch(e){aviso(e.message);}
    };
    $('importar').onchange=async e=>{
        const file=e.target.files[0];e.target.value='';if(!file)return;
        cancelar();
        try{
            if(file.size>65536)throw Error('Arquivo grande demais (máximo de 64 KB).');
            const perfil=F.validar(JSON.parse((await file.text()).replace(/^\uFEFF/,'')));
            if(!aberta)return;
            rascunho=perfil;modo.value=perfil.controle?'usb':'teclado';perfilModificado=true;atualizar();
            aviso('Perfil importado. Confira os comandos e use Aplicar e salvar.');
        }catch(error){aviso('Importação recusada: '+error.message);}
    };
    dlg.addEventListener('cancel',e=>{e.preventDefault();fechar();});
    addEventListener('blur',()=>{if(aberta&&(captura||teclando||repouso)){cancelar();aviso('Captura interrompida. Retorne à janela e inicie de novo.');}});
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&aberta){cancelar();aviso('Captura interrompida. Inicie de novo.');}});
    addEventListener('keydown',e=>{
        if(!aberta)return;
        if(e.code==='Escape'){e.preventDefault();e.stopImmediatePropagation();fechar();return;}
        if(!teclando)return;
        e.preventDefault();e.stopImmediatePropagation();
        if(e.repeat||e.isComposing)return;
        if(!F.codigoPermitido(e.code)){aviso('Tecla reservada. Acione outro comando para '+teclando.k+'.');return;}
        if(!teclando.code){
            teclando.code=e.code;
            $('ativos').textContent='Ativo: '+e.code;
            aviso(teclando.k+' · '+F.nomes[teclando.k]+': solte '+e.code+'.');
        }
    },true);
    addEventListener('keyup',e=>{
        if(!aberta||!teclando)return;
        e.preventDefault();e.stopImmediatePropagation();
        if(e.code===teclando.code){
            $('ativos').textContent='Ativo: nenhum';
            gravarVinculo(teclando.k,e.code);
        }
    },true);
    requestAnimationFrame(tick);
    return {abrir,fechar,get aberta(){return aberta;}};
})();
window.WePlayCalibracao=WePlayCalibracao;
