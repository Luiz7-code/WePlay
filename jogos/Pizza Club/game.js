"use strict";
/* ============================================================
   game.js
   Controles do teclado, HUD, fluxo da partida, fases, cozinha (modo detalhado e forno), interações e laço principal.
============================================================ */

/* =========================================================
   INPUT
========================================================= */
/* ---------- locução: ligar/desligar e atalhos M / R / H ---------- */
function refreshNarratorButton(){
  const b=$("btn-cfg-narr"); if(!b) return;
  const on=!!G.a11y.narrator;
  b.textContent = on ? "Ligada ✓" : "Desligada";
  b.setAttribute("aria-pressed", on?"true":"false");
  b.setAttribute("aria-label","Locução por voz: "+(on?"ligada":"desligada"));
}
function setNarrator(on, silent){
  G.a11y.narrator=!!on;
  if(!on){
    narratorQueue=[]; narratorSpeaking=false; narratorCurrentPriority=null;
    if("speechSynthesis" in window) window.speechSynthesis.cancel();
  }
  refreshNarratorButton();
  savePrefs();
  if(!silent){
    if(on) announce("Locução ligada. Pressione R para repetir o pedido, H para ajuda e M para desligar.", PR.CRITICAL);
    else if(G.state==="PLAYING"||G.state==="KITCHEN") showMessage("🔇 Locução desligada", 1400, true);
  }
}
function narratorHelpLines(){
  const lines=[
    "Ajuda. Use as setas ou W, A, S e D para caminhar. Pressione E perto de uma mesa para atender o cliente.",
    "A cozinha fica no canto inferior direito. Na cozinha, escolha os ingredientes e a bebida do pedido e clique em Pronto.",
    "Pressione R para repetir o pedido, M para ligar ou desligar a locução e Escape para pausar."
  ];
  if(G.state==="PLAYING"||G.state==="KITCHEN"){
    lines.push(G.currentOrder ? "Pedido atual: "+spokenOrder(G.currentOrder)+"." : "Você ainda não tem um pedido ativo.");
  }
  return lines;
}
/* devolve true quando a tecla foi tratada */
function narratorShortcut(k){
  if(k==="m"){
    if(G.state==="CHAR_SELECT") return false;          // aqui o M continua trocando o modo de jogo
    setNarrator(!G.a11y.narrator); return true;
  }
  if(k!=="r" && k!=="h") return false;
  if(G.state!=="PLAYING" && G.state!=="KITCHEN") return false;   // R/H só fazem sentido durante a partida
  if(!G.a11y.narrator){ showMessage("🔇 Locução desligada — pressione M para ligar", 1800, true); return true; }
  if(k==="r"){
    announce(G.currentOrder ? "Pedido: "+spokenOrder(G.currentOrder)+"." : "Você ainda não tem um pedido ativo. Caminhe até um cliente sentado e pressione E.", PR.CRITICAL);
  } else {
    announceSeq(narratorHelpLines(), PR.CRITICAL);
  }
  return true;
}

function resetKeys(){ G.keys.up=G.keys.down=G.keys.left=G.keys.right=false; }
window.addEventListener("blur", resetKeys);
window.addEventListener("pagehide", resetKeys);
document.addEventListener("visibilitychange",()=>{ if(document.hidden) resetKeys(); });
window.addEventListener("contextmenu", resetKeys);
window.addEventListener("keydown",(e)=>{
  if(!e.key||PizzaCalibracao.aberta) return;
  ensureAudio();
  const k = e.key.toLowerCase();
  // Ctrl/Alt/Meta + tecla = atalho do navegador: o keyup se perde, então não conta como movimento
  if(e.ctrlKey || e.metaKey || e.altKey){ resetKeys(); return; }

  // atalhos do narrador (M, R, H) — não valem enquanto digita o nome; na seleção de personagem o M troca o modo
  const typing = e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target.type!=="range";
  if(!typing && !e.repeat && narratorShortcut(k)) return;

  if(menuKeyHandler(e,k)) return;   // teclas do menu inicial, tutorial, configurações e personalizar

  if(G.state==="CHAR_SELECT"){
    if(k==="m"){ toggleMode(); return; }
    if(k==="arrowleft" || k==="a"){ setCharSelectIndex(0); return; }
    if(k==="arrowright" || k==="d"){ setCharSelectIndex(1); return; }
    if(k==="enter" || k==="e"){ confirmCharSelect(); return; }
  }

  if(k==="enter"){
    if(G.state==="LOSE"){ $("btn-retry").click(); return; }
    if(G.state==="PHASE_COMPLETE"){ $("btn-pc-continue").click(); return; }
    if(G.state==="COMPLETE"){ $("btn-play-again").click(); return; }
    if(G.state==="HARD_END"){ $("btn-he-retry").click(); return; }
  }

  if(k==="escape"){ togglePause(); return; }

  if(G.paused) return;

  if(["arrowup","w"].includes(k)) G.keys.up=true;
  if(["arrowdown","s"].includes(k)) G.keys.down=true;
  if(["arrowleft","a"].includes(k)) G.keys.left=true;
  if(["arrowright","d"].includes(k)) G.keys.right=true;
  if(k==="e") tryInteract();
  if(G.state==="START" && k!=="e"){ goCharSelect(); }
});
window.addEventListener("keyup",(e)=>{
  if(!e.key) return;
  const k = e.key.toLowerCase();
  if(["arrowup","w"].includes(k)) G.keys.up=false;
  if(["arrowdown","s"].includes(k)) G.keys.down=false;
  if(["arrowleft","a"].includes(k)) G.keys.left=false;
  if(["arrowright","d"].includes(k)) G.keys.right=false;
});
document.getElementById("stage").addEventListener("click",()=>{
  ensureAudio();
  if(G.state==="START" && !$("start-menu")){ goCharSelect(); }   // com o menu, só os botões iniciam o jogo
});

function bindHold(id,dir){
  const el = $(id);
  const set=(v)=>{ ensureAudio(); G.keys[dir]=v; };
  el.addEventListener("touchstart",(e)=>{e.preventDefault(); set(true);},{passive:false});
  el.addEventListener("touchend",(e)=>{e.preventDefault(); set(false);},{passive:false});
  el.addEventListener("touchcancel",()=>set(false));
  el.addEventListener("mousedown",()=>set(true));
  el.addEventListener("mouseup",()=>set(false));
  el.addEventListener("mouseleave",()=>set(false));
  el.addEventListener("contextmenu",(e)=>{e.preventDefault(); set(false);});
  window.addEventListener("mouseup",()=>set(false));
  window.addEventListener("touchend",(e)=>{ if(e.touches.length===0) set(false); },{passive:true});
  window.addEventListener("touchcancel",()=>set(false),{passive:true});
}
bindHold("btn-up","up"); bindHold("btn-down","down"); bindHold("btn-left","left"); bindHold("btn-right","right");
$("btn-e").addEventListener("click", ()=>{ ensureAudio(); tryInteract(); });

function detectMobile(){
  return window.matchMedia("(pointer:coarse)").matches;
}
if(detectMobile()){
  $("controls-mobile").classList.add("show");
}


/* =========================================================
   HUD UPDATE
========================================================= */
function fmtTime(sec){
  const m = Math.floor(sec/60).toString().padStart(2,"0");
  const s = Math.floor(sec%60).toString().padStart(2,"0");
  return m+":"+s;
}
function updateHUD(){
  $("hud-name-item").style.display = PLAYER.name ? "" : "none";
  $("hud-name").textContent = PLAYER.name;
  $("hud-phase").textContent = G.phase + (G.giga ? " 🚀" : (G.hard ? " 🔥" : ""));
  $("hud-timer").textContent = fmtTime(G.timeLeft)+(G.rushLeft>0?" 🔥RUSH":"");
  $("k-timer").textContent = fmtTime(G.timeLeft)+(G.rushLeft>0?" 🔥RUSH":"")+(G.detail?" 🐢":"");
  $("k-phase").textContent = G.phase;
  $("k-money").textContent = "$"+G.money;
  $("hud-money").textContent = "Meta: $"+G.score+" / $"+PHASES[G.phase].minimumScore+"  •  Carteira: $"+G.money+(G.emp.hired?"  •  🧑‍🍳"+(G.giga?" x"+G.emp.n:"")+" -$"+empWage()*(G.emp.n||1)+"/min":"");
  let hearts="";
  for(let i=0;i<G.maxAttempts;i++) hearts += (i<G.attempts? "❤️":"🖤");
  $("hearts").innerHTML = hearts + " <span style='opacity:.8;font-size:11px;'>("+G.attempts+"/"+G.maxAttempts+")</span>";
}

function toast(text, x, y, color, withCoin){
  const el = document.createElement("div");
  el.className="toast";
  if(withCoin){
    const c = mkCanvas(22,22);
    const cg = c.getContext("2d");
    cg.imageSmoothingEnabled = false;
    cg.drawImage(COIN_CANVAS, 0, 0, 22, 22);
    el.appendChild(c);
  }
  const span = document.createElement("span");
  span.textContent = text;
  el.appendChild(span);
  // posição em % do palco, para ficar certa mesmo quando a janela escala o jogo
  el.style.left = (x/WORLD.w*100)+"%"; el.style.top = (y/WORLD.h*100)+"%";
  el.style.color = color || "#fff";
  $("toast-layer").appendChild(el);
  setTimeout(()=>el.remove(), 1180);
}
let msgTimeout=null;
function showMessage(text, ms, skipAnnounce, priority, styleType){
  const el = $("msg-banner");
  el.textContent = text;
  el.classList.remove("err","ok");
  if(styleType) el.classList.add(styleType);
  el.classList.add("show");
  clearTimeout(msgTimeout);
  msgTimeout = setTimeout(()=>el.classList.remove("show"), ms||1600);
  if(!skipAnnounce) announce(text, priority||PR.INFO);
}

