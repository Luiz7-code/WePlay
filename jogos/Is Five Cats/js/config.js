/* Is Fives Cats — js/config.js
 * Canvas, estado global (S), constantes, dificuldades, paleta,
 * trava de pontuação, leitura do Ranking no localStorage e dados das 5 fases (perguntas Q1..Q5 e mapas P1..P5).
 * Carregado PRIMEIRO: os demais arquivos usam estes globais (escopo global clássico, sem módulos ES6).
 */

// Is Fives Cats - v4.0 · Versão 4.0 do código-fonte
const GAME_VERSION='5.9.2';
const OCIOSIDADE_MS = 20000; // Tempo sem interação antes de iniciar a demonstração.
const FISICA_JOGADOR = {passo:3, salto:12.5, gravidade:.6, quedaMaxima:14};
const W=640, H=360, cv=document.getElementById('c'), g=cv.getContext('2d');
cv.width=W; cv.height=H; g.imageSmoothingEnabled=false;

// ★ v4.1 · REMOÇÃO DO SISTEMA DE CRÉDITOS: removidos S.credits, S.idle, S.at e S.coinT; o jogo abre direto no Menu Principal (m:'title')
const S = {m:'title', rkBack:'title', snd:1, big:0, calm:0, voz:0, vib:1, ph:1, catSkin:'banguela', unlockedWhite:0, unlockedPh:1, unlockedLuke:0, unlockedPoseidon:0, fios:[0,0,0,0,0], prevM: null, sc2:0, ammo:0, dif:'facil'}; // sc2 = pontuação em meios-pontos (inteiro) | ammo = moedas-patas em estoque (MUNIÇÃO dos novelos)
// ACESSIBILIDADE: Redução de Efeitos Visuais — estado inicial (preferência salva ou preferência de movimento reduzido do sistema)
try{ const sv=localStorage.getItem('ifc_calm'); S.calm = sv!==null ? +sv : ((window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)?1:0); }catch(e){}
document.body.classList.toggle('calm',!!S.calm);
// ★ v4.9/v5.1 · DETECÇÃO DE DISPOSITIVO (Gamepad): só mostra os botões virtuais se houver tela de toque (maxTouchPoints / ontouchstart); o 1º 'touchstart' também liga o modo touch (ui.js). Desktop = só teclado.
// ★ v4.9 · DETECÇÃO DINÂMICA DE DISPOSITIVO TOUCH: celular/tablet => body.touch (mostra o gamepad virtual e aplica o layout mobile); desktop => só teclado
let IS_TOUCH=('ontouchstart' in window)||(navigator.maxTouchPoints>0);
document.body.classList.toggle('touch',IS_TOUCH); document.documentElement.classList.toggle('touch',IS_TOUCH);
// ===== v4.0 · DIFICULDADES (Regras Escolares): cada pergunta do Banco carrega uma destas tags em `d` =====
const DIFS=[
    {k:'facil',  nome:'Fácil',   anos:'6º e 7º ano',        tag:'6º/7º ano',    desc:'Conteúdo geral do 6º e 7º ano'},
    {k:'medio',  nome:'Médio',   anos:'8º e 9º ano',        tag:'8º/9º ano',    desc:'Conteúdo geral do 8º e 9º ano'},
    {k:'dificil',nome:'Difícil', anos:'todo o Ensino Médio',tag:'Ensino Médio', desc:'Conteúdo geral de todo o Ensino Médio'}
];
const DIF_KEYS=DIFS.map(d=>d.k), difInfo=k=>DIFS.find(d=>d.k==k)||DIFS[0];
try{ const dv=localStorage.getItem('ifc_dif'); if(DIF_KEYS.includes(dv)) S.dif=dv; }catch(e){} // dificuldade escolhida fica salva
const M = {x:-1, y:-1};
const clamp = (v,a,b)=>v<a?a:v>b?b:v;
const ov = (a,b)=>a.x<b.x+b.w && a.x+a.w>b.x && a.y<b.y+b.h && a.y+a.h>b.y;

