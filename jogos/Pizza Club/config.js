"use strict";
/* ============================================================
   config.js
   Configuração das fases e estado global do jogo (G).
============================================================ */

/* =========================================================
   GAME CONFIG (Sistema de dados das fases)
========================================================= */
const PH_NORMAL = {
  1:{ time:90,  minimumScore:40,  attempts:3 },
  2:{ time:100, minimumScore:65,  attempts:3 },
  3:{ time:120, minimumScore:95,  attempts:3 },
  4:{ time:140, minimumScore:130, attempts:3 },
  5:{ time:160, minimumScore:170, attempts:3 }
};
/* MODO DIFÍCIL: 6 fases, 6 mesas, clientes em grupo (até 4) e paciência limitada.
   pat = paciência de cada cliente (s, conta desde que ele chega) • gap = intervalo entre chegadas (frames)
   gw = pesos do tamanho do grupo [1 pessoa, 2, 3, 4] */
const PH_HARD = {
  1:{ time:90,  minimumScore:40,  attempts:3, pat:75, gap:260, gw:[6,3] },
  2:{ time:95,  minimumScore:80,  attempts:3, pat:75, gap:200, gw:[4,4,2] },
  3:{ time:105, minimumScore:140, attempts:3, pat:60, gap:150, gw:[2,3,3,2] },
  4:{ time:120, minimumScore:220, attempts:3, pat:50, gap:110, gw:[1,2,3,4] },
  5:{ time:135, minimumScore:330, attempts:3, pat:42, gap:80,  gw:[0,2,3,5] },
  6:{ time:150, minimumScore:480, attempts:3, pat:36, gap:60,  gw:[0,1,3,6] }
};
/* MODO GIGA: 5 fases, mapa enorme com 9 mesas + drive-thru, até 5 ajudantes.
   pat = paciência (maior que no difícil) • gap = intervalo entre chegadas • gw = tamanho dos grupos
   cap = máximo de clientes ao mesmo tempo (o fluxo cresce a cada fase) • pd = chance de o próximo cliente ir ao drive-thru */
const PH_GIGA = {
  1:{ time:100, minimumScore:50,  attempts:3, pat:120, gap:520, gw:[8,2],       cap:3,  pd:.15 },
  2:{ time:110, minimumScore:110, attempts:3, pat:115, gap:420, gw:[5,4,1],     cap:5,  pd:.20 },
  3:{ time:120, minimumScore:200, attempts:3, pat:105, gap:330, gw:[3,4,3,1],   cap:8,  pd:.25 },
  4:{ time:135, minimumScore:330, attempts:3, pat:95,  gap:260, gw:[1,3,4,3],   cap:12, pd:.30 },
  5:{ time:150, minimumScore:500, attempts:3, pat:85,  gap:200, gw:[0,2,4,4],   cap:16, pd:.30 }
};
let PHASES = PH_NORMAL;
let PHASE_COUNT = 5;
/* compra obrigatória na loja, em ordem: loja após a fase 1 → queijo, fase 2 → calabresa, fase 3 → azeitona, fase 4 → suco (difícil: fase 5 → milkshake) */
const SHOP_ORDER_NORMAL = ["queijo","calabresa","azeitona","suco"];
const SHOP_ORDER_HARD = ["queijo","calabresa","azeitona","suco","milkshake"];
let SHOP_ORDER = SHOP_ORDER_NORMAL;
const PIZZA_KEYS=["molho","queijo","calabresa","azeitona"], DRINK_KEYS=["refri","suco","milkshake"], ALL_KEYS=PIZZA_KEYS.concat(DRINK_KEYS);
const ING_INFO = {
  molho:     {label:"MOLHO",     emoji:"🍅", color:"#c92a2a", price:0},
  queijo:    {label:"QUEIJO",    emoji:"🧀", color:"#ffd43b", price:3},
  calabresa: {label:"CALABRESA", emoji:"🌶️", color:"#a6321f", price:4},
  azeitona:  {label:"AZEITONA",  emoji:"🫒", color:"#3d7a3d", price:3},
  refri:     {label:"REFRI",     emoji:"🥤", color:"#c92a2a", price:4, drink:true, cup:"#c92a2a"},
  suco:      {label:"SUCO",      emoji:"🧃", color:"#f08a3c", price:5, drink:true, cup:"#f08a3c"},
  milkshake: {label:"MILKSHAKE", emoji:"🥛", color:"#e8508a", price:8, drink:true, cup:"#f2a0c0"}
};
const SHOP = [
  {id:"queijo",type:"ing",name:"Queijo",emoji:"🧀",price:25,desc:"Novo ingrediente. Pizza paga +$5"},
  {id:"calabresa",type:"ing",name:"Calabresa",emoji:"🌶️",price:35,desc:"Novo ingrediente. Pizza paga +$5"},
  {id:"azeitona",type:"ing",name:"Azeitona",emoji:"🫒",price:45,desc:"Novo ingrediente. Pizza paga +$5"},
  {id:"suco",type:"drink",name:"Suco",emoji:"🧃",price:40,desc:"Nova bebida. Paga +$6"},
  {id:"milkshake",type:"drink",name:"Milkshake",emoji:"🥛",price:65,desc:"Bebida opcional (após o Suco). Paga +$6"},
  {id:"speed",type:"up",name:"Tênis Turbo",emoji:"👟",price:40,max:3,desc:"+15% de velocidade"},
  {id:"time",type:"up",name:"Relógio Extra",emoji:"⏰",price:50,max:3,desc:"+15s em cada fase"},
  {id:"life",type:"up",name:"Seguro de Erros",emoji:"❤️",price:70,max:2,desc:"+1 tentativa por fase"},
  {id:"tip",type:"up",name:"Cardápio Premium",emoji:"📜",price:60,max:3,desc:"+$2 em todo pedido"},
  {id:"ads",type:"up",name:"Propaganda",emoji:"📣",price:55,max:2,desc:"Clientes chegam mais rápido"},
  {id:"magnet",type:"up",name:"Ímã de Moedas",emoji:"🧲",price:45,max:3,desc:"Pega o dinheiro das mesas de mais longe"},
  {id:"empspd",type:"up",name:"Ajudante Veloz",emoji:"🏃",price:80,max:3,desc:"Ajudante anda +30% mais rápido (precisa contratar)"},
  {id:"empck",type:"up",name:"Forno Turbo",emoji:"🔥",price:70,max:3,desc:"Ajudante prepara pizza 25% mais rápido (precisa contratar)"},
  {id:"emp",type:"emp",name:"Ajudante",emoji:"🧑‍🍳",price:120,desc:"Contratar $120 + $12 por minuto. Faz tudo, só que bem devagar"}
];

/* =========================================================
/* =========================================================
   GLOBAL STATE (GameManager)
========================================================= */
const G = {
  state:"START",
  character:"male",
  phase:1,
  unlocked:["molho"],
  score:0,
  money:0,
  attempts:3,
  ordersDelivered:0,
  currentOrder:null,
  timeLeft:0,
  timerHandle:null,
  playerState:"IDLE",
  carryingPizza:false,
  soundOn:true,
  pendingMoneyForShop:0,
  keys:{up:false,down:false,left:false,right:false},
  a11y:{ narrator:false },
  paused:false,
  charSelectIndex:0,
  firstPlay:true,
  totalScore:0, up:{speed:0,time:0,life:0,tip:0,ads:0}, rushLeft:0, rushAt:0, walletStart:0, maxAttempts:3, nextPhase:2, emp:{hired:false,acc:0},
  alertedMinute:false, alerted30:false, alerted10:false,
  hard:false, hardPick:false, losePending:false,
};