/* =========================================================
   FLOW: START -> CHAR SELECT
========================================================= */
function goCharSelect(){
  G.state="CHAR_SELECT";
  G.charSelectIndex=0;
  hideAllOverlays();
  showScreen("charselect");
  updateCharSelectHighlight();
  announceSeq([
    "Iniciando seleção de funcionário.",
    "Escolha seu funcionário.",
    "Funcionário masculino está à esquerda.",
    "Funcionária feminina está à direita.",
    "Use a seta para esquerda ou a seta para direita para navegar, e pressione Enter ou E para confirmar."
  ], PR.ORDER);
}
function updateCharSelectHighlight(){
  refreshModeButton();
  $("card-male").classList.toggle("selected", G.charSelectIndex===0);
  $("card-female").classList.toggle("selected", G.charSelectIndex===1);
}
function setCharSelectIndex(i){
  if(G.charSelectIndex===i) return;
  G.charSelectIndex=i;
  updateCharSelectHighlight();
  announce(i===0 ? "Funcionário masculino." : "Funcionária feminina.", PR.INTERACTION);
}
function confirmCharSelect(){
  if(G.charSelectIndex===0){ $("card-male").click(); } else { $("card-female").click(); }
}
$("card-male").addEventListener("click",()=>{ SFX.click(); G.character="male"; announce("Funcionário masculino selecionado.", PR.RESULT); goDetailChoice(); });
$("card-female").addEventListener("click",()=>{ SFX.click(); G.character="female"; announce("Funcionária feminina selecionada.", PR.RESULT); goDetailChoice(); });

/* ---------- escolha: modo padrão ou detalhado (antes de começar a partida) ---------- */
function goDetailChoice(){
  G.state="DETAIL_CHOICE";
  hideAllOverlays();
  showScreen("detail");
  announceSeq([
    "Como você quer jogar?",
    "Modo padrão: monte a pizza, clique em Pronto e entregue, do jeito de sempre.",
    "Modo detalhado: abra a massa, monte os ingredientes na ordem, asse no forno no ponto certo e corte em fatias. Pizza bem feita paga mais.",
    "Use as setas para escolher, Enter para confirmar e Escape para voltar."
  ], PR.ORDER);
}
$("btn-mode-std").addEventListener("click",()=>{ SFX.click(); G.detail=false; announce("Modo padrão. Sua partida vai começar.", PR.RESULT); startNewGame(); });
$("btn-mode-back").addEventListener("click",()=>{ SFX.click(); goCharSelect(); });
$("btn-mode-det").addEventListener("click",()=>{ SFX.click(); G.detail=true; announce("Modo detalhado. Sua partida vai começar.", PR.RESULT); startNewGame(); });

/* ---------- modo difícil: troca de modo, desbloqueio e tabela de pontos ---------- */
let HARD_UNLOCKED=false, HARD_SCORES=[], GIGA_SCORES=[];
try{
  HARD_UNLOCKED = localStorage.getItem("pizzaclub_hard_unlocked")==="1";
  HARD_SCORES = JSON.parse(localStorage.getItem("pizzaclub_hard_scores")||"[]");
  if(!Array.isArray(HARD_SCORES)) HARD_SCORES=[];
  GIGA_SCORES = JSON.parse(localStorage.getItem("pizzaclub_giga_scores")||"[]");
  if(!Array.isArray(GIGA_SCORES)) GIGA_SCORES=[];
}catch(e){}
if(location.hash==="#dificil"||location.hash==="#giga") HARD_UNLOCKED=true;   // atalho para testar o modo difícil
function setHardUnlocked(){
  HARD_UNLOCKED=true;
  try{ localStorage.setItem("pizzaclub_hard_unlocked","1"); }catch(e){}
}
/* troca o tamanho do mundo (giga = 1360x850, mesma proporção do palco) */
function applyWorld(giga){
  GIGA=!!giga;
  WORLD.w=GIGA?1360:960; WORLD.h=GIGA?850:600;
  canvas.width=WORLD.w; canvas.height=WORLD.h;
  COUNTER_RECT.x=GIGA?540:340;
  PLANT.y=GIGA?672:524;
  kitchenDoorZone.x=GIGA?1240:850;
  buildBackground();
}
function setupTables(h){
  TABLE_LIST = GIGA ? TABLES_GIGA : (h ? TABLES_HARD : TABLES_NORMAL);
  TABLE_NAMES = GIGA ? NAMES_GIGA : (h ? NAMES_HARD : NAMES_NORMAL);
  buildObstacles();
  TABLE_CANVASES = TABLE_LIST.map((t,i)=>makeTableCanvas(i));
}
function setMode(h){
  G.hard=!!h;
  PHASES = h ? PH_HARD : PH_NORMAL;
  PHASE_COUNT = h ? 6 : 5;
  SHOP_ORDER = h ? SHOP_ORDER_HARD : SHOP_ORDER_NORMAL;
  setupTables(!!h);
}
function refreshModeButton(){
  const b=$("btn-mode");
  b.style.display = HARD_UNLOCKED ? "block" : "none";
  b.textContent = (G.hardPick && G.gigaPick) ? "🚀 Modo: GIGA — clique (ou M) para trocar" : (G.hardPick ? "🔥 Modo: DIFÍCIL — clique (ou M) para trocar" : "Modo: NORMAL — clique (ou M) para trocar");
}
function toggleMode(){
  if(!HARD_UNLOCKED) return;
  if(!G.hardPick){ G.hardPick=true; G.gigaPick=false; }          // normal -> difícil
  else if(!G.gigaPick){ G.gigaPick=true; }                       // difícil -> giga
  else { G.hardPick=false; G.gigaPick=false; }                   // giga -> normal
  SFX.click(); refreshModeButton();
  announce(G.gigaPick ? "Modo giga selecionado. Mapa enorme com nove mesas, drive-thru e até cinco ajudantes."  : (G.hardPick ? "Modo difícil selecionado." : "Modo normal selecionado."), PR.INTERACTION);
}
$("btn-mode").addEventListener("click",toggleMode);

/* o jogador perdeu o pedido que estava fazendo (o cliente foi embora) */
function cancelActiveOrder(){
  G.currentOrder=null; G.carryingPizza=false; preparedPizza=null;
  hideOrderBanner();
  clearPizza();
  document.querySelectorAll(".ing-btn").forEach(b=>b.classList.remove("active-ing"));
  if(G.state==="KITCHEN") exitKitchen(false,true);
}

function renderHardTable(latestN){
  const body=$("he-body"); body.innerHTML="";
  const ARR=G.giga?GIGA_SCORES:HARD_SCORES, TOT=G.giga?5:6;
  const best=ARR.reduce((m,r)=>Math.max(m,r.points),0);
  ARR.slice().reverse().slice(0,7).forEach(r=>{
    const tr=document.createElement("tr");
    if(r.n===latestN) tr.className="latest";
    tr.innerHTML="<td>#"+r.n+"</td><td>"+r.phase+"/"+TOT+"</td><td>$"+r.points+(r.points===best&&best>0?" 🏅":"")+"</td><td>"+(r.win?"🏆 Vitória":"💀 "+r.why)+"</td>";
    body.appendChild(tr);
  });
  $("he-best").textContent="Melhor pontuação: $"+best+"  •  Tentativas: "+ARR.length;
}
function endHardRun(win,reason){
  G.state="HARD_END";
  clearInterval(G.timerHandle);
  const pts = G.totalScore + (win ? 0 : G.score);   // na vitória a fase final já foi somada
  const ARR=G.giga?GIGA_SCORES:HARD_SCORES;
  const rec = { n:(ARR.length?ARR[ARR.length-1].n:0)+1, phase:G.phase, points:pts, win:!!win,
                why: reason==="attempts" ? "Sem tentativas" : "Tempo esgotado" };
  ARR.push(rec);
  if(ARR.length>50) ARR.shift();
  try{ localStorage.setItem(G.giga?"pizzaclub_giga_scores":"pizzaclub_hard_scores",JSON.stringify(ARR)); }catch(e){}
  hideAllOverlays();
  showScreen("hardEnd");
  $("he-title").textContent = G.giga ? (win ? "🚀 GIGA CONQUISTADO!" : "💀 FIM DE JOGO • GIGA") : (win ? "🏆 IMPOSSÍVEL? VOCÊ ZEROU!" : "💀 FIM DE JOGO");
  $("he-sub").textContent = (PLAYER.name ? PLAYER.name+": " : "")+(win ? (G.giga ? "Você completou as 5 fases do modo giga!" : "Você completou as 6 fases do modo difícil!") : "Você chegou até a fase "+G.phase+" de "+PHASE_COUNT+".")+"  Pontos desta tentativa: $"+pts;
  renderHardTable(rec.n);
  if(win) SFX.gameComplete(); else SFX.lose();
  announceSeq([
    win ? "Parabéns! Você completou todas as fases do modo "+(G.giga?"giga":"difícil")+"." : "Fim de jogo no modo "+(G.giga?"giga":"difícil")+".",
    "Pontos desta tentativa: "+pts+". Fase alcançada: "+G.phase+".",
    "Pressione Enter para tentar novamente."
  ], PR.RESULT);
}
$("btn-he-retry").addEventListener("click",()=>{ SFX.click(); G.hardPick=true; startNewGame(); });
$("btn-he-menu").addEventListener("click",()=>{ SFX.click(); G.state="START"; hideAllOverlays(); showScreen("start"); });
$("btn-hard-start").addEventListener("click",()=>{ stopConfetti(); SFX.click(); G.hardPick=true; G.gigaPick=false; startNewGame(); });

