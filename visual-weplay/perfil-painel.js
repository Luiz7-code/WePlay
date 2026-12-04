/* O perfil separa sinal físico da ação executada pelo menu. */
const WePlayPainel=(()=>{
    'use strict';
    const A=window.WePlaySinais, chave='weplay:painel:v1';
    const ordem=['UP','DOWN','LEFT','RIGHT','K1','K2','K3','K4','L1'];
    const nomes={UP:'Joystick ↑',DOWN:'Joystick ↓',LEFT:'Joystick ←',RIGHT:'Joystick →',K1:'Botão K1',K2:'Botão K2',K3:'Botão K3',K4:'Botão K4',L1:'Botão L1'};
    const acoes={nenhuma:'Sem ação',anterior:'Jogo anterior',proximo:'Próximo jogo',abrir:'Abrir jogo',primeiro:'Primeiro jogo',ultimo:'Último jogo',som:'Ligar / desligar som',tela:'Alternar tela cheia',retorno1:'Voltar ao menu · 1 de 2',retorno2:'Voltar ao menu · 2 de 2'};
    const padrao={UP:'anterior',DOWN:'proximo',LEFT:'anterior',RIGHT:'proximo',K1:'anterior',K2:'proximo',K3:'retorno1',K4:'abrir',L1:'retorno2'};
    const navegacao=['anterior','proximo','primeiro','ultimo'];
    const partes=['retorno1','retorno2'];
    const vazia=()=>({versao:1,teclas:{},controle:null,acoes:Object.fromEntries(ordem.map(k=>[k,[padrao[k]]]))});
    const codigoPermitido=code=>typeof code==='string'&&
        /^(Key[A-Z]|Digit[0-9]|Arrow(Up|Down|Left|Right)|Space|Enter|Backspace|Delete|Home|End|Page(Up|Down)|Numpad([0-9]|Add|Subtract|Multiply|Divide|Decimal|Enter)|Shift(Left|Right)|Alt(Left|Right)|Control(Left|Right)|Bracket(Left|Right)|Backquote|Semicolon|Quote|Comma|Period|Slash|Backslash|IntlBackslash|Minus|Equal)$/.test(code);
    function validar(raw){
        if(raw?.version===1&&raw.bindings)raw={versao:1,teclas:{},controle:raw};
        if(raw?.versao!==1||!raw.teclas||typeof raw.teclas!=='object'||Array.isArray(raw.teclas))throw Error('Perfil inválido.');
        if(raw.acoes!=null&&(typeof raw.acoes!=='object'||Array.isArray(raw.acoes)))throw Error('Mapa de ações inválido.');
        const out=vazia(), vistos=new Set();
        for(const k of ordem){
            const code=raw.teclas[k], acao=raw.acoes?.[k];
            if(acao!=null){
                const lista=Array.isArray(acao)?acao:[acao]; // perfis antigos tinham só uma string
                if(lista.length>Object.keys(acoes).length||lista.some(a=>typeof a!=='string'||!Object.hasOwn(acoes,a)))throw Error('Ação desconhecida: '+k);
                const set=[...new Set(lista.filter(a=>a!=='nenhuma'))];
                if(navegacao.filter(a=>set.includes(a)).length>1)throw Error('Escolha só uma direção de navegação por entrada: '+k);
                if(partes.every(a=>set.includes(a)))throw Error('As duas partes do retorno precisam de comandos diferentes.');
                out.acoes[k]=set;
            }
            if(code==null)continue;
            if(!codigoPermitido(code))throw Error('Tecla reservada ou inválida: '+k);
            if(vistos.has(code))throw Error('Esta tecla já foi usada: '+k);
            vistos.add(code);out.teclas[k]=code;
        }
        for(const r of ['retorno1','retorno2']){
            if(Object.values(out.acoes).filter(v=>v.includes(r)).length>1)throw Error('Repita a configuração: cada parte da dupla deve ter um só comando.');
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
    let atual=vazia();
    try{const salvo=localStorage.getItem(chave);if(salvo)atual=validar(JSON.parse(salvo));}catch{}
    const pads=()=>{try{return Array.from(navigator.getGamepads?.()||[]).filter(p=>p&&p.connected!==false);}catch{return [];}};
    function aplicar(p){
        atual=validar(p);
        try{localStorage.setItem(chave,JSON.stringify(atual));return true;}catch{return false;}
    }
    function parear(lista){return atual.controle?lista.filter(p=>A.matches(p,atual.controle)):[];}
    function ler(pad,calibrado){
        const b=i=>!!(pad.buttons?.[i]?.pressed||pad.buttons?.[i]?.value>.5);
        const x=pad.axes?.[0]||0,y=pad.axes?.[1]||0;
        const defaultPad={UP:b(12)||y<-.55,DOWN:b(13)||y>.55,LEFT:b(14)||x<-.55,RIGHT:b(15)||x>.55,K3:b(3),K4:b(0),L1:b(9)};
        const ativos=ordem.filter(k=>calibrado?A.active(atual.controle?.bindings[k],pad):defaultPad[k]);
        return new Set(ativos.flatMap(k=>atual.acoes[k]).filter(a=>!['nenhuma','retorno1','retorno2'].includes(a)));
    }
    const comando=code=>ordem.find(k=>atual.teclas[k]===code);
    const acoesDe=comando=>atual.acoes[comando]||[];
    function encaminhar(){
        const {teclas,controle,acoes}=atual;
        const dupla=['retorno1','retorno2'].map(a=>ordem.find(k=>acoes[k].includes(a)));
        const completa=dupla.every(Boolean);
        const teclado=completa&&dupla.every(k=>teclas[k])?dupla.map(k=>teclas[k]):null;
        const usb=completa&&dupla.every(k=>controle?.bindings[k])?{device:controle.device,b:dupla.map(k=>controle.bindings[k])}:null;
        const defaults={UP:12,DOWN:13,LEFT:14,RIGHT:15,K3:3,K4:0,L1:9};
        const padraoUsb=completa&&!usb&&dupla.every(k=>Object.hasOwn(defaults,k))?dupla.map(k=>defaults[k]):null;
        // Encaminha apenas as duas entradas de volta, nunca as funções internas dos jogos.
        try{sessionStorage.setItem('weplay:retorno-calibrado',JSON.stringify({v:2,teclado,usb,padraoUsb}));}catch{}
    }
    return {ordem,nomes,acoes,navegacao,partes,codigoPermitido,validar,aplicar,vazia,pads,parear,ler,comando,acoesDe,encaminhar,perfil:()=>A.clone(atual)};
})();
window.WePlayPainel=WePlayPainel;
