/* Traduz o painel para as funções originais do Pizza Club. */
const PizzaEntrada=(()=>{
  'use strict';
  const dirs=['up','down','left','right'], seguradas=new Map();
  let padAtivo=new Set(), idAnterior='', pronto=false, rep={}, ultimo=null, anterior=new Set();
  function limpar(){seguradas.clear();padAtivo.clear();anterior.clear();rep={};pronto=false;ultimo=null;}
  const partida=()=>G.state==='PLAYING'&&!G.paused;
  const contexto=()=>G.state+'|'+G.paused;
  function executar(as,sc){
    const antes=contexto();
    if(as.has('som'))$('audio-toggle').click();
    if(as.has('locucao'))setNarrator(!G.a11y.narrator);
    if(as.has('repetir'))narratorShortcut('r');
    if(as.has('ajuda'))narratorShortcut('h');
    if(as.has('pausar')&&(G.state==='PLAYING'||G.state==='KITCHEN')){
      togglePause();
      if(antes!==contexto()){padAtivo.clear();seguradas.clear();return;}
    }
    if(as.has('voltar')&&sc&&navBack(sc))return;
    if(partida()){
      if(as.has('confirmar')||as.has('atender'))tryInteract();
    }else if(as.has('confirmar')){
      if(sc)navActivate(sc);
      else if(G.paused)togglePause();
    }
  }
  function frame(now){
    if(PizzaCalibracao.aberta||document.hidden||document.hasFocus?.()===false){
      limpar();NAVX.hasPad=false;return;
    }
    const pads=PizzaPainel.pads(), pareados=PizzaPainel.parear(pads);
    const g=pareados.length===1?pareados[0]:pareados.length===0?pads[0]:null;
    NAVX.hasPad=!!g;
    if(!g){idAnterior='';padAtivo.clear();anterior.clear();rep={};pronto=false;ultimo=null;return;}
    const id=PizzaSinais.identity(g)+'|'+(pareados.length===1);
    if(id!==idAnterior||(ultimo!==null&&now-ultimo>300)){
      idAnterior=id;padAtivo.clear();anterior.clear();rep={};pronto=false;
    }
    ultimo=now;
    const btn=i=>!!(g.buttons[i]?.pressed||g.buttons[i]?.value>.5),x=g.axes[0]||0,y=g.axes[1]||0;
    const cur=pareados.length===1?PizzaPainel.ler(g,{acoes:anterior}):
      new Set(Object.entries({up:btn(12)||y<-.55,down:btn(13)||y>.55,left:btn(14)||x<-.55,right:btn(15)||x>.55,
        confirmar:btn(0)||btn(2),voltar:btn(1),pausar:btn(9)}).filter(([,v])=>v).map(([k])=>k));
    if(!pronto){if(!cur.size)pronto=true;return;}
    const sc=navScope(), playing=partida();
    const novos=new Set([...cur].filter(a=>!anterior.has(a)));
    const antes=contexto();
    padAtivo=playing?new Set(dirs.filter(d=>cur.has(d))):new Set();
    for(const dir of dirs){
      if(!cur.has(dir)){rep[dir]=0;continue;}
      NAVX.active=true;
      if(sc&&(!rep[dir]||now>=rep[dir])){const espera=rep[dir]?120:380;navDir(sc,dir);rep[dir]=now+espera;}
    }
    if(novos.size&&contexto()===antes){NAVX.active=true;ensureAudio();executar(novos,sc);}
    if(contexto()!==antes){
      padAtivo.clear();seguradas.clear();pronto=false;
    }
    anterior=cur;
  }
  const digitando=e=>e.target?.tagName==='TEXTAREA'||(e.target?.tagName==='INPUT'&&/^(text|search|password|email)$/.test(e.target.type))||e.target?.isContentEditable;
  addEventListener('keydown',e=>{
    if(PizzaCalibracao.aberta||document.hidden||e.isComposing||digitando(e)||e.metaKey)return;
    const as=PizzaPainel.lerTecla(e.code);
    if(as===undefined)return;
    e.preventDefault();e.stopImmediatePropagation();NAVX.active=true;
    const sc=navScope(), antes=contexto();
    if(partida()&&!e.repeat)seguradas.set(e.code,as);
    if(sc&&(!e.repeat||performance.now()-NAVX.t>=110)){
      NAVX.t=performance.now();for(const d of dirs)if(as.includes(d))navDir(sc,d);
    }
    if(!e.repeat&&contexto()===antes){ensureAudio();executar(new Set(as),sc);}
    if(contexto()!==antes)seguradas.clear();
  },true);
  addEventListener('keyup',e=>{seguradas.delete(e.code);},true);
  addEventListener('blur',limpar);addEventListener('pagehide',limpar);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)limpar();});
  return {frame,limpar,ativo:d=>partida()&&(padAtivo.has(d)||[...seguradas.values()].some(as=>as.includes(d)))};
})();