function startNewGame(){
  G.giga = !!(G.hardPick && G.gigaPick);
  applyWorld(G.giga);
  setMode(!!G.hardPick);
  buildBackground();   // refaz o cenário já com as mesas do modo escolhido (tapetes e sombras no lugar certo)
  if(G.giga){ PHASES=PH_GIGA; PHASE_COUNT=5; SHOP_ORDER=SHOP_ORDER_NORMAL; }   // modo giga: 5 fases
  G.totalScore=0; G.money=0;
  G.up={speed:0,time:0,life:0,tip:0,ads:0,empspd:0,empck:0,magnet:0};
  G.emp={hired:false,acc:0,n:0};
  G.phase=1;
  G.unlocked=["molho","refri"];
  G.streak=0; G.lostAny=false;
  if(G.hard && !G.giga) achEvent("hardStart");
  if(G.giga) achEvent("gigaStart");
  startPhase(1);
}

/* =========================================================
   PHASE LIFECYCLE
========================================================= */
function startPhase(n,retry){
  G.phase=n;
  try{visPhase(n,retry);}catch(e){}
  G.score=0;
  if(retry) G.money=G.walletStart; else G.walletStart=G.money;
  G.maxAttempts=PHASES[n].attempts+G.up.life; G.attempts=G.maxAttempts;
  G.ordersDelivered=0;
  G.timeLeft=PHASES[n].time+G.up.time*15;
  G.rushLeft=0; G.rushAt=Math.floor(G.timeLeft*0.5);
  player.speed=3.1*(1+0.15*G.up.speed)*(G.giga?1.25:1);   // velocidade padrão (a antiga opção de velocidade foi removida; o 👟 Tênis Turbo continua somando)
  G.carryingPizza=false;
  G.currentOrder=null;
  G.alertedMinute=false; G.alerted30=false; G.alerted10=false;
  G.winPending=false;
  G.losePending=false;
  G.paused=false;
  $("pause-overlay").classList.remove("show");
  clearPizza();
  resetPlayerPosition();
  CUST.reset();
  empResetAll();
  hideAllOverlays();
  hud.style.display="flex";
  G.state="PLAYING";
  updateHUD();
  buildIngredientButtons();
  startTimer();
  showMessage("FASE "+n+(G.giga?" 🚀 GIGA • paciência "+PHASES[n].pat+"s":(G.hard?" 🔥 DIFÍCIL • paciência "+PHASES[n].pat+"s":""))+" — Atenda os clientes!", G.hard?2600:1800, true);

  const minutes = Math.round(PHASES[n].time/60);
  const timeWord = minutes===1 ? "1 minuto" : minutes+" minutos";

  if(n===1 && G.firstPlay && !G.hard){
    G.firstPlay=false;
    announceSeq([
      "Bem-vindo ao Pizza Club.",
      "Você controla um funcionário de uma pizzaria.",
      "Use as setas ou W, A, S e D para caminhar.",
      "Os clientes entram pela porta, à esquerda, e sentam em uma mesa vazia.",
      "Quando um cliente sentar, uma exclamação aparece sobre a cabeça dele. Caminhe até a mesa dele.",
      "Quando estiver perto da mesa, pressione E para atender.",
      "Depois de receber o pedido, vá até a cozinha.",
      "Na cozinha, selecione os ingredientes e a bebida solicitados.",
      "Quando terminar, pressione Pronto.",
      "Depois, leve a pizza até a mesa do cliente.",
      "Ao chegar perto da mesa, a pizza será entregue automaticamente.",
      "Depois que ele comer, ele deixa o dinheiro na mesa. Passe perto da mesa para pegar o dinheiro.",
      "Complete todos os pedidos antes que o tempo termine.",
      "A qualquer momento, pressione R para repetir o pedido, H para ouvir a ajuda, ou M para ligar e desligar a locução.",
      "Boa sorte!",
      "Sua partida iniciou.",
      "Fase 1. Você tem "+timeWord+" e "+PHASES[n].attempts+" tentativas.",
      "Você precisa fazer "+PHASES[n].minimumScore+" pontos.",
      "O valor de cada pedido depende da quantidade de ingredientes e bebidas: quanto mais itens, mais ele paga.",
      "Faça o primeiro pedido.",
      "Você está na área de atendimento."
    ], PR.ORDER);
  } else {
    announceSeq([
      "Fase "+n+" iniciada.",
      "Você tem "+timeWord+" e "+PHASES[n].attempts+" tentativas.",
      "Você precisa fazer "+PHASES[n].minimumScore+" pontos.",
      "Você está na área de atendimento. Os clientes entram pela porta, à esquerda, e sentam nas mesas. A entrada da cozinha fica no canto inferior direito.",
      "Caminhe até um cliente sentado e pressione E para atender."
    ].concat(G.giga ? ["Modo giga: mapa enorme com nove mesas e um drive-thru no canto inferior direito. Você pode contratar até cinco ajudantes na loja. Os clientes chegam aos poucos e vão aumentando a cada fase. Cada cliente tem "+PHASES[n].pat+" segundos de paciência."] : G.hard ? ["Modo difícil: seis mesas. Os clientes chegam em grupos de até "+PHASES[n].gw.length+" pessoas e cada um faz o seu pedido. Cada cliente tem "+PHASES[n].pat+" segundos de paciência. Se ele for embora, você perde uma tentativa."] : []), PR.ORDER);
  }
}

function startTimer(){
  clearInterval(G.timerHandle);
  G.timerHandle = setInterval(()=>{
    if(G.state!=="PLAYING" && G.state!=="KITCHEN") return;
    if(G.paused) return;
    // modo detalhado: na cozinha o relógio (e a paciência dos clientes) anda 3x mais devagar
    if(G.detail && G.state==="KITCHEN"){ G.slowTick=((G.slowTick||0)+1)%3; if(G.slowTick!==0) return; }
    G.timeLeft--;
    if(G.rushLeft>0 && --G.rushLeft===0) showMessage("O rush acabou.",1500,true);
    if(G.rushAt>0 && G.timeLeft===G.rushAt) startRush();
    payWage();
    if(G.hard) CUST.patienceTick();
    updateHUD();
    if(G.timeLeft===60 && !G.alertedMinute){ G.alertedMinute=true; announce("Atenção. Falta 1 minuto para terminar a fase.", PR.DELIVERY); }
    if(G.timeLeft===30 && !G.alerted30){ G.alerted30=true; announce("Atenção. Faltam 30 segundos.", PR.DELIVERY); }
    if(G.timeLeft===10 && !G.alerted10){ G.alerted10=true; announce("Atenção. Faltam 10 segundos.", PR.DELIVERY); }
    if(G.timeLeft<=0){
      G.timeLeft=0;
      updateHUD();
      clearInterval(G.timerHandle);
      if(G.score>=PHASES[G.phase].minimumScore){
        onPhaseWin();
      } else {
        onPhaseLose("time");
      }
    }
  },1000);
}

function onPhaseLose(reason){
  if(G.state!=="PLAYING" && G.state!=="KITCHEN") return;
  if(G.hard){ endHardRun(false,reason); return; }
  G.state="LOSE";
  clearInterval(G.timerHandle);
  SFX.lose();
  hideAllOverlays();
  showScreen("lose");
  const lines = reason==="time"
    ? ["Tempo esgotado.", "Você não atingiu a pontuação mínima.", "Ops, você errou, tente novamente."]
    : ["Suas tentativas acabaram.", "Ops, você errou, tente novamente."];
  lines.push("Pressione Enter para tentar novamente.");
  announceSeq(lines, PR.RESULT);
}
$("btn-retry").addEventListener("click",()=>{ SFX.click(); startPhase(G.phase,true); });

function onPhaseWin(){
  G.state="PHASE_COMPLETE";
  clearInterval(G.timerHandle);
  SFX.win();
  $("pc-score").textContent = "Ganhos da fase: $"+G.score+" (meta $"+PHASES[G.phase].minimumScore+")  •  Carteira: $"+G.money;
  G.pendingMoneyForShop = G.money;
  G.totalScore += G.score;
  achEvent("phaseWin");
  hideAllOverlays();
  showScreen("phaseComplete");
  if(G.phase>=PHASE_COUNT){
    announceSeq(["Sua pontuação final foi de "+G.score+" pontos.", "Pressione Enter para continuar."], PR.RESULT);
  } else {
    announceSeq(["Parabéns você passou de fase!", "Sua pontuação foi de "+G.score+" pontos.", "Agora você irá para a loja de ingredientes.", "Pressione Enter para continuar."], PR.RESULT);
  }
}
$("btn-pc-continue").addEventListener("click",()=>{
  if(G.phase>=PHASE_COUNT){
    if(G.hard){ achEvent("gameWin"); if(!G.giga) achEvent("hardWin"); else achEvent("gigaWin"); endHardRun(true,"win"); return; }
    setHardUnlocked();
    achEvent("gameWin");
    SFX.gameComplete();
    G.state="COMPLETE";
    $("final-score").textContent = "Pontuação final: "+G.totalScore+" pontos";
    { const vm=document.querySelector("#victory-ui .victory-msg"); if(vm) vm.textContent = PLAYER.name ? "Parabéns, "+PLAYER.name+"! Você completou todas as fases." : "Parabéns! Você completou todas as fases."; }
    hideAllOverlays();
    showScreen("complete");
    startVictory();
    announceSeq([(PLAYER.name ? "Parabéns, "+PLAYER.name+"!" : "Parabéns!")+" Você completou todas as fases.", "Fim de jogo."], PR.RESULT);
  } else {
    SFX.click();
    openShop(G.phase+1);
  }
});
$("btn-play-again").addEventListener("click",()=>{
  stopConfetti();
  G.hardPick=false; G.gigaPick=false;
  G.state="START";
  SFX.click();
  hideAllOverlays();
  showScreen("start");
});

