/* A calibração só traduz entradas; as ações continuam em Entrada e acaoInterface. */
const Fliperama=(()=>{
    'use strict';
    const A=window.ArcadeInput, chave='ifc_fliperama_v1';
    const padrao={UP:'cima',DOWN:'baixo',LEFT:'esquerda',RIGHT:'direita',K1:'voltar',K2:'atacar',K3:'radar',K4:'pular',L1:'pausar'};
    const nomes={UP:'Joystick ↑',DOWN:'Joystick ↓',LEFT:'Joystick ←',RIGHT:'Joystick →',K1:'Botão K1',K2:'Botão K2',K3:'Botão K3',K4:'Botão K4',L1:'Botão L1'};
    const acoes={cima:'Navegar para cima',baixo:'Navegar para baixo',esquerda:'Esquerda',direita:'Direita',pular:'Pular / confirmar',atacar:'Atacar',radar:'Ver progresso',pausar:'Pausar / retomar',confirmar:'Só confirmar (sem pular)',voltar:'Voltar'};
    const exclusivas=[['cima','baixo'],['esquerda','direita'],['pausar','voltar']];
    const ordem=['UP','DOWN','LEFT','RIGHT','K1','K2','K3','K4','L1'];
    const vazia=()=>({versao:1,teclas:{},controle:null,acoes:Object.fromEntries(ordem.map(k=>[k,[padrao[k]]]))});
    const codigoPermitido=code=>typeof code==='string'&&
        /^(Key[A-Z]|Digit[0-9]|Arrow(Up|Down|Left|Right)|Space|Enter|Backspace|Delete|Home|End|Page(Up|Down)|Numpad([0-9]|Add|Subtract|Multiply|Divide|Decimal|Enter)|Shift(Left|Right)|Alt(Left|Right)|Control(Left|Right)|Bracket(Left|Right)|Backquote|Semicolon|Quote|Comma|Period|Slash|Backslash|IntlBackslash|Minus|Equal)$/.test(code);
    function validar(raw){
        // O JSON do painel de referência também pode ser importado diretamente.
        if(raw?.version===1&&raw.bindings)raw={versao:1,teclas:{},controle:raw};
        if(raw?.versao!==1||!raw.teclas||typeof raw.teclas!=='object'||Array.isArray(raw.teclas))throw Error('Perfil inválido.');
        if(raw.acoes!=null&&(typeof raw.acoes!=='object'||Array.isArray(raw.acoes)))throw Error('Mapa de ações inválido.');
        const out=vazia(), vistos=new Set();
        for(const k of ordem){
            const code=raw.teclas[k], valor=raw.acoes?.[k];
            if(valor!=null){
                const lista=Array.isArray(valor)?valor:[valor];
                if(lista.length>Object.keys(acoes).length||lista.some(a=>typeof a!=='string'||!Object.hasOwn(acoes,a)))throw Error('Ação inválida: '+k);
                const unicas=[...new Set(lista)];
                if(exclusivas.some(par=>par.every(a=>unicas.includes(a))))throw Error('Foram escolhidas ações incompatíveis: '+k);
                out.acoes[k]=unicas;
            }
            if(code==null)continue;
            if(!codigoPermitido(code))throw Error('Tecla reservada ou inválida: '+k);
            if(vistos.has(code))throw Error('Esta tecla já foi usada: '+k);
            vistos.add(code);out.teclas[k]=code;
        }
        if(raw.controle!=null){
            const p=A.validate({...raw.controle,holdMs:null});
            if(!p.device||p.neutral.length!==p.device.axes)throw Error('Registre o repouso e escolha o controle antes de salvar.');
            for(const k of ordem){
                const b=p.bindings[k];
                if(b&&b.type!=='button'&&Math.abs(b.neutral-p.neutral[b.index])>.06)throw Error('Repouso incoerente: '+k);
            }
            out.controle=p;
        }
        return out;
    }
    let atual=vazia(), mapa=new Map();
    function ativar(p){
        atual=validar(p);
        mapa=new Map(ordem.filter(k=>atual.teclas[k]).map(k=>[atual.teclas[k],atual.acoes[k]]));
    }
    try{const salvo=localStorage.getItem(chave);if(salvo)ativar(JSON.parse(salvo));}catch{}
    const pads=()=>{try{return Array.from(navigator.getGamepads?.()||[]).filter(p=>p&&p.connected!==false);}catch{return [];}};
    function aplicar(p){
        const seguro=validar(p);
        ativar(seguro);
        Entrada.limpar();
        try{localStorage.setItem(chave,JSON.stringify(seguro));return true;}catch{return false;}
    }
    function parear(lista){
        return atual.controle?lista.filter(p=>A.matches(p,atual.controle)):[];
    }
    function ler(pad,anterior){
        const set=new Set();
        for(const k of ordem){
            const b=atual.controle?.bindings[k], lista=atual.acoes[k];
            if(b?.type==='button'&&window.WePlayVoltar?.bloquearBotao(pad,b.index))continue;
            if(A.active(b,pad,lista.some(a=>anterior?.acoes.has(a))))lista.forEach(a=>set.add(a));
        }
        if(set.has('cima')&&set.has('baixo')){set.delete('cima');set.delete('baixo');}
        if(set.has('esquerda')&&set.has('direita')){set.delete('esquerda');set.delete('direita');}
        return set;
    }
    return {ordem,nomes,acoes,exclusivas,codigoPermitido,validar,aplicar,vazia,pads,parear,ler,temControle:()=>!!atual.controle,
        lerTecla:code=>mapa.get(code), teclaCalibrada:code=>mapa.has(code), perfil:()=>A.clone(atual)};
})();