let UI=[], AC, fr=0, L, cut={i:0,t:0}, bt=0;
// ACESSIBILIDADE: Redução de Efeitos Visuais — animações decorativas "congelam" e textos piscantes ficam fixos quando S.calm está ativo
const FXFR=()=>S.calm?0:fr;
const FXBLINK=(per,on)=>S.calm||fr%per<on;

// ===== IDENTIDADE VISUAL (UI) extraída da logo: preto profundo + roxos/lilás do escudo do gato =====
const PAL={bg:'#08060e', panel:'#15092a', panel2:'#220f40', btn:'#4a1380', hi:'#a838f8', line:'#d898f8', acc:'#e8b8f8', txt:'#f6e9ff', dim:'#b79be0', ok:'#8a2be2', bad:'#8a1f5a', deep:'#1a0833', pink:'#f0a8f0'};

// ===== Pontuação: guardada em meios-pontos inteiros (+10 => 20, -0,5 => -1) para evitar erro de ponto flutuante =====
const LOGO='Is Fives Cats'; // logo da tela final (texto conforme o pedido)
// ★ TRAVA DE PONTUAÇÃO (v3.9): TODA soma/subtração de pontos passa por aqui (morte do jogador e do jogador no chefe usam addScore(-0.5)), então o limite inferior fica num único ponto.
const addScore=pts=>{
    const antes=S.sc2;
    S.sc2=Math.max(0, S.sc2+Math.round(pts*2)); // ← TRAVA BASE ZERO: a pontuação nunca fica abaixo de 0 (penalidade em 0 não desconta mais)
    const real=(S.sc2-antes)/2;                 // variação efetivamente aplicada (em 0, penalidade vira 0)
    if(L && real!==0) L.pop={s:(real>0?'+':'')+String(real).replace('.',','),t:70}; // o aviso flutuante mostra só o que realmente mudou
}; // soma/subtrai pontos
const fmtScore=()=>(Math.max(0,S.sc2)/2).toFixed(1).replace('.',','); // exibe com vírgula (ex.: 24,5)
// ★ v5.0 · MUNIÇÃO (MOEDAS-PATAS): TODO ganho/gasto de munição passa por aqui, então o limite inferior (0) e o superior ficam num único ponto.
// Opções de teste não são gravadas e nunca se aplicam sem autenticação no painel.
const DEV_TESTES={imortal:false,infinita:false};
const devImortalAtivo=()=>devAuth&&DEV_TESTES.imortal;
const devMunicaoInfinita=()=>devAuth&&DEV_TESTES.infinita;
const AMMO_MAX=99;
const getMunicao=()=>{ S.ammo=Math.max(0,Math.floor(Number(S.ammo)||0)); return S.ammo; }; // sanitiza: nunca negativo, nunca NaN
const exibirMunicao=()=>devMunicaoInfinita()?'∞':String(getMunicao());
const ganharMunicao=(n=1)=>{ S.ammo=Math.min(AMMO_MAX,getMunicao()+Math.max(0,n)); };
// Verifica a munição, INSTANCIA o novelo e só então desconta exatamente 1. Se o novelo não for criado, nada é gasto. Devolve true/false.
function dispararNovelo(lista,novelo){
    if(!Array.isArray(lista)||!novelo) return false;   // sem lista/projétil: não ataca e não gasta
    const infinita=devMunicaoInfinita();
    if(!infinita&&getMunicao()<1) return false;         // sem moedas-patas: não ataca
    lista.push(novelo);                                 // instancia o novelo
    if(!infinita) S.ammo=Math.max(0,S.ammo-1);          // preserva o estoque durante testes
    return true;
}
function backSet(){ const m=S.prevM||'title'; if(m=='pause') S.prevM='play'; if(m=='bpause') S.prevM='boss'; S.m=m; } // volta das configurações sem reiniciar nada

// ===== Ranking Top 10 estilo arcade (seleção de 3 caracteres por carrossel, sem digitação livre) =====
const CHARS='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?#$%&*+-_.@';
let RANK=[], nm=[0,0,0], nmI=0, cur=null; // Persistência: RANK só é lido do localStorage no boot e só recebe novos registros em nameOk(); nunca é zerado no reinício
try{ RANK=JSON.parse(localStorage.getItem('ifc_rank')||'[]'); }catch(e){ RANK=[]; }
// ★ TRAVA DE PONTUAÇÃO (v3.9): saneia o ranking salvo no LocalStorage — qualquer pontuação negativa/inválida de versões antigas vira 0
if(!Array.isArray(RANK)) RANK=[];
RANK=RANK.filter(r=>r&&typeof r=='object').map(r=>({...r, s:Math.max(0, Math.round(Number(r.s))||0)}));

