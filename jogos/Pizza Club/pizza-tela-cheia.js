/* Tela cheia real precisa de gesto do usuário, exceto no inicializador. */
(()=>{
  'use strict';
  const url=new URL(location.href);
  const viaIniciador=['pizzaTelaCheia','weplayTelaCheia'].some(k=>url.searchParams.get(k)==='1');
  const raiz=document.documentElement, botao=document.getElementById('btn-pizza-tela-cheia');
  const emTelaCheia=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
  const request=raiz.requestFullscreen||raiz.webkitRequestFullscreen;
  const exit=document.exitFullscreen||document.webkitExitFullscreen;
  const gestos=['keydown','pointerup','click','touchend'];
  let tentativaPendente=false;
  function atualizar(){
    botao.textContent=emTelaCheia()?'Sair da tela cheia':'Tela cheia';
    botao.setAttribute('aria-pressed',String(emTelaCheia()));
  }
  function pararAuto(){
    for(const n of gestos)window.removeEventListener(n,automatico,true);
  }
  function telaCheia(alternar){
    if(tentativaPendente||!request)return;
    if(emTelaCheia()&&(!alternar||!exit))return;
    try{
      const p=emTelaCheia()?exit.call(document):request.call(raiz);
      tentativaPendente=true;
      Promise.resolve(p).catch(()=>{}).finally(()=>{tentativaPendente=false;atualizar();});
    }catch(_){tentativaPendente=false;}
  }
  function automatico(e){
    if(e.isTrusted===false||e.repeat||e.ctrlKey||e.altKey||e.metaKey||PizzaCalibracao.aberta)return;
    if(e.code==='Escape'||e.code==='F4'||e.code==='Insert'||e.target?.closest?.('#btn-pizza-tela-cheia, input, textarea, select'))return;
    if(e.type==='keydown'&&/^(Shift|Control|Alt|Meta|F\d)/.test(e.code||''))return;
    if(navigator.userActivation?.isActive===false&&!emTelaCheia())return;
    pararAuto();
    telaCheia(false);
  }
  botao.addEventListener('click',()=>{pararAuto();telaCheia(true);});
  window.addEventListener('keydown',e=>{
    if(e.code!=='F4'||e.repeat||e.ctrlKey||e.altKey||e.metaKey||PizzaCalibracao.aberta)return;
    e.preventDefault();pararAuto();telaCheia(true);
  });
  for(const n of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,atualizar);
  if(!viaIniciador&&request)for(const n of gestos)window.addEventListener(n,automatico,true);
  atualizar();
})();
