/* Trava local de manutenção; não é autenticação de servidor. */
const WePlayDev=(()=>{
 'use strict';
 const $=id=>document.getElementById(id);
 const dlg=$('weplay-dev'), form=$('weplay-dev-login'), senha=$('weplay-dev-senha');
 let autorizado=false;
 function abrir(){
   if(dlg.open||$('weplay-transicao')?.hidden===false)return;
   autorizado=false;senha.value='';$('weplay-dev-erro').textContent='';$('dev-msg').textContent='';
   form.hidden=false;$('weplay-dev-opcoes').hidden=true;dlg.showModal();senha.focus();
 }
 function fechar(){
   if(window.WePlayCalibracao?.aberta)window.WePlayCalibracao.fechar();
   autorizado=false;dlg.close();$('abrir-dev').focus();
 }
 $('abrir-dev').onclick=abrir;
 $('weplay-dev-fechar').onclick=fechar;
 $('dev-calibracao').onclick=()=>{if(autorizado)window.WePlayCalibracao?.abrir();};
 dlg.addEventListener('cancel',e=>{e.preventDefault();fechar();});
 form.addEventListener('submit',e=>{
   e.preventDefault();
   if(!dlg.open)return;
   if(senha.value!=='2334#'){$('weplay-dev-erro').textContent='Senha incorreta.';senha.select();return;}
   autorizado=true;senha.value='';form.hidden=true;$('weplay-dev-opcoes').hidden=false;$('dev-calibracao').focus();
 });
 addEventListener('keydown',e=>{
   if(e.code==='F2'&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
     e.preventDefault();e.stopImmediatePropagation();abrir();
   }
 },true);
 return {aberto:()=>dlg.open,autorizado:()=>dlg.open&&autorizado};
})();
window.WePlayDev=WePlayDev;