/* =========================================================
   CONFETTI & FOGOS PIXEL ART (final screen)
========================================================= */
let confettiLoop = null;
function stopConfetti(){
  if(confettiLoop){
    clearInterval(confettiLoop);
    confettiLoop = null;
  }
  $("toast-layer").innerHTML = "";
}
function itemLevel(it){ if(it.type==="emp") return G.giga?(G.emp.n||0):(G.emp.hired?1:0); return it.type==="up" ? G.up[it.id] : (G.unlocked.includes(it.id)?1:0); }
/* item de compra obrigatória da loja atual (null se já comprado ou não houver) */
function mandatoryItem(){
  const id=SHOP_ORDER[(G.nextPhase||2)-2];
  return (id && !G.unlocked.includes(id)) ? id : null;
}
function itemPrice(it){
  let p = it.type==="up" ? it.price*(G.up[it.id]+1) : it.price;
  if(it.type==="emp" && G.giga) p=EMP_PRICE_GIGA;   // preço fixo no giga
  if(it.id===mandatoryItem()) p=Math.min(p,Math.max(0,G.money));   // garantia: o obrigatório nunca fica fora do alcance
  return p;
}
/* devolve o texto do bloqueio ("" se pode comprar) */
function shopLock(it,owned){
  if(owned) return "";
  const m=mandatoryItem();
  if(it.id===m) return "";
  if(m) return "🔒 Compre o obrigatório";
  if((it.id==="empspd"||it.id==="empck") && !G.emp.hired) return "🔒 Contrate o ajudante";
  if((it.type==="ing"||it.type==="drink") && !(it.id==="milkshake" && G.unlocked.includes("suco"))) return "🔒 Em outra fase";
  return "";
}
function renderShop(){
  $("shop-avail").textContent="$"+G.money;
  const m=mandatoryItem();
  const grid=$("shop-grid"); grid.innerHTML="";
  SHOP.forEach(it=>{
    const lv=itemLevel(it), max=it.type==="up"?it.max:(it.type==="emp"&&G.giga?5:1), owned=lv>=max, price=itemPrice(it);
    const isMand=(it.id===m), lock=shopLock(it,owned);
    const card=document.createElement("div"); card.className="shop-card"+(owned?" owned":"")+(lock?" locked":"")+(isMand?" mandatory":"");
    let tag=it.type==="ing"?"INGREDIENTE":(it.type==="drink"?"BEBIDA":it.type==="emp"?(G.giga?"EQUIPE "+lv+"/5":"FUNCIONÁRIO"):"MELHORIA "+lv+"/"+max);
    if(isMand) tag="⚠ OBRIGATÓRIO";
    card.innerHTML="<div class='shop-tag'>"+tag+"</div><div class='se'>"+it.emoji+"</div><div class='sn'>"+it.name+"</div><div class='sd'>"+((it.type==="emp"&&G.giga)?"Até 5! $"+EMP_PRICE_GIGA+" cada • $"+EMP_WAGE_GIGA+"/min cada":it.desc)+"</div>";
    const b=document.createElement("button"); b.className="btn"+(owned?" green":"");
    if(lock){ b.textContent=lock; b.disabled=true; }
    else if(it.type==="emp"){ b.textContent=owned?(G.giga?"Demitir 1":"Demitir"):"Contratar $"+price; b.disabled=!owned&&G.money<price; if(owned) b.className="btn dark"; }
    else { b.textContent=owned?(it.type==="up"?"✓ Máximo":"✓ Comprado"):"Comprar $"+price; b.disabled=owned||G.money<price; }
    b.addEventListener("click",()=>buyItem(it));
    card.appendChild(b); grid.appendChild(card);
  });
  $("btn-start-phase").disabled=!!m;
  if(typeof fitShop==="function") fitShop();
}
function buyItem(it){
  if(shopLock(it,itemLevel(it)>=(it.type==="up"?it.max:1))) return;
  if(it.type==="emp" && G.giga && G.emp.n>=5){ G.emp.n--; G.emp.hired=G.emp.n>0; SFX.click(); announce("Um ajudante foi demitido.",PR.RESULT); renderShop(); return; }
  if(it.type==="emp" && !G.giga && G.emp.hired){ G.emp.hired=false; G.emp.n=0; G.emp.acc=0; SFX.click(); announce("Ajudante demitido.",PR.RESULT); renderShop(); return; }
  const price=itemPrice(it); if(G.money<price) return;
  G.money-=price;
  if(it.type==="emp"){ G.emp.n=(G.giga?(G.emp.n||0):0)+1; G.emp.hired=true; G.emp.acc=G.giga?G.emp.acc:0; } else if(it.type==="up") G.up[it.id]++; else G.unlocked.push(it.id);
  SFX.buy(); announce(it.name+" comprado. Restam "+G.money+" dólares.",PR.RESULT);
  achEvent(it.type==="emp"?"hire":(it.type==="up"?"upgrade":"buy"));
  renderShop();
}
function openShop(nextPhase){
  G.state="SHOP"; G.nextPhase=nextPhase;
  hideAllOverlays();
  $("shop-title").textContent="LOJA — PREPARE-SE PARA A FASE "+nextPhase;
  $("btn-start-phase").textContent="Iniciar Fase "+nextPhase+" ▶";
  renderShop();
  const mi=SHOP.find(s=>s.id===mandatoryItem());
  announceSeq(["Loja. Você tem "+G.money+" dólares.",
    mi ? "Compra obrigatória desta fase: "+mi.name+". Depois dela, as melhorias ficam liberadas e são opcionais." : "Melhorias são opcionais.",
    "Pressione Iniciar Fase quando estiver pronto."],PR.ORDER);
  showScreen("shop");
  fitShop();
}
/* encolhe o painel da loja para caber inteiro na tela (sem rolagem) */
function fitShop(){
  const panel=$("shop-panel"), stage=$("stage");
  if(!panel||!stage||G.state!=="SHOP") return;
  panel.style.transform="";
  const pw=panel.offsetWidth, ph=panel.offsetHeight;
  const k=Math.min(1,(stage.clientWidth-16)/pw,(stage.clientHeight-16)/ph);
  panel.style.transform = k<1 ? "scale("+k.toFixed(3)+")" : "";
}
window.addEventListener("resize",fitShop);
$("btn-start-phase").addEventListener("click",()=>{ if(mandatoryItem()) return; SFX.click(); startPhase(G.nextPhase); });

