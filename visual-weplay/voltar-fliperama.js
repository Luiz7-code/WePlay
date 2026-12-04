/* Estrela + Triângulo no MESMO controle. Para outra placa, ajuste os índices.
   Mapeamento Gamepad padrão: Estrela/Options = 9, Triângulo = 3. */
(()=>{
 'use strict';
 const BOTOES=[9,3], SEGURAR_MS=850;
 if(window.WePlayVoltar||!document.currentScript?.src)return;
 const raiz=new URL('../',document.currentScript.src);
 const raizJogos=new URL('jogos/',raiz);
 const atual=new URL(location.href);
 // Só roda em páginas de jogos do pacote, nunca no menu nem fora dele.
 if(atual.origin!==raizJogos.origin||!atual.pathname.startsWith(raizJogos.pathname))return;
 let pasta='';
 try{pasta=decodeURIComponent(atual.pathname.slice(raizJogos.pathname.length).split('/')[0]);}catch(_){}
 if(!pasta)return;
 const iniciouAqui=atual.searchParams.get('weplay')==='1';
 let modoWePlay=iniciouAqui,telaCheia=atual.searchParams.get('weplayTelaCheia')==='1';
 try{
   if(iniciouAqui){
     sessionStorage.setItem('weplay:jogoDireto',pasta);
     sessionStorage.setItem('weplay:telaCheia',telaCheia?'1':'0');
   }else if(sessionStorage.getItem('weplay:jogoDireto')===pasta){
     modoWePlay=true;telaCheia=sessionStorage.getItem('weplay:telaCheia')==='1';
   }
 }catch(_){}
 if(!modoWePlay)return;
 document.documentElement.classList.add('weplay-direto');
 const menu=new URL('index.html',raiz);
 menu.searchParams.set('jogo',pasta);
 if(telaCheia)menu.searchParams.set('weplayTelaCheia','1');
 let voltando=false;
 const desde=new Map(), bloqueados=new Set(), teclas=new Set();
 let atalho={};
 try{atalho=JSON.parse(sessionStorage.getItem('weplay:retorno-calibrado'))||{};}catch(_){}
 const codigos=Array.isArray(atalho.teclado)&&atalho.teclado.length===2&&
     atalho.teclado.every(c=>typeof c==='string')&&atalho.teclado[0]!==atalho.teclado[1]?atalho.teclado:[];
 const usb=atalho.usb?.device&&Array.isArray(atalho.usb.b)&&atalho.usb.b.length===2?atalho.usb:null;
 const padraoUsb=atalho.v!==2?BOTOES:(Array.isArray(atalho.padraoUsb)&&atalho.padraoUsb.length===2&&
      atalho.padraoUsb.every(i=>Number.isInteger(i)&&i>=0&&i<256)&&atalho.padraoUsb[0]!==atalho.padraoUsb[1]?atalho.padraoUsb:[]);
 let tecladoDesde=null;
 const casa=(p)=>usb&&p.id===usb.device.id&&p.buttons.length===usb.device.buttons&&p.axes.length===usb.device.axes;
 function sinal(p,b){
   if(!b)return false;
   if(b.type==='button')return pressionado(p,b.index);
   const v=p.axes[b.index];
   if(!Number.isFinite(v))return false;
   if(b.type==='hat')return Array.isArray(b.values)&&b.values.some(x=>Math.abs(v-x)<.06);
   return b.type==='axis'&&(v-b.neutral)*b.sign>=.4;
 }
 const pressionado=(p,i)=>Boolean(p.buttons?.[i]?.pressed||p.buttons?.[i]?.value>.5);
 const emCombo=p=>casa(p)?usb.b.every(b=>sinal(p,b)):padraoUsb.length===2&&padraoUsb.every(i=>pressionado(p,i));
 const componentes=p=>casa(p)?usb.b.filter(b=>b?.type==='button').map(b=>b.index):padraoUsb;
 const algumaEntrada=p=>casa(p)?usb.b.some(b=>sinal(p,b)):padraoUsb.some(i=>pressionado(p,i));

 function voltar(){
   if(voltando)return;
   voltando=true;
   try{sessionStorage.removeItem('weplay:jogoDireto');sessionStorage.removeItem('weplay:telaCheia');sessionStorage.removeItem('weplay:retorno-calibrado');}catch(_){}
   location.replace(menu.href); // mesmo navegador/aba; não deixa um jogo antigo no histórico
 }
 window.WePlayVoltar={
   // O Is Five Cats reserva o par sem mudar o uso de cada botão separadamente.
   bloquearBotao:(p,i)=>componentes(p).includes(i)&&(emCombo(p)||bloqueados.has(p.index)),
   voltar
 };

 function verificar(){
   if(voltando)return;
   if(!document.hidden){
     let pads=[];
     try{pads=Array.from(navigator.getGamepads?.()||[]);}catch(_){}
     const conectados=new Set(),t=performance.now();
     if(codigos.length&&codigos.every(c=>teclas.has(c))){
       if(tecladoDesde===null)tecladoDesde=t;
       else if(t-tecladoDesde>=SEGURAR_MS){voltar();return;}
     }else tecladoDesde=null;
     const pareados=pads.filter(p=>p?.connected&&casa(p));
     for(const p of pads){
       if(!p?.connected||(pareados.length&&(pareados.length!==1||pareados[0]!==p)))continue;
       conectados.add(p.index);
       if(emCombo(p)){
         bloqueados.add(p.index);
         if(!desde.has(p.index))desde.set(p.index,t);
         else if(t-desde.get(p.index)>=SEGURAR_MS){voltar();return;}
       }else{
         desde.delete(p.index);
         if(!algumaEntrada(p))bloqueados.delete(p.index);
       }
     }
     for(const i of bloqueados)if(!conectados.has(i)){bloqueados.delete(i);desde.delete(i);}
   }else limparAtalhos();
   requestAnimationFrame(verificar);
 }
 function limparAtalhos(){desde.clear();teclas.clear();tecladoDesde=null;}
 addEventListener('blur',limparAtalhos);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)limparAtalhos();});
 addEventListener('keyup',e=>{if(teclas.delete(e.code))tecladoDesde=null;},true);
 addEventListener('keydown',e=>{
   if(!e.repeat&&!e.isComposing&&codigos.includes(e.code)&&!document.hidden)teclas.add(e.code);
   if((e.key!=='Insert'&&e.code!=='Insert')||e.ctrlKey||e.altKey||e.shiftKey||e.metaKey||e.isComposing)return;
   e.preventDefault();e.stopImmediatePropagation();
   if(!e.repeat)voltar();
 },true);
 document.addEventListener('DOMContentLoaded',()=>{
   const link=document.getElementById('voltar');
   if(link?.tagName==='A'&&link.getAttribute('href')==='../../index.html')link.href=menu.href;
 },{once:true});
 requestAnimationFrame(verificar);
})();