let WW, WH, GY, TH, PL, plats, ST, DG, Q, CN, CK, LK, PS, AK, DR, NP=[];

const Q1=[
    // ---- v4.0 · Fácil (6º/7º ano): perguntas originais do jogo, com tag padrão 'facil' ----
    {s:'Língua Portuguesa', q:'Qual frase está escrita corretamente?', o:['Houve muitos problemas.','Haviam muitos problemas.','Fazem dois anos que moro aqui.','Houveram problemas.'], a:0, e:'Haver no sentido de "existir" é impessoal.', d:'facil'},
    {s:'Língua Portuguesa', q:'Em "Os gatos subiram", qual é o sujeito?', o:['o morro','Os gatos','subiram','oculto'], a:1, e:'O sujeito é quem pratica a ação.', d:'facil'},
    {s:'English', q:'Choose the correct sentence.', o:['She like cats.','She likes cats.','She liking cats.' ,'She do likes cats.'], a:1, e:'No present simple, he/she/it leva -s.', d:'facil'},
    // ---- v4.0 · Médio (8º/9º ano) ----
    {s:'Português', q:'Qual alternativa apresenta uma oração com sujeito indeterminado?', o:['Precisam de voluntários.','Os alunos chegaram.','Choveu muito ontem.','Nós estudamos.'], a:0, e:'Verbo na 3ª pessoa do plural, sem sujeito expresso, indica sujeito indeterminado.', d:'medio'},
    {s:'Português', q:'Em "Estudei muito, mas não passei", a palavra "mas" é uma conjunção:', o:['aditiva','adversativa','explicativa','conclusiva'], a:1, e:'"Mas" indica oposição (contraste) entre as orações.', d:'medio'},
    {s:'English', q:'Complete: "If it rains, we ___ at home."', o:['stayed','would stay','will stay','had stayed'], a:2, e:'No first conditional usamos if + presente simples e will + verbo na outra oração.', d:'medio'},
    // ---- v4.0 · Difícil (Ensino Médio) ----
    {s:'Literatura', q:'Qual obra de Machado de Assis inaugurou o Realismo no Brasil, em 1881?', o:['O Guarani','Memórias Póstumas de Brás Cubas','Iracema','O Cortiço'], a:1, e:'Memórias Póstumas de Brás Cubas é o marco inicial do Realismo brasileiro.', d:'dificil'},
    {s:'Português', q:'Em "Vendem-se casas", a partícula "se" é classificada como:', o:['pronome reflexivo','índice de indeterminação do sujeito','pronome apassivador','conjunção integrante'], a:2, e:'Com verbo transitivo direto, o "se" apassiva a oração e o verbo concorda com o sujeito paciente.', d:'dificil'},
    {s:'English', q:'Which sentence uses the present perfect correctly?', o:['I have lived here in 2020.','I live here since 2020.','I have lived here since 2020.','I am living here since 2020.'], a:2, e:'Have/has + particípio com "since" indica algo que começou no passado e continua.', d:'dificil'}
];
const P1={
    Q: Q1, CK: [[1440,560],[2100,410]], WW: 3700, WH: 720, GY: 660, TH: [3480,126], PL: [3620,150],
    plats: [[0,660,1100],[1150,610,160],[1360,560,160],[1560,510,200],[1800,460,160],[2000,410,200],[2250,360,160],[2460,310,200],[2700,260,160],[2900,210,240],[3180,170,520]],
    ST: [], // v4.0: posições das caixas geradas dinamicamente (qPosicoes / montaFaseDinamica)
    DG: [[300,650,660],[880,1060,660],[1805,1955,460],[2020,2180,410],[2480,2640,310],[3040,3140,210]], // AJUSTE LD: patrulhas fora das perguntas
    CN: [[400,620],[1230,570],[1880,420],[2550,270],[3250,130]] /* v5.0: 13 -> 5 moedas-patas (munição escassa) */
};