/* =========================================================
/* =========================================================
   KITCHEN
========================================================= */
let pizzaState = {};
let preparedPizza = null; // Guarda a pizza montada para ser conferida na hora da entrega
/* ===== MODO DETALHADO: massa -> ingredientes em ordem -> forno -> corte ===== */
const DOUGH_N=6, CUT_N=3, BAKE_MS=5000, ING_RANK={molho:0,queijo:1,calabresa:2,azeitona:2};
const DK={step:"massa",dough:0,cuts:0,bake:0,messy:false,rank:-1,q:null,timer:null,last:0,tier:-1,anim:false};
/* ----- forno em pixel art (desenhado em tela pequena e ampliada sem suavizar) ----- */
const OVW=90, OVH=88, OV_CX=45, OV_TOP=26, OV_BOT=78, OV_R=26;
function ovHoleHW(y,grow){ if(y<OV_TOP-grow||y>OV_BOT+grow) return -1; const r=OV_R+grow, cy=OV_TOP+OV_R; return y<cy ? Math.floor(Math.sqrt(Math.max(0,r*r-(cy-y)*(cy-y)))) : r; }
function ovBodyHW(y){ return y<44 ? Math.floor(Math.sqrt(Math.max(0,44*44-(44-y)*(44-y)))) : 44; }
let OV_BODY=null, OV_PEELDONE=false;
function ovBuildBody(){
  const c=mkCanvas(OVW,OVH), g=c.getContext("2d"), BR=["#8a4b2f","#a45b36","#76402a"], MORT="#3b1d10", INK="#1a0f08";
  const inside=(x,y)=>y>=1&&y<OVH-1&&Math.abs(x-OV_CX+.5)<=ovBodyHW(y)-(y<44?0:0);
  for(let y=1;y<OVH-1;y++){
    const hw=ovBodyHW(y);
    for(let x=OV_CX-hw;x<OV_CX+hw;x++){
      const r=Math.floor(y/5), off=(r%2)*4, bx=Math.floor((x+off)/9);
      let col;
      if(y%5===4 || (x+off)%9===8) col=MORT;
      else col=BR[(bx*7+r*3)%3];
      if(y>=OVH-7) col=((x+y)%5===0)?"#5a4a3e":"#46382e";   // base de pedra
      if(!inside(x-1,y)||!inside(x+1,y)||!inside(x,y-1)||!inside(x,y+1)) col=INK;
      R(g,x,y,1,1,col);
    }
  }
  for(let y=6;y<40;y++){ const x=OV_CX-ovBodyHW(y)+3; if(inside(x,y)&&y%5!==4) R(g,x,y,1,1,"#c47a48"); }   // brilho do tijolo
  R(g,OV_CX-4,3,8,2,"#c47a48"); R(g,OV_CX-3,5,6,1,MORT);                                                   // pedra-chave
  return c;
}
function ovDrawBack(fr){
  const g=$("oven-back").getContext("2d"); g.imageSmoothingEnabled=false;
  if(!OV_BODY) OV_BODY=ovBuildBody();
  g.clearRect(0,0,OVW,OVH); g.drawImage(OV_BODY,0,0);
  const BANDS=["#ffb02e","#f76707","#d9480f","#a63408","#6e2006","#3d1004"];
  for(let y=OV_TOP;y<=OV_BOT;y++){
    const hw=ovHoleHW(y,0), b=OV_BOT-y;
    for(let x=OV_CX-hw;x<OV_CX+hw;x++){
      const i=Math.min(5,Math.floor((b+(((x+y)&1)?3:0))/9));
      R(g,x,y,1,1,BANDS[i]);
    }
  }
  // chamas: colunas de 2 pixels que mudam de altura em passos (frames), como no resto do jogo
  for(let x=OV_CX-OV_R+1;x<OV_CX+OV_R-1;x+=2){
    const h=7+Math.round((Math.sin(fr*1.3+x*.7)+1)*3.2+(Math.sin(fr*2.1+x*1.9)+1)*1.8);
    R(g,x,OV_BOT-h+1,2,h,"#e8590c"); R(g,x,OV_BOT-Math.round(h*.72)+1,2,Math.round(h*.72),"#ff922b");
    R(g,x,OV_BOT-Math.round(h*.45)+1,2,Math.round(h*.45),"#ffd43b"); R(g,x,OV_BOT-Math.round(h*.2)+1,2,Math.max(1,Math.round(h*.2)),"#fff3bf");
  }
  for(let i=0;i<5;i++){   // faíscas subindo
    const sx=OV_CX-20+((i*37+fr*5)%40), sy=OV_BOT-16-((fr*3+i*13)%26);
    if(ovHoleHW(sy,-1)>=Math.abs(sx-OV_CX)) R(g,sx,sy,1,1,i%2?"#ffe066":"#ff922b");
  }
  // lenha no fundo
  R(g,OV_CX-14,OV_BOT-1,12,3,"#3b1d10"); R(g,OV_CX+2,OV_BOT-1,12,3,"#4a2a16");
}
function ovDrawFront(){
  const g=$("oven-front").getContext("2d"); g.imageSmoothingEnabled=false;
  g.clearRect(0,0,OVW,OVH);
  // aro de aço em volta da boca do forno
  for(let y=OV_TOP-3;y<=OV_BOT+3;y++){
    const o=ovHoleHW(y,3), n=ovHoleHW(y,0);
    for(let x=OV_CX-o;x<OV_CX+o;x++){
      if(n>=0 && x>=OV_CX-n && x<OV_CX+n) continue;
      R(g,x,y,1,1,(y<OV_TOP+8&&(x+y)%3===0)?"#c3c9d1":((x+y)%4===0?"#6b727c":"#8b929c"));
    }
  }
  // porta de vidro descendo
  const pr=Math.round(OV.door*12)/12;
  if(pr>0){
    const yEnd=OV_TOP+Math.floor(pr*(OV_BOT-OV_TOP+1));
    for(let y=OV_TOP;y<yEnd;y++){
      const hw=ovHoleHW(y,0);
      for(let x=OV_CX-hw;x<OV_CX+hw;x++){
        const bar=y>=yEnd-3;
        if(bar){ R(g,x,y,1,1,y===yEnd-3?"#b4bac2":"#4b5058"); continue; }
        if((x+y)%2===0) R(g,x,y,1,1,"rgba(20,10,5,.55)");
        const d=(x-y+200)%16; if((d===0||d===1)&&y<OV_TOP+36) R(g,x,y,1,1,"rgba(255,255,255,.5)");
      }
    }
    if(yEnd-OV_TOP>6){ R(g,OV_CX-5,yEnd-2,10,2,"#2a2f35"); R(g,OV_CX-4,yEnd-3,8,1,"#ffd43b"); }
  }
}
function ovDrawPeel(){
  if(OV_PEELDONE) return; OV_PEELDONE=true;
  const g=$("oven-peel").getContext("2d"), INK="#4a2e14";
  for(let y=0;y<130;y++) for(let x=0;x<80;x++){
    const dx=x-39.5, dy=y-40, d=Math.sqrt(dx*dx+dy*dy);
    if(d<=38.5){ R(g,x,y,1,1, d>=36.5?INK : (y%7===0?"#c9954f":"#dcab66")); }
    else if(y>=76&&y<=127&&x>=35&&x<=44){ const edge=(x===35||x===44||y===127); R(g,x,y,1,1, edge?INK:((x+y)%6===0?"#a67742":"#b98a52")); }
  }
}
function ovFrame(now){
  OV.raf=requestAnimationFrame(ovFrame);
  const dt=Math.min(100,now-(OV.lastT||now)); OV.lastT=now;
  if(OV.door<OV.doorT) OV.door=Math.min(OV.doorT,OV.door+dt/350); else if(OV.door>OV.doorT) OV.door=Math.max(OV.doorT,OV.door-dt/350);
  const fr=Math.floor(now/120), dk=Math.round(OV.door*12);
  if(fr!==OV.fr){ OV.fr=fr; ovDrawBack(fr); }
  if(dk!==OV.dk){ OV.dk=dk; ovDrawFront(); }
}
const OV={t:[],out:false,door:0,doorT:0,raf:0,fr:-1,dk:-1,lastT:0}, OV_REDUCE=!!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
const ovD=ms=>OV_REDUCE?60:ms;
function hideOven(){
  OV.t.forEach(clearTimeout); OV.t=[]; OV.out=false; DK.anim=false;
  if(OV.raf){ cancelAnimationFrame(OV.raf); OV.raf=0; }
  OV.door=0; OV.doorT=0; OV.fr=-1; OV.dk=-1;
  const cv=$("pizza-canvas"); if(cv) cv.classList.remove("pizzain","pizzaout");
  ["oven-fx","oven-glass"].forEach(id=>{ const e=$(id); if(e) e.classList.remove("show","fade"); });
  const pl=$("oven-peel"); if(pl) pl.className="";
}
function ovenIn(){   // a pá leva a pizza para dentro do forno e a porta de vidro fecha
  hideOven();
  DK.anim=true; ovDrawPeel();
  const cv=$("pizza-canvas"), peel=$("oven-peel");
  $("oven-fx").classList.add("show"); $("oven-glass").classList.add("show");
  OV.lastT=0; OV.raf=requestAnimationFrame(ovFrame);
  peel.className="show peel-in"; cv.classList.add("pizzain");
  OV.t.push(setTimeout(()=>{ peel.className="show peel-away"; }, ovD(900)));
  OV.t.push(setTimeout(()=>{ OV.doorT=1; SFX.click(); }, ovD(1050)));
  OV.t.push(setTimeout(()=>{ peel.className=""; DK.anim=false; DK.last=performance.now(); }, ovD(1500)));
}
function ovenOut(){  // abre a porta e a pizza sai do forno
  OV.t.forEach(clearTimeout); OV.t=[]; DK.anim=false; OV.out=true;
  const cv=$("pizza-canvas");
  OV.doorT=0;
  OV.t.push(setTimeout(()=>{   // a pizza sai sobre a pá, e o forno some aos poucos para não se misturar com a pizza
    ovDrawPeel(); $("oven-peel").className="show peel-out";
    cv.classList.remove("pizzain"); cv.classList.add("pizzaout");
    $("oven-fx").classList.add("fade"); $("oven-glass").classList.add("fade");
  }, ovD(350)));
  OV.t.push(setTimeout(()=>{ $("oven-peel").className="show peel-off"; }, ovD(700)));
  OV.t.push(setTimeout(()=>{ hideOven(); }, ovD(1050)));
}
function detailReset(){
  if(DK.timer){ clearInterval(DK.timer); DK.timer=null; }
  Object.assign(DK,{step:"massa",dough:0,cuts:0,bake:0,messy:false,rank:-1,q:null,last:0,tier:-1});
  hideOven();
  detailUI();
}
function bakeTier(p){   // faixas do forno
  if(p<40) return {t:0,label:"Crua",bonus:0};
  if(p<55) return {t:1,label:"Malpassada",bonus:-2};
  if(p<68) return {t:2,label:"Boa",bonus:0};
  if(p<82) return {t:3,label:"Perfeita",bonus:5};
  return {t:4,label:"Dourada demais",bonus:-1};
}
function detailUI(){
  const on=!!G.detail, panel=$("detail-panel"); if(!panel) return;
  panel.style.display=on?"block":"none";
  const cv=$("pizza-canvas"), bar=$("dt-bar"), fill=$("dt-fill"), mark=$("dt-mark"), btn=$("btn-pronto");
  $("bancada").classList.toggle("baking", on && DK.step==="forno");
  if(!on || (DK.step!=="forno" && !OV.out)) hideOven();
  if(!on){ cv.style.transform=""; cv.style.filter=""; btn.textContent="✔ PRONTO!"; document.querySelectorAll("#ing-col .ing-btn").forEach(b=>b.disabled=false); return; }
  const txt={massa:"Passo 1 de 4 — Abra a massa", montar:"Passo 2 de 4 — Monte: molho, queijo, depois coberturas", forno:"Passo 3 de 4 — No forno! Tire no ponto", corte:"Passo 4 de 4 — Corte a pizza"}[DK.step];
  $("dt-step").textContent=txt;
  bar.classList.toggle("oven", DK.step==="forno");
  bar.style.display=(DK.step==="montar")?"none":"block";
  if(DK.step==="massa"){ fill.style.width=(DK.dough/DOUGH_N*100)+"%"; btn.textContent="🥖 ABRIR MASSA ("+DK.dough+"/"+DOUGH_N+")"; $("dt-info").textContent="Aperte o botão (Enter ou Espaço) "+DOUGH_N+" vezes."; }
  else if(DK.step==="montar"){ btn.textContent="🔥 ASSAR NO FORNO"; $("dt-info").textContent=DK.messy?"⚠ Ingredientes fora de ordem: a pizza vai pagar menos.":"Dica: molho primeiro, queijo depois, coberturas por último."; }
  else if(DK.step==="forno"){ btn.textContent="🧤 TIRAR DO FORNO"; fill.style.width="100%"; mark.style.left=Math.min(100,DK.bake)+"%"; }
  else if(DK.step==="corte"){ fill.style.width=(DK.cuts/CUT_N*100)+"%"; btn.textContent="🔪 CORTAR ("+DK.cuts+"/"+CUT_N+")"; $("dt-info").textContent="Pizza "+(DK.q?DK.q.label.toLowerCase():"")+"! Corte em fatias."; }
  // massa que cresce, cor de assadura
  cv.style.transform=(DK.step==="massa")?"scale("+(0.45+0.55*DK.dough/DOUGH_N).toFixed(2)+")":"";
  const p=(DK.step==="forno"||DK.step==="corte")?DK.bake:0;
  cv.style.filter=p<=0?"":p<40?"brightness(1.12) saturate(.7)":p<68?"none":p<82?"saturate(1.25) brightness(.95)":p<100?"brightness(.78) sepia(.35)":"brightness(.3)";
  const lock=(DK.step!=="montar"&&DK.step!=="massa-never");
  document.querySelectorAll("#ing-col .ing-btn:not(.drink)").forEach(b=>b.disabled=lock);
}
function bakeTick(){
  const now=performance.now(), dt=now-DK.last; DK.last=now;
  if(DK.step!=="forno") return;
  if(G.paused || G.state!=="KITCHEN" || DK.anim) return;
  DK.bake=Math.min(100.0001, DK.bake+dt/BAKE_MS*100);
  const ti=bakeTier(DK.bake).t;
  if(ti!==DK.tier){
    DK.tier=ti;
    const say={1:"Já pode tirar, mas está malpassada.",2:"Está boa. Quase no ponto.",3:"No ponto perfeito! Tire agora!",4:"Passando do ponto! Tire logo!"}[ti];
    if(say) announce(say, PR.RESULT); if(ti>=1&&ti<=3) SFX.place();
  }
  if(DK.bake>=100){   // queimou
    clearInterval(DK.timer); DK.timer=null;
    SFX.deliverWrong(); achEvent("burnt");
    showMessage("🔥 A pizza queimou! Refaça a pizza.", 2200, true, null, "err");
    announceSeq(["A pizza queimou!","Jogue fora e refaça: comece abrindo a massa de novo."], PR.RESULT);
    clearPizza(); document.querySelectorAll("#ing-col .ing-btn").forEach(b=>b.classList.remove("active-ing"));
    return;
  }
  detailUI();
  $("dt-info").textContent=bakeTier(DK.bake).label+(DK.bake<40?" — ainda não dá para tirar":"");
}
function detailAction(){
  const btn=$("btn-pronto");
  if(DK.step==="massa"){
    DK.dough++; SFX.place();
    if(DK.dough>=DOUGH_N){ DK.step="montar"; announceSeq(["Massa pronta!","Agora coloque os ingredientes: molho primeiro, depois queijo e as coberturas. Depois aperte Assar no forno."], PR.RESULT); }
    else announce("Massa "+DK.dough+" de "+DOUGH_N+".", PR.INGREDIENT, true);
    detailUI(); return;
  }
  if(DK.step==="montar"){
    if(!G.currentOrder){ showMessage("Nenhum pedido ativo! Volte e atenda um cliente.",1800); return; }
    if(!PIZZA_KEYS.some(k=>pizzaState[k])){ showMessage("Coloque ingredientes antes de assar.",1600); announce("Coloque ingredientes antes de assar.", PR.RESULT); return; }
    DK.step="forno"; DK.bake=0; DK.tier=-1; DK.last=performance.now(); SFX.ready();
    ovenIn();
    DK.timer=setInterval(bakeTick,50);
    announceSeq(["A pizza está no forno.","Quando eu avisar que está no ponto perfeito, aperte Tirar do forno."], PR.RESULT);
    detailUI(); return;
  }
  if(DK.step==="forno"){
    if(DK.bake<40){ showMessage("Ainda está crua! Espere mais um pouco.",1200,true,null,"err"); announce("Ainda está crua. Espere.", PR.RESULT); return; }
    clearInterval(DK.timer); DK.timer=null;
    const t=bakeTier(DK.bake); let bonus=t.bonus-(DK.messy?2:0);
    DK.q={label:t.label,bonus:bonus,t:t.t,messy:DK.messy}; DK.step="corte"; SFX.ready();
    ovenOut();
    if(t.t===3){ achEvent("bakePerfect"); }
    announceSeq(["Pizza "+t.label.toLowerCase()+(DK.messy?", mas com ingredientes fora de ordem":"")+".","Agora corte a pizza: aperte o botão "+CUT_N+" vezes."], PR.RESULT);
    detailUI(); return;
  }
  if(DK.step==="corte"){
    DK.cuts++; SFX.place(); drawPizza(); detailUI();
    if(DK.cuts>=CUT_N){ finishPizza(); }
    return;
  }
}
function clearPizza(){ pizzaState={}; ALL_KEYS.forEach(k=>pizzaState[k]=false); detailReset(); drawPizza(); }

function buildIngredientButtons(){
  const col=$("ing-col");
  col.innerHTML="<h4 style='margin-top:0;color:var(--red-dark);'>INGREDIENTES</h4>";
  const mk=(key)=>{
    const info=ING_INFO[key];
    const btn=document.createElement("button");
    btn.className="ing-btn"+(info.drink?" drink":"");
    btn.innerHTML="<span style='font-size:20px;'>"+info.emoji+"</span> "+info.label;
    btn.addEventListener("click",()=>{
      if(info.drink){
        const was=pizzaState[key];
        DRINK_KEYS.forEach(k=>pizzaState[k]=false);
        col.querySelectorAll(".ing-btn.drink").forEach(b=>b.classList.remove("active-ing"));
        if(!was){ pizzaState[key]=true; btn.classList.add("active-ing"); }
        SFX.place(); drawPizza();
        announce(was?"Bebida removida.":"Você adicionou "+info.label.toLowerCase()+".",PR.INGREDIENT);
        return;
      }
      if(pizzaState[key]){ announce("Este ingrediente já foi adicionado.",PR.INGREDIENT); return; }
      SFX.place(); pizzaState[key]=true; btn.classList.add("active-ing");
      if(G.detail && ING_RANK[key]!==undefined){ if(ING_RANK[key]<DK.rank){ DK.messy=true; } DK.rank=Math.max(DK.rank,ING_RANK[key]); detailUI(); }
      drawPizza();
      const inOrder=!!(G.currentOrder && G.currentOrder[key]);
      let msg="Você adicionou "+info.label.toLowerCase()+".";
      if(G.currentOrder && !inOrder) msg+=" Atenção: este ingrediente não faz parte do pedido.";
      if(G.detail && DK.messy) msg+=" Fora de ordem: a pizza vai pagar menos.";
      announce(msg,PR.INGREDIENT);
    });
    col.appendChild(btn);
  };
  G.unlocked.filter(k=>!ING_INFO[k].drink).forEach(mk);
  col.insertAdjacentHTML("beforeend","<h4 style='color:var(--blue);'>BEBIDAS</h4>");
  G.unlocked.filter(k=>ING_INFO[k].drink).forEach(mk);
}

function drawPizza(){
  pctx.clearRect(0,0,280,280);
  pctx.imageSmoothingEnabled=false;
  pctx.drawImage(makePizzaCanvas(pizzaState,84,true),0,0,280,280);
  // copo da bebida escolhida, ao lado da tábua (canto inferior direito)
  const drinkKey=DRINK_KEYS.find(k=>pizzaState[k]);
  if(drinkKey){
    const u=9, dx=280-7*u-4, dy=280-7*u-4;
    pctx.fillStyle="rgba(26,15,8,0.28)"; pctx.fillRect(dx+4,dy+7*u-2,7*u-8,6);   // sombra no balcão
    cuIcon(pctx,drinkKey,dx,dy,u);
  }
  if(G.detail && DK.cuts>0){   // linhas de corte
    pctx.save(); pctx.strokeStyle="rgba(40,20,8,.75)"; pctx.lineWidth=3; pctx.lineCap="round";
    const cx=140, cy=140, r=118, ang=[Math.PI/2,Math.PI/6,-Math.PI/6];
    for(let i=0;i<Math.min(DK.cuts,3);i++){ const a=ang[i]; pctx.beginPath(); pctx.moveTo(cx-Math.cos(a)*r,cy-Math.sin(a)*r); pctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r); pctx.stroke(); }
    pctx.restore();
  }
  updateOrderChecklist();
}