const Q2=[
    // ---- v4.0 · Fácil (6º/7º ano): perguntas originais do jogo, com tag padrão 'facil' ----
    {s:'Geografia', q:'Em qual continente fica o Egito?', o:['Ásia','África','Europa','América do Sul'], a:1, e:'O Egito fica localizado no nordeste da África.', d:'facil'},
    {s:'Geografia', q:'Qual rio é essencial para a civilização egípcia?', o:['Rio Nilo','Rio Amazonas','Rio Danúbio','Rio Tâmisa'], a:0, e:'O Rio Nilo garante água e fertilidade no deserto.', d:'facil'},
    {s:'História', q:'Para qual propósito as pirâmides foram construídas?', o:['Mercados públicos','Túmulos monumentais de faraós','Portos comerciais','Escolas reais'], a:1, e:'Eram tumbas para guardar os faraós eternamente.', d:'facil'},
    {s:'Ciências', q:'Qual é o maior deserto quente do mundo que cobre o Egito?', o:['Deserto de Gobi','Deserto do Atacama','Deserto do Saara','Deserto da Patagônia'], a:2, e:'O Saara ocupa boa parte do norte africano.', d:'facil'},
    {s:'História', q:'Qual sistema de escrita com símbolos era usado no Egito Antigo?', o:['Alfabeto latino','Hieróglifos','Escrita cuneiforme','Braille'], a:1, e:'Os hieróglifos combinavam imagens e sons.', d:'facil'},
    // ---- v4.0 · Médio (8º/9º ano) ----
    {s:'História', q:'Qual faraó ficou famoso pelo túmulo quase intacto, descoberto em 1922?', o:['Ramsés II','Khufu','Tutancâmon','Akhenaton'], a:2, e:'O arqueólogo Howard Carter encontrou o túmulo de Tutancâmon em 1922.', d:'medio'},
    {s:'Geografia', q:'Qual canal artificial liga o Mar Mediterrâneo ao Mar Vermelho, no Egito?', o:['Canal do Panamá','Canal de Suez','Canal da Mancha','Canal de Kiel'], a:1, e:'O Canal de Suez foi inaugurado em 1869.', d:'medio'},
    {s:'História', q:'Qual técnica os egípcios usavam para conservar o corpo dos faraós?', o:['Mumificação','Cremação','Fossilização','Pasteurização'], a:0, e:'A mumificação preservava o corpo para a vida após a morte.', d:'medio'},
    // ---- v4.0 · Difícil (Ensino Médio) ----
    {s:'História', q:'A Pedra de Roseta, decifrada por Champollion em 1822, foi essencial para:', o:['localizar Tebas','datar as pirâmides','ler os hieróglifos','listar todos os faraós'], a:2, e:'O mesmo texto em três escritas permitiu decifrar os hieróglifos.', d:'dificil'},
    {s:'Geografia', q:'Qual foi um efeito ambiental da Represa de Assuã no Rio Nilo?', o:['Mais cheias anuais','Menos sedimentos férteis na planície','Secagem do Mediterrâneo','Formação do Saara'], a:1, e:'A represa retém os sedimentos que antes fertilizavam as margens.', d:'dificil'},
    {s:'Matemática', q:'A base da Grande Pirâmide é um quadrado de lado ≈ 230 m. Qual é a área aproximada da base?', o:['460 m²','26.450 m²','52.900 m²','230 m²'], a:2, e:'Área = 230 × 230 = 52.900 m².', d:'dificil'}
];

const P2={
    Q: Q2, CK: [[450,700],[1200,600]], NP: [['branco','Síria','unlockedWhite',1500,210]] /* AJUSTE LD: Síria afastada do fio dourado */, WW: 1800, WH: 1100, GY: 1000, TH: [1600, 166], PL: [1700, 190],
    plats: [
        [0, 1000, 1800],
        [100, 910, 450],
        [580, 860, 200],
        [800, 810, 450],
        [300, 700, 450],
        [780, 650, 200],
        [1000, 600, 400],
        [500, 480, 450],
        [980, 430, 200],
        [1200, 380, 350],
        [900, 260, 500],
        [1450, 210, 300]
    ],
    ST: [], // v4.0: posições das caixas geradas dinamicamente (qPosicoes / montaFaseDinamica)
    DG: [ // AJUSTE LD: patrulhas fora das perguntas
        [330, 520, 1000],
        [380, 550, 910],
        [310, 520, 700],
        [510, 720, 480]
    ],
    CN: [[200, 960], [680, 820], [900, 560], [1300, 180]] /* v5.0: 8 -> 4 */
};

const Q3=[
    // ---- v4.0 · Fácil (6º/7º ano): perguntas originais do jogo, com tag padrão 'facil' ----
    {s:'História - Brasil', q:'Em que ano ocorreu a chegada oficial da esquadra de Pedro Álvares Cabral ao Brasil?', o:['1500','1492','1530','1822'], a:0, e:'A esquadra portuguesa chegou ao litoral baiano em abril de 1500.', d:'facil'},
    {s:'História - Portugal', q:'Qual era a capital de Portugal de onde partiram as grandes expedições marítimas?', o:['Coimbra','Lisboa','Porto','Faro'], a:1, e:'Lisboa era o grande centro portuário e comercial das Grandes Navegações.', d:'facil'},
    {s:'História - Brasil', q:'Qual foi o primeiro nome dado pelos portugueses à terra recém-chegada?', o:['Ilha de Vera Cruz','Terra de Santa Cruz','Pindorama','Brasil'], a:0, e:'Inicialmente batizada como Ilha de Vera Cruz por acreditarem ser uma ilha.', d:'facil'},
    {s:'História', q:'Qual navegador português foi o primeiro a contornar o Cabo da Boa Esperança?', o:['Vasco da Gama','Pedro Álvares Cabral','Bartolomeu Dias','Fernão de Magalhães'], a:2, e:'Bartolomeu Dias abriu o caminho para as Índias em 1488.', d:'facil'},
    {s:'História', q:'Qual tratado dividiu as novas terras entre Portugal e Espanha em 1494?', o:['Tratado de Tordesilhas','Tratado de Lisboa','Tratado de Madri','Paz de Westfália'], a:0, e:'O Tratado de Tordesilhas estabeleceu o meridiano divisório.', d:'facil'},
    // ---- v4.0 · Médio (8º/9º ano) ----
    {s:'História', q:'Qual infante português é lembrado por incentivar as Grandes Navegações?', o:['Dom Henrique','Dom Pedro I','Dom Sebastião','Dom João VI'], a:0, e:'O Infante Dom Henrique, o Navegador, patrocinou expedições pela costa africana.', d:'medio'},
    {s:'História', q:'Por que a família real portuguesa veio para o Brasil em 1808?', o:['Para participar da Independência','Para fugir da invasão de Napoleão','Para buscar ouro em Minas','Para proclamar a República'], a:1, e:'As tropas de Napoleão se aproximavam de Lisboa.', d:'medio'},
    {s:'Geografia', q:'Qual rio banha a cidade de Lisboa?', o:['Rio Douro','Rio Sena','Rio Tejo','Rio Reno'], a:2, e:'Lisboa fica na foz do Rio Tejo.', d:'medio'},
    // ---- v4.0 · Difícil (Ensino Médio) ----
    {s:'História', q:'Qual evento de 1974 derrubou o Estado Novo em Portugal?', o:['Revolução dos Cravos','Revolução Industrial','Revolução Gloriosa','Revolução Russa'], a:0, e:'A Revolução dos Cravos, em 25 de abril de 1974, encerrou a ditadura.', d:'dificil'},
    {s:'História', q:'Quem comandou a reconstrução de Lisboa após o terremoto de 1755?', o:['Salazar','Dom Manuel I','Marquês de Pombal','Vasco da Gama'], a:2, e:'O Marquês de Pombal liderou a reconstrução da Baixa lisboeta.', d:'dificil'},
    {s:'História', q:'O Pacto Colonial impôs ao Brasil Colônia, principalmente:', o:['livre comércio com todas as nações','exclusividade comercial com a metrópole','o fim da escravidão','industrialização acelerada'], a:1, e:'A colônia só podia comerciar com Portugal.', d:'dificil'}
];