function updateOrderChecklist(){
  const box = $("order-checklist");
  if(!G.currentOrder){ box.innerHTML="<p style='font-size:13px;color:#888;'>Nenhum pedido ativo.</p>"; return; }
  box.innerHTML="";
  Object.keys(G.currentOrder).forEach(key=>{
    if(!G.unlocked.includes(key) && !G.currentOrder[key]) return;
    const want = G.currentOrder[key];
    if(!want && !G.unlocked.includes(key)) return;
    const have = pizzaState[key];
    const div = document.createElement("div");
    const info = ING_INFO[key];
    let cls = "order-check " + (want ? (have?"ok":"no") : (have?"no":"ok"));
    let mark = want ? (have? "✓":"✗") : (have? "⚠":"—");
    div.className = cls;
    div.textContent = mark+" "+info.emoji+" "+info.label;
    box.appendChild(div);
  });
}

function enterKitchen(){
  G.state="KITCHEN";
  resetKeys();
  hud.style.display="none";
  kitchenUI.classList.add("active");
  clearPizza();
  buildIngredientButtons();
  updateOrderChecklist();
  detailUI();
  if(G.detail){ const b=$("btn-pronto"); try{ b.focus({preventScroll:true}); }catch(e){} }

  const ingList = G.unlocked.map(k=>ING_INFO[k].label.toLowerCase()).join(" e ");
  announceSeq([
    "Você chegou à cozinha. Agora você está na área de montagem da pizza.",
    "O botão Voltar para Atendimento está na parte superior esquerda da tela.",
    "Os ingredientes estão disponíveis no lado esquerdo da tela. Ingredientes disponíveis: "+ingList+".",
    "Selecione os ingredientes necessários para preparar o pedido.",
    "Os controles para limpar a pizza estão na parte inferior da bancada, junto do botão Pronto.",
    "Memorize o pedido: "+spokenOrder(G.currentOrder)+". Pressione R a qualquer momento para ouvir o pedido novamente."
  ].concat(G.detail?["Modo detalhado. Aqui na cozinha o tempo passa três vezes mais devagar. Primeiro abra a massa: o botão grande no centro, aperte seis vezes. Depois monte, asse e corte."]:[]), PR.ORDER);
}

function exitKitchen(carryingNow, alreadyAnnounced){
  if(DK.timer){ clearInterval(DK.timer); DK.timer=null; }
  kitchenUI.classList.remove("active");
  hud.style.display="flex";
  G.state="PLAYING";
  G.keys.up=G.keys.down=G.keys.left=G.keys.right=false;
  player.x = kitchenDoorZone.x - (G.hard ? 46 : 110);
  player.y = kitchenDoorZone.y + 30;
  player.dir = "left";
  doorLocked = true;
  if(alreadyAnnounced) return;
  if(carryingNow){
    announce("Você está carregando uma pizza. Caminhe até a mesa do cliente que fez o pedido.", PR.INTERACTION);
  } else {
    announce("Você voltou para a área de atendimento.", PR.INTERACTION);
  }
}
let doorLocked = false;

$("btn-back-service").addEventListener("click",()=>{
  SFX.click();
  announce("Voltando para a área de atendimento.", PR.INTERACTION);
  exitKitchen(G.carryingPizza);
});

$("btn-descartar").addEventListener("click",()=>{
  SFX.click();
  const keepDough=(G.detail && DK.step==="montar");
  clearPizza();
  if(keepDough){ DK.dough=DOUGH_N; DK.step="montar"; detailUI(); }
  document.querySelectorAll(".ing-btn").forEach(b=>b.classList.remove("active-ing"));
  announce("Pizza limpa. Você pode começar novamente.", PR.INGREDIENT);
});

$("btn-pronto").addEventListener("click",()=>{ if(G.detail) detailAction(); else finishPizza(); });
function finishPizza(){
  if(!G.currentOrder){ showMessage("Nenhum pedido ativo! Volte e atenda um cliente.",1800); return; }
  // Salva a pizza montada (mesmo que esteja errada) para ser conferida somente na entrega ao cliente
  preparedPizza = Object.assign({}, pizzaState);
  if(G.detail && DK.q) preparedPizza.__q=Object.assign({}, DK.q);
  SFX.ready();
  showMessage("Pizza pronta! Leve até a mesa do cliente.", 1300, true, null, "ok");
  G.carryingPizza = true;
  announceSeq(["Pizza pronta para entrega.", "Você está segurando a pizza.", "Agora leve a pizza até a mesa do cliente para entregar."], PR.RESULT);
  exitKitchen(true, true);
}

/* =========================================================
   INTERACTION (customer / kitchen door)
========================================================= */
function playerRect(){ return {x:player.x, y:player.y, w:player.w, h:player.h}; }

// cliente sentado, esperando para fazer o pedido, cuja mesa está perto do jogador
function nearCustomer(){
  const pr=playerRect(), pcx=player.x+player.w/2, pcy=player.y+player.h/2;
  let best=null, bd=1e9;
  CUST.list.forEach(c=>{
    if(c.state!=="waiting" || c.emp || !rectsOverlap(pr, TABLE_ZONES[c.seat.ti])) return;
    const d=Math.hypot(c.x-pcx,c.y-pcy);
    if(d<bd){ bd=d; best=c; }       // em grupo, atende o cliente mais perto
  });
  return best;
}
// mesa do cliente que está esperando a pizza que o jogador está carregando
function nearOrderTable(){
  const c=CUST.orderCust();
  return (c && rectsOverlap(playerRect(), TABLE_ZONES[c.seat.ti])) ? c : null;
}
// mesa com dinheiro pronto para pegar, perto do jogador (-1 = nenhuma)
function nearMoneyTable(){
  for(let i=0;i<TABLE_LIST.length;i++){
    const pad=16*(G.up.magnet||0), pr=playerRect();
    const r={x:pr.x-pad,y:pr.y-pad,w:pr.w+pad*2,h:pr.h+pad*2};
    if(CUST.moneyReady(i) && rectsOverlap(r, TABLE_ZONES[i])) return i;
  }
  return -1;
}
function nearKitchenDoor(){
  return rectsOverlap(playerRect(), kitchenDoorZone);
}

function tryInteract(){
  if(G.state!=="PLAYING") return;
  const c=nearCustomer();
  if(!c) return;
  if(G.currentOrder || G.carryingPizza){
    showMessage("Termine o pedido atual antes de atender outro cliente.", 1600);
    return;
  }
  G.currentOrder = generateOrder();
  CUST.takeOrder(c, G.currentOrder); c.pay=calcPay(G.currentOrder);
  SFX.order();
  showOrderBanner();
  announceSeq([
    "Pedido recebido.",
    "O cliente da "+TABLE_NAMES[c.seat.ti]+" pediu uma pizza com "+spokenOrder(G.currentOrder)+".",
    "Memorize o pedido. Você deverá preparar exatamente esses ingredientes. Pressione R a qualquer momento para ouvir o pedido novamente.",
    "Agora vá até a cozinha. A entrada fica no canto inferior direito da tela."
  ], PR.ORDER);
}
function spokenOrder(order){
  const parts=[];
  Object.keys(order).forEach(k=>{ if(order[k]) parts.push(ING_INFO[k].label.toLowerCase()); });
  return parts.join(" e ");
}

function togglePause(){
  if(G.state!=="PLAYING" && G.state!=="KITCHEN") return;
  G.paused = !G.paused;
  $("pause-overlay").classList.toggle("show", G.paused);
  if(G.paused){
    G.keys.up=G.keys.down=G.keys.left=G.keys.right=false;
  }
}

function tableCenter(ti){ const t=TABLE_LIST[ti]; return {cx:t.x+TABLE_W/2, cy:t.y+TABLE_H/2}; }
function currentGuidanceTarget(){
  if(G.carryingPizza){
    const oc=CUST.orderCust();
    if(oc){
      const ti=oc.seat.ti, tc=tableCenter(ti);
      return { name:"cliente da "+TABLE_NAMES[ti], cx:tc.cx, cy:tc.cy,
        arrival:"Você chegou perto da "+TABLE_NAMES[ti]+". A entrega acontece automaticamente." };
    }
  }
  if(G.currentOrder){
    return { name:"entrada da cozinha", cx:kitchenDoorZone.x+kitchenDoorZone.w/2, cy:kitchenDoorZone.y+kitchenDoorZone.h/2,
      arrival:"Você chegou na entrada da cozinha." };
  }
  // sem pedido em andamento: o alvo é a mesa mais próxima com cliente esperando ou com dinheiro
  const pcx=player.x+player.w/2, pcy=player.y+player.h/2;
  let best=null, bd=1e9;
  const consider=(ti,kind)=>{
    const tc=tableCenter(ti), d=Math.hypot(tc.cx-pcx,tc.cy-pcy);
    if(d<bd){ bd=d; best={ti:ti,kind:kind,tc:tc}; }
  };
  CUST.list.forEach(c=>{ if(c.state==="waiting") consider(c.seat.ti,"order"); });
  CUST.tables.forEach((s,ti)=>{ if(CUST.moneyReady(ti)) consider(ti,"money"); });
  if(best){
    return best.kind==="order"
      ? { name:"cliente da "+TABLE_NAMES[best.ti], cx:best.tc.cx, cy:best.tc.cy,
          arrival:"Você está perto da "+TABLE_NAMES[best.ti]+". Pressione E para atender o cliente." }
      : { name:"dinheiro na "+TABLE_NAMES[best.ti], cx:best.tc.cx, cy:best.tc.cy,
          arrival:"Você está perto do dinheiro da "+TABLE_NAMES[best.ti]+". Ele é recolhido automaticamente." };
  }
  return { idle:true, name:"", cx:0, cy:0,
    arrival:"Aguarde. Um cliente está entrando para sentar em uma mesa vazia." };
}
function directionPhrase(dx,dy){
  const t=14, parts=[];
  if(dy<-t) parts.push("para cima"); else if(dy>t) parts.push("para baixo");
  if(dx<-t) parts.push("para a esquerda"); else if(dx>t) parts.push("para a direita");
  return parts;
}
function narratorGuidanceTick(){
  if(!G.a11y.narrator) return;
  if(G.state!=="PLAYING" || G.paused) return;
  const target = currentGuidanceTarget();
  if(target.idle){ announce(target.arrival, PR.GUIDANCE, true); return; }
  const pcx = player.x+player.w/2, pcy = player.y+player.h/2;
  const dirs = directionPhrase(target.cx-pcx, target.cy-pcy);
  const text = dirs.length===0 ? target.arrival : ("Objetivo: "+target.name+". Ande "+dirs.join(" e ")+".");
  announce(text, PR.GUIDANCE, true);
}
setInterval(narratorGuidanceTick, 7000);