const P3={
    Q: Q3, CK: [[640,550],[1350,480]] /* AJUSTE LD: checkpoints saíram de cima das perguntas (800,550) e (1250,480) */, NP: [['poseidon','Poseidon','unlockedPoseidon',1850,340]] /* AJUSTE LD: Poseidon saiu da pergunta 5 (2200,250) */, WW: 2500, WH: 800, GY: 720, TH: [2300, 206], PL: [2400, 230],
    plats: [
        [0, 720, 2500],
        [200, 620, 350],
        [600, 550, 400],
        [1050, 480, 350],
        [1450, 410, 300],
        [1800, 340, 400],
        [2100, 250, 350]
    ],
    ST: [], // v4.0: posições das caixas geradas dinamicamente (qPosicoes / montaFaseDinamica)
    DG: [ // AJUSTE LD: patrulhas fora das perguntas
        [430, 640, 720],
        [830, 1000, 550],
        [1050, 1220, 480],
        [1900, 2100, 340]
    ],
    CN: [[250, 680], [750, 510], [1550, 370], [2250, 210]] /* v5.0: 8 -> 4 */
};

// Instanciação da fase Japão (Nível 4): subida do Monte Fuji com quiz de matemática
const Q4=[
    // ---- v4.0 · Fácil (6º/7º ano): perguntas originais do jogo, com tag padrão 'facil' ----
    {s:'Matemática', q:'Quanto é 7 × 8?', o:['54','56','64','48'], a:1, e:'7 × 8 = 56.', d:'facil'},
    {s:'Matemática', q:'Qual é o valor de x em 3x + 5 = 20?', o:['3','5','6','15'], a:1, e:'3x = 15, então x = 5.', d:'facil'},
    {s:'Matemática', q:'O Monte Fuji tem 3.776 m. Quantos metros faltam para 4.000 m?', o:['124','224','234','324'], a:1, e:'4000 − 3776 = 224.', d:'facil'},
    {s:'Matemática', q:'Qual é a área de um retângulo de 9 m por 4 m?', o:['26 m²','36 m²','13 m²','32 m²'], a:1, e:'Área = 9 × 4 = 36 m².', d:'facil'},
    // ---- v4.0 · Médio (8º/9º ano) ----
    {s:'Matemática', q:'Qual é o resultado de (−3)² + 2 × 5?', o:['1','16','19','−1'], a:2, e:'9 + 10 = 19.', d:'medio'},
    {s:'Matemática', q:'Qual é o valor de x em 2x − 7 = 15?', o:['4','8','22','11'], a:3, e:'2x = 22, então x = 11.', d:'medio'},
    {s:'Matemática', q:'Qual é a hipotenusa de um triângulo retângulo com catetos 6 e 8?', o:['10','14','12','9'], a:0, e:'6² + 8² = 100, logo a hipotenusa é 10.', d:'medio'},
    // ---- v4.0 · Difícil (Ensino Médio) ----
    {s:'Matemática', q:'Qual é o valor de sen 30°?', o:['√3/2','√2/2','1','1/2'], a:3, e:'sen 30° = 1/2.', d:'dificil'},
    {s:'Matemática', q:'Qual é a soma dos 10 primeiros termos da P.A. (2, 4, 6, ...)?', o:['100','110','90','120'], a:1, e:'a₁₀ = 20; S = 10 × (2 + 20) / 2 = 110.', d:'dificil'},
    {s:'Matemática', q:'Qual é o discriminante (Δ) da equação x² − 5x + 6 = 0?', o:['25','49','1','−1'], a:2, e:'Δ = 25 − 24 = 1.', d:'dificil'}
];
const P4={
    Q: Q4, CK: [[1500,690],[2000,590]] /* AJUSTE LD: checkpoint saiu da pergunta (1570,690) */, NP: [['luke','Luke','unlockedLuke',3540,290]], WW: 3800, WH: 900, GY: 840, TH: [3640,246], PL: [3740,270],
    plats: [[0,840,1000],[1050,790,160],[1260,740,160],[1470,690,200],[1700,640,160],[1910,590,200],[2150,540,160],[2360,490,200],[2600,440,160],[2810,390,200],[3050,340,160],[3260,290,540]],
    ST: [], // v4.0: posições das caixas geradas dinamicamente (qPosicoes / montaFaseDinamica)
    DG: [[300,570,840],[1265,1415,740],[1920,2100,590],[2605,2755,440],[2820,3000,390],[3280,3420,290]], // AJUSTE LD: patrulhas fora das perguntas
    CN: [[700,800],[1320,700],[1990,550],[2680,400],[3150,300]] /* v5.0: 12 -> 5 */
};