function showOrderBanner(){
  const b = $("banner");
  b.innerHTML = "Faça o seguinte pedido:<div class='order-line'>"+orderLabel(G.currentOrder)+"</div>";
  b.classList.add("show");
}
function hideOrderBanner(){ $("banner").classList.remove("show"); }

/* =========================================================
   MAIN LOOP
========================================================= */
let walkFrame=0;
let stepSoundCooldown=0;
function updatePlayer(){
  if(G.state!=="PLAYING") return;
  if(G.paused) return;
  let dx=0, dy=0;
  if(G.keys.up||PizzaEntrada.ativo("up")) dy-=player.speed;
  if(G.keys.down||PizzaEntrada.ativo("down")) dy+=player.speed;
  if(G.keys.left||PizzaEntrada.ativo("left")){ dx-=player.speed; player.dir="left"; }
  if(G.keys.right||PizzaEntrada.ativo("right")){ dx+=player.speed; player.dir="right"; }
  if(dx!==0 && dy!==0){ dx*=Math.SQRT1_2; dy*=Math.SQRT1_2; }
  if(dy<0) player.dir="up"; else if(dy>0 && dx===0) player.dir="down";
  player.walking = (dx!==0||dy!==0);
  if(player.walking){
    walkFrame+=0.25;
    if(stepSoundCooldown<=0){
      SFX.step();
      stepSoundCooldown = 14;
    } else {
      stepSoundCooldown--;
    }
  } else {
    walkFrame=0;
    stepSoundCooldown=0;
  }

  const tryX = {x:player.x+dx, y:player.y, w:player.w, h:player.h};
  const tryY = {x:player.x, y:player.y+dy, w:player.w, h:player.h};
  const bounds = {minX:0,maxX:WORLD.w-player.w,minY:150,maxY:WORLD.h-player.h};

  let blockedX=false, blockedY=false;
  serviceObstacles.forEach(o=>{ if(rectsOverlap(tryX,o)) blockedX=true; });
  serviceObstacles.forEach(o=>{ if(rectsOverlap(tryY,o)) blockedY=true; });

  if(!blockedX) player.x = Math.min(Math.max(tryX.x,bounds.minX),bounds.maxX);
  if(!blockedY) player.y = Math.min(Math.max(tryY.y,bounds.minY),bounds.maxY);

  const hint = $("interact-hint");
  const nearC = nearCustomer();
  if(nearC && !G.currentOrder && !G.carryingPizza){
    hint.style.display="block";
    hint.style.left = (Math.min(Math.max(nearC.x-55,6),WORLD.w-130)/WORLD.w*100)+"%";
    hint.style.top = ((nearC.y-138)/WORLD.h*100)+"%";
    $("btn-e").classList.add("show");
  } else {
    hint.style.display="none";
    $("btn-e").classList.remove("show");
  }

  const moneyTi = nearMoneyTable();
  if(moneyTi>=0) collectMoney(moneyTi);

  if(doorLocked && !nearKitchenDoor()) doorLocked = false;

  if(nearKitchenDoor() && !doorLocked && !G.carryingPizza){
    if(G.currentOrder){
      enterKitchen();
      return;
    } else {
      showMessage("Atenda um cliente antes de ir para a cozinha.", 1400);
      doorLocked = true;
    }
  }

  if(G.carryingPizza && nearOrderTable()){
    deliverPizza();
  }
}

function deliverPizza(){
  const order = G.currentOrder;
  const delivered = preparedPizza || pizzaState;
  const cust = CUST.orderCust();
  const ti = cust ? cust.seat.ti : 0, tb = TABLE_LIST[ti];
  let correct = true;
  if(order){
    Object.keys(order).forEach(key=>{
      if(!!order[key] !== !!delivered[key]) correct = false;
    });
  }

  G.carryingPizza = false;
  preparedPizza = null;
  clearPizza();

  const pq=(G.detail && delivered && delivered.__q) ? delivered.__q : null;
  if(correct){
    if(pq && cust) cust.pay=Math.max(1,(cust.pay||0)+pq.bonus);
    // A pizza certa chegou na mesa: o cliente come e depois deixa o dinheiro (pontos só quando você pegar)
    G.currentOrder = null;
    hideOrderBanner();
    SFX.deliverSuccess();
    CUST.onDelivered(order);
    achEvent("deliver");
    showMessage(pq ? "Pedido certo! Pizza "+pq.label.toLowerCase()+(pq.bonus>0?" (+$"+pq.bonus+")":pq.bonus<0?" ($"+pq.bonus+")":"")+"." : "Pedido certo! O cliente vai comer.", 1800, true, null, "ok");
    announceSeq([
      "Você chegou à "+TABLE_NAMES[ti]+".",
      "Pedido correto entregue!"+(pq?" A pizza estava "+pq.label.toLowerCase()+".":""),
      "O cliente vai comer e deixar o dinheiro na mesa. Quando ele terminar, passe perto da mesa para pegar o dinheiro.",
      "Enquanto isso, você pode atender outro cliente sentado."
    ], PR.DELIVERY);
    satisfiedTimer = 40;
  } else {
    // Pedido errado: perde tentativa na hora da entrega e o mesmo pedido continua ativo para refazer
    SFX.deliverWrong();
    CUST.onWrong();
    achEvent("wrong");
    G.attempts--;
    updateHUD();
    toast("Pedido errado!", tb.x - 6, tb.y - 20, "#ff6b6b", false);
    showMessage("Ops, pedido errado! Volte à cozinha e refaça.", 2000, true, null, "err");
    const lines = [
      "Ops, você entregou o pedido errado!",
      "Uma tentativa foi perdida.",
      "Volte para a cozinha e prepare o pedido corretamente: " + spokenOrder(order) + "."
    ];
    if(G.attempts <= 0){
      lines.push("Suas tentativas acabaram.");
    } else if(G.attempts === 1){
      lines.push("Atenção. Você tem apenas uma tentativa restante.");
    } else {
      lines.push("Restam " + G.attempts + " tentativas.");
    }
    announceSeq(lines, PR.RESULT);
    if(G.attempts <= 0){
      G.currentOrder = null;
      hideOrderBanner();
      setTimeout(()=>onPhaseLose("attempts"), 650);
    }
  }
}

/* pega o dinheiro que o cliente deixou na mesa: é aqui que a pontuação e o dinheiro sobem */
function collectMoney(ti){
  const amt = CUST.collect(ti);
  if(!amt) return;
  const tb = TABLE_LIST[ti], min=PHASES[G.phase].minimumScore;
  const had = G.score>=min;
  G.score += amt; G.money += amt; G.ordersDelivered++;
  achEvent("money");
  achEvent("collect",{drive:!!tb.drive});
  updateHUD();
  SFX.coin();
  toast("+$"+amt, tb.x+8, tb.y-18, "#ffd43b", true);
  const reached = !had && G.score>=min;
  showMessage(reached?"META BATIDA! Continue ganhando para gastar na loja!":"Dinheiro recolhido! +$"+amt, reached?2400:1400, true, null, "ok");
  const lines = ["Você pegou o dinheiro da "+TABLE_NAMES[ti]+".", "Você ganhou "+amt+" dólares.", "Ganhos da fase: "+G.score+"."];
  if(reached) lines.push("Você atingiu a meta! Continue até o tempo acabar para ganhar mais dinheiro para a loja.");
  announceSeq(lines, PR.DELIVERY);
}

let satisfiedTimer=0;

let lastFrameT=0, accT=0;
const STEP_MS=1000/60;
function gameLoop(now){
  requestAnimationFrame(gameLoop);
  now = now||performance.now();
  if(!lastFrameT) lastFrameT=now;
  accT += Math.min(100, now-lastFrameT);   // limita o salto após trocar de aba
  lastFrameT = now;
  let steps=0;
  while(accT>=STEP_MS && steps<5){
    accT-=STEP_MS; steps++;
    dinerAnimTick++;
    if(G.state==="PLAYING"){
      updatePlayer();
      if(G.state==="PLAYING" && !G.paused){ CUST.update(); empUpdateAll(); }
      if(satisfiedTimer>0) satisfiedTimer--;
    }
  }
  if(G.state==="PLAYING"){
    ctx.clearRect(0,0,WORLD.w,WORLD.h);
    drawScene();
  }
}
requestAnimationFrame(gameLoop);