// Fase 5 - Portas secretas e Quiz Geral (Ártico + Templo da Sabedoria)
const Q5=[
    // ---- v4.0 · Fácil (6º/7º ano): perguntas originais do jogo, com tag padrão 'facil' ----
    {s:'Matemática', q:'Qual é o valor de log de 1000 na base 10?', o:['2','3','10','100'], a:1, e:'Porque 10³ = 1000.', d:'facil'},
    {s:'Química', q:'Qual é o símbolo químico do sódio?', o:['S','So','Na','Sd'], a:2, e:'Na vem do latim natrium.', d:'facil'},
    {s:'Física', q:'Qual é a unidade de força no Sistema Internacional?', o:['Joule','Watt','Newton','Pascal'], a:2, e:'A força é medida em newtons (N).', d:'facil'},
    {s:'Biologia', q:'Qual organela realiza a fotossíntese?', o:['Mitocôndria','Cloroplasto','Ribossomo','Lisossomo'], a:1, e:'Os cloroplastos contêm clorofila.', d:'facil'},
    {s:'Filosofia', q:'Quem formulou o "Penso, logo existo"?', o:['Platão','Descartes','Kant','Nietzsche'], a:1, e:'René Descartes, em seu método da dúvida.', d:'facil'},
    {s:'Sociologia', q:'Quem é considerado o fundador do Positivismo?', o:['Auguste Comte','Karl Marx','Max Weber','Émile Durkheim'], a:0, e:'Comte propôs a ordem e o progresso pela ciência.', d:'facil'},
    {s:'Artes', q:'Quem pintou "Guernica"?', o:['Salvador Dalí','Pablo Picasso','Claude Monet','Tarsila do Amaral'], a:1, e:'Picasso retratou o bombardeio de 1937.', d:'facil'},
    {s:'Português', q:'Qual destas palavras é proparoxítona?', o:['Café','Lâmpada','Amor','Jardim'], a:1, e:'Lâmpada tem a sílaba tônica na antepenúltima.', d:'facil'},
    {s:'Redação', q:'O que é essencial na conclusão de uma redação do ENEM?', o:['Proposta de intervenção','Opinião sem argumento','Citação de música','Apenas um resumo'], a:0, e:'A proposta detalha agente, ação, meio e finalidade.', d:'facil'},
    {s:'Literatura', q:'Quem escreveu "Dom Casmurro"?', o:['José de Alencar','Machado de Assis','Aluísio Azevedo','Graciliano Ramos'], a:1, e:'Machado de Assis, em 1899.', d:'facil'},
    {s:'Educação Física', q:'Qual capacidade física o alongamento desenvolve?', o:['Flexibilidade','Resistência','Força','Velocidade'], a:0, e:'Alongar amplia a amplitude de movimento.', d:'facil'},
    {s:'English', q:'What is the past tense of "go"?', o:['goed','went','gone','going'], a:1, e:'"Went" é o passado irregular de "go".', d:'facil'},
    {s:'Geografia', q:'Qual é o maior bioma do Brasil em extensão?', o:['Cerrado','Mata Atlântica','Amazônia','Caatinga'], a:2, e:'A Amazônia ocupa cerca de 49% do território.', d:'facil'},
    {s:'História', q:'Em que ano foi proclamada a República no Brasil?', o:['1822','1889','1930','1964'], a:1, e:'A República foi proclamada em 15 de novembro de 1889.', d:'facil'},
    // ---- v4.0 · Médio (8º/9º ano) ----
    {s:'Biologia', q:'Qual gás é liberado na respiração celular?', o:['Oxigênio','Gás carbônico','Nitrogênio','Hidrogênio'], a:1, e:'A respiração celular libera gás carbônico (CO₂).', d:'medio'},
    {s:'Geografia', q:'Qual linha imaginária divide a Terra em hemisférios Norte e Sul?', o:['Meridiano de Greenwich','Trópico de Capricórnio','Equador','Círculo Polar Ártico'], a:2, e:'A linha do Equador separa os hemisférios Norte e Sul.', d:'medio'},
    {s:'História', q:'Qual movimento do século XVI contestou o poder da Igreja Católica?', o:['Reforma Protestante','Renascimento','Iluminismo','Cruzadas'], a:0, e:'A Reforma Protestante começou em 1517, com Martinho Lutero.', d:'medio'},
    {s:'Ciências', q:'Qual é o pH de uma solução neutra a 25 °C?', o:['0','14','1','7'], a:3, e:'pH 7 é neutro; abaixo é ácido e acima é básico.', d:'medio'},
    {s:'Matemática', q:'Qual é a área de um círculo de raio 3? (use π ≈ 3,14)', o:['18,84','9,42','28,26','37,68'], a:2, e:'A = π × r² = 3,14 × 9 = 28,26.', d:'medio'},
    {s:'Português', q:'Qual é o plural de "cidadão"?', o:['cidadões','cidadãos','cidadães','cidadãoes'], a:1, e:'O plural correto é cidadãos.', d:'medio'},
    // ---- v4.0 · Difícil (Ensino Médio) ----
    {s:'Física', q:'Pela 2ª Lei de Newton, qual a aceleração de um corpo de 5 kg sob força resultante de 20 N?', o:['100 m/s²','25 m/s²','4 m/s²','0,25 m/s²'], a:2, e:'a = F / m = 20 / 5 = 4 m/s².', d:'dificil'},
    {s:'Química', q:'Qual é o valor aproximado da constante de Avogadro?', o:['6,02 × 10²³','3,00 × 10⁸','9,8 × 10¹','1,60 × 10⁻¹⁹'], a:0, e:'Um mol contém cerca de 6,02 × 10²³ entidades.', d:'dificil'},
    {s:'Biologia', q:'Qual molécula guarda a informação genética na maioria dos seres vivos?', o:['ATP','DNA','Glicose','Hemoglobina'], a:1, e:'O DNA armazena a informação genética.', d:'dificil'},
    {s:'História', q:'Qual evento de 1929 desencadeou uma grave crise econômica mundial?', o:['Plano Marshall','Revolução Russa','Quebra da Bolsa de Nova York','Queda do Muro de Berlim'], a:2, e:'A quebra da Bolsa de Nova York iniciou a Grande Depressão.', d:'dificil'},
    {s:'Sociologia', q:'Para Karl Marx, o que sustenta a divisão da sociedade em classes?', o:['A religião','A idade','O local de nascimento','A propriedade dos meios de produção'], a:3, e:'Para Marx, quem possui os meios de produção domina quem vende sua força de trabalho.', d:'dificil'},
    {s:'Matemática', q:'Qual é o valor de log₂ 32?', o:['4','5','6','16'], a:1, e:'2⁵ = 32.', d:'dificil'}
];
const P5={
    Q: Q5, CK: [[1600,840],[2745,840]] /* AJUSTE LD: checkpoint saiu do vão entre as perguntas (2600/2690) */, AK: [4260,840], DR: [1900,2200,2500,2800,3100,3400,3700], WW: 4400, WH: 900, GY: 840, TH: [4140,796], PL: [9999,0],
    plats: [[0,840,4400],[300,770,180],[560,710,200],[840,770,180],[1100,710,200],[1350,770,160]],
    ST: [], // v4.0: posições das caixas geradas dinamicamente (qPosicoes / montaFaseDinamica)
    DG: [[300,600,840],[800,1100,840],[1300,1500,840],[580,740,710]],
    CN: [[400,800],[600,670],[1140,670],[1800,800],[2900,800],[4000,800]] /* v5.0: 13 -> 6 */
};
