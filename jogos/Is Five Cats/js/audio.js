/* Is Fives Cats — js/audio.js
 * Web Audio API: beep, miado, latido do Cachorro Caramelo (SFX), motor de BGM procedural
 * (inclui "Garota de Ipanema" na Fase 1), desentravamento do AudioContext e voz de diálogo.
 */



// Caminhos opcionais relativos a index.html. Campo vazio usa o efeito sintetizado.
const SONS = {pulo:'', ataque:''};
const efeitosCarregados = new Map();
const efeitosComFalha = new Set();

function efeitoSonoro(efeito, sintetizar){
    if(!S.snd) return;
    const caminho = SONS[efeito];
    if(!caminho || efeitosComFalha.has(efeito)){ sintetizar(); return; }
    const falhou = erro => {
        if(erro.name!=='AbortError'){
            if(erro.name!=='NotAllowedError' && !efeitosComFalha.has(efeito)){
                efeitosComFalha.add(efeito);
                console.warn('[Is Five Cats] Som indisponível: '+caminho+'. Usando efeito sintetizado.', erro);
            }
            sintetizar();
        }
    };
    try{
        let audio = efeitosCarregados.get(efeito);
        if(!audio){
            audio = new Audio(caminho);
            efeitosCarregados.set(efeito, audio);
        }
        audio.currentTime = 0;
        audio.play().catch(falhou);
    } catch(erro){ falhou(erro); }
}
function somPulo(){ efeitoSonoro('pulo', () => beep(520,.08)); }
function somAtaque(){ efeitoSonoro('ataque', meow); }

function say(t, l='pt-BR', force=true){
    if(!S.voz || !window.speechSynthesis) return;
    if(force) speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.lang = l;
    speechSynthesis.speak(u);
}
function vib(n){ if(S.vib && navigator.vibrate) navigator.vibrate(n); }
function beep(f, d=.08, t='square'){
    if(!S.snd) return;
    try{
        AC = AC || new AudioContext();
        const o = AC.createOscillator(), v = AC.createGain();
        o.type = t; o.frequency.value = f;
        v.gain.setValueAtTime(.04, AC.currentTime);
        v.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + d);
        o.connect(v); v.connect(AC.destination);
        o.start(); o.stop(AC.currentTime + d);
    }catch(e){}
}


// SFX de miado (sintetizado) ao lançar o ataque
function meow(pt=1,d=1,vol=.18){ // pt = tom, d = duração, vol = volume
    if(!S.snd) return;
    try{ AC=AC||new AudioContext(); const t=AC.currentTime, o=AC.createOscillator(), f=AC.createBiquadFilter(), v=AC.createGain();
        o.type='sawtooth'; f.type='bandpass'; f.Q.value=3;
        o.frequency.setValueAtTime(420*pt,t); o.frequency.linearRampToValueAtTime(900*pt,t+.12*d); o.frequency.exponentialRampToValueAtTime(480*pt,t+.4*d);
        f.frequency.setValueAtTime(900,t); f.frequency.linearRampToValueAtTime(1800,t+.14*d); f.frequency.linearRampToValueAtTime(900,t+.4*d);
        v.gain.setValueAtTime(.0001,t); v.gain.exponentialRampToValueAtTime(vol,t+.05*d); v.gain.exponentialRampToValueAtTime(.0001,t+.42*d);
        o.connect(f); f.connect(v); v.connect(AC.destination); o.start(t); o.stop(t+.45*d);
    }catch(e){}
}
// ★ v4.6 · DESENTRAVAMENTO DO AUDIOCONTEXT: navegadores deixam o contexto "suspended" até uma interação. Esta função cria (se preciso) e dá resume();
// é ligada a clique, toque e tecla (ver listeners abaixo) e também é chamada antes de cada latido.
function checarEAtivarAudio(){ try{ AC=AC||new AudioContext(); if(AC.state!=='running') return AC.resume(); }catch(e){} }
// ★ v4.6 · FUNÇÃO DE LATIDO REFINADA (Web Audio): dois "au-au" limpos. Dente-de-serra + triângulo (corpo) com queda rápida de tom (~350 Hz -> ~110 Hz em 0,15 s),
// filtro passa-baixas (tira o brilho metálico) e um leve realce de vogal ~900 Hz; envelope de ataque rápido e decaimento exponencial. Sem ruído branco (sem estouro).
// Se o contexto ainda estiver suspenso, espera o resume() terminar antes de agendar o som (antes o latido era agendado num relógio parado e se perdia).
function tocarSFXLatido(vol=.26){
    if(!S.snd) return;
    try{ AC=AC||new AudioContext();
        const go=()=>{ const t0=AC.currentTime+.01, mix=AC.createGain(), lp=AC.createBiquadFilter(), vw=AC.createBiquadFilter();
            lp.type='lowpass'; lp.frequency.value=2200; lp.Q.value=.7;                 // passa-baixas: som orgânico, sem estalo
            vw.type='peaking'; vw.frequency.value=900; vw.Q.value=1.1; vw.gain.value=6;  // "vogal" do latido
            mix.connect(vw); vw.connect(lp); lp.connect(AC.destination);
            [[0,350,110,.15,1],[.21,320,100,.15,.85]].forEach(([off,f0,f1,dur,amp])=>{ const t=t0+off, o=AC.createOscillator(), o2=AC.createOscillator(), g=AC.createGain();
                o.type='sawtooth'; o2.type='triangle';
                o.frequency.setValueAtTime(f0,t); o.frequency.exponentialRampToValueAtTime(f1,t+dur);
                o2.frequency.setValueAtTime(f0*.5,t); o2.frequency.exponentialRampToValueAtTime(f1*.5,t+dur);
                g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(vol*amp,t+.012); g.gain.exponentialRampToValueAtTime(.0001,t+dur+.04);
                o.connect(g); o2.connect(g); g.connect(mix);
                o.start(t); o2.start(t); o.stop(t+dur+.06); o2.stop(t+dur+.06); });
        };
        if(AC.state!=='running'){ const r=AC.resume(); if(r&&r.then) r.then(go).catch(()=>{}); else go(); } else go();
    }catch(e){}
}
const emitirLatidoCaramelo=tocarSFXLatido; // apelido (mesmo som)
// ===== BGM TEMÁTICO: motor de música procedural (WebAudio, sem arquivos externos) =====
// Cada faixa (TRK) tem passo `s` (segundos) e camadas `L`: instrumento (i) ou percussão (k), volume (v), duração (d) e padrão (p).
// Padrão: número MIDI = nota, 0 = pausa, -1 = sustenta a nota anterior, array = acorde. Percussão: 0 = silêncio, número = intensidade.
const mf=n=>440*Math.pow(2,(n-69)/12);
const NIDX={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function R(s){ return s.trim().split(/\s+/).map(t=>{ if(t=='.') return 0; if(t=='-') return -1; const m=t.match(/^([A-G])([#b]?)(-?\d)$/); return 12*(+m[3]+1)+NIDX[m[1]]+(m[2]=='#'?1:m[2]=='b'?-1:0); }); } // "C4 . E4 -" -> passos MIDI
const CH=(...n)=>R(n.join(' '));                                            // acorde: CH('C4','E4','G4')
function comp(chs,hits,len=8){ const o=[]; chs.forEach((c,b)=>{ const hs=Array.isArray(hits[0])?hits[b%hits.length]:hits; for(let i=0;i<len;i++) o.push(hs.includes(i)?c:0); }); return o; } // acordes nos passos `hits` de cada compasso
function bassP(roots,pt,len=8){ const o=[]; roots.forEach(r=>{ const m=R(r)[0]; for(let i=0;i<len;i++){ const h=pt.find(q=>q[0]==i); o.push(h?m+h[1]:0); } }); return o; } // baixo: [passo, intervalo]
function padP(chs,len=8){ const o=[]; chs.forEach(c=>{ o.push(c); for(let i=1;i<len;i++) o.push(0); }); return o; }  // um acorde sustentado por compasso
function hit(len,hits,v=1){ const o=Array(len).fill(0); hits.forEach(h=>o[h]=v); return o; }                         // percussão em passos específicos
function every(len,st,v=1,off=0){ const o=Array(len).fill(0); for(let i=off;i<len;i+=st) o[i]=v; return o; }       // percussão a cada `st` passos

const TRK={
 // MENU PRINCIPAL (música original do jogo, mantida)
 menu:{s:.3,L:[ {i:'tri',v:.05,d:.93,p:[69,72,76,72,74,77,81,77,72,76,79,76,71,74,77,74]},
                {i:'sine',v:.07,d:1.67,p:[45,0,45,0,48,0,48,0,43,0,43,0,47,0,47,0]} ]},
 // CRÉDITOS · "De Volta ao Lar": tema original de seis compassos, com sinos e arpejo arcade.
 creditos:{s:.2,L:[
   {i:'bell',v:.043,d:1,p:R('G5 . E5 . D5 E5 G5 .  A5 . E5 - C5 . E5 .  F5 . A5 . G5 . E5 .  D5 . F5 . A5 . C6 -  B5 . A5 . G5 D5 B4 .  C5 - E5 . G5 . C6 -')},
   {i:'tri',v:.024,d:.8,p:R('C4 E4 G4 B4 G4 E4 G4 E4  A3 C4 E4 G4 E4 C4 E4 C4  F3 A3 C4 E4 C4 A3 C4 A3  D4 F4 A4 C5 A4 F4 A4 F4  G3 D4 G4 C5 G4 B4 D5 G4  C4 G4 C5 E5 D5 G4 E4 C4')},
   {i:'pad',v:.035,d:7.4,p:padP([CH('C3','E3','G3','B3'),CH('A2','C3','E3','G3'),CH('F2','A2','C3','E3'),CH('D3','F3','A3','C4'),CH('G2','B2','D3','G3'),CH('C3','E3','G3','D4')])},
   {i:'sine',v:.045,d:1.8,p:bassP(['C2','A2','F2','D2','G2','C2'],[[0,0],[4,7]])}
 ]},
 // TELA DE ESPERA DE CRÉDITO: chiptune de fliperama em Lá menor
 lock:{s:.2,L:[
   {i:'sq',v:.035,d:.8,p:R('A4 C5 E5 C5 A4 C5 E5 A5  F4 A4 C5 A4 F4 A4 C5 F5  E4 G4 C5 G4 E4 G4 C5 E5  G4 B4 D5 B4 G4 B4 D5 G5')},
   {i:'bell',v:.03,d:1,p:R('E6 - - - D6 - C6 -  C6 - - - A5 - C6 -  G5 - - - C6 - E6 -  D6 - - - B5 - D6 -')},
   {i:'tri',v:.07,d:.85,p:R('A2 A3 A2 A3 A2 A3 A2 A3  F2 F3 F2 F3 F2 F3 F2 F3  C3 C4 C3 C4 C3 C4 C3 C4  G2 G3 G2 G3 G2 G3 G2 G3')},
   {k:'kick',v:.05,p:hit(32,[0,4,8,12,16,20,24,28])},{k:'snare',v:.03,p:hit(32,[2,6,10,14,18,22,26,30])},{k:'hat',v:.018,p:every(32,2,1,1)} ]},
 // BRASIL · IPANEMA (FASE 1): ★ v4.5 · "GAROTA DE IPANEMA" (Tom Jobim) — arranjo de BOSSA NOVA em Fá maior, ~136 BPM (colcheia = 0,22 s).
 // Melodia principal (flauta) inspirada na seção A, violão com a levada sincopada da bossa, baixo root-quinta, clave de madeira e chocalho suave.
 ipanema:{s:.22,L:[
   {i:'flute',v:.05,d:.92,p:R('G5 . E5 E5 E5 E5 D5 .  E5 - E5 E5 E5 D5 . G5  A5 . F5 F5 F5 F5 E5 .  F5 - F5 F5 E5 . . .  Bb5 . G5 G5 G5 G5 F5 .  G5 - G5 G5 F5 . . .  F5 . A5 G5 F5 - - .  G5 - - - . . E5 F5  G5 . E5 E5 E5 E5 D5 .  E5 - E5 E5 E5 D5 . G5  A5 . F5 F5 F5 F5 E5 .  F5 - F5 F5 E5 . . .  Bb5 . G5 G5 G5 G5 F5 .  G5 - G5 G5 F5 . . .  F5 . A5 G5 F5 - - .  E5 - D5 - C5 - . .')},
   {i:'pluck',v:.032,d:.8,p:comp([CH('F3','A3','C4','E4'),CH('F3','A3','C4','E4'),CH('G3','B3','D4','F4'),CH('G3','B3','D4','F4'),CH('G3','Bb3','D4','F4'),CH('Gb3','Bb3','Db4','E4'),CH('F3','A3','C4','E4'),CH('F3','A3','C4','E4'),
                         CH('F3','A3','C4','E4'),CH('F3','A3','C4','E4'),CH('G3','B3','D4','F4'),CH('G3','B3','D4','F4'),CH('G3','Bb3','D4','F4'),CH('Gb3','Bb3','Db4','E4'),CH('F3','A3','C4','E4'),CH('C4','E4','G4','Bb4')],[0,3,4,7])},
   {i:'tri',v:.07,d:.9,p:bassP(['F2','F2','G2','G2','G2','Gb2','F2','F2','F2','F2','G2','G2','G2','Gb2','F2','C2'],[[0,0],[3,7],[4,0],[7,7]])},
   {k:'wood',v:.026,p:hit(16,[0,3,6,10,12])},{k:'surdo',v:.04,p:hit(8,[0,4])},{k:'shaker',v:.016,p:[.5,.25,.4,.25,.5,.25,.4,.25]} ]},
 // EGITO (FASE 2): escala frígia dominante (Ré), oud, flauta ney e darbuka
 egito:{s:.25,L:[
   {i:'pluck',v:.05,d:.9,p:R('A4 . D5 Eb5 F#5 . Eb5 D5  C5 . D5 . Eb5 - - .  F#5 . G5 . A5 . G5 F#5  Eb5 . D5 . C5 Bb4 A4 -')},
   {i:'flute',v:.04,d:1,p:R('. . . . . . . .  A5 - - - - - Bb5 A5  . . . . . . . .  F#5 - - - Eb5 - D5 -')},
   {i:'pad',v:.035,d:31,p:padP([CH('D3','A3')],32)},
   {i:'tri',v:.06,d:.9,p:R('D2 . . D2 . . A2 .  D2 . . D2 . . A2 .  D2 . . D2 . . A2 .  D2 . . D2 . . A2 .')},
   {k:'doum',v:.06,p:hit(32,[0,4,8,12,16,20,24,28])},{k:'tek',v:.04,p:hit(32,[1,3,6,9,11,14,17,19,22,25,27,30])} ]},
 // PORTUGAL · LISBOA (FASE 3): fado em Lá menor, guitarra portuguesa (compasso ternário)
 lisboa:{s:.3,L:[
   {i:'pluck',v:.05,d:.9,p:R('A4 C5 E5 A5 E5 C5  A4 D5 F5 A5 F5 D5  B4 D5 E5 G#5 E5 D5  A4 C5 E5 A5 E5 C5')},
   {i:'flute',v:.05,d:.97,p:R('E5 - - D5 C5 -  F5 - - E5 D5 -  B4 - - G#4 B4 -  A4 - - - . .')},
   {i:'pad',v:.03,d:5.5,p:padP([CH('A3','C4','E4'),CH('D3','A3','F4'),CH('E3','G#3','B3'),CH('A3','C4','E4')],6)},
   {i:'tri',v:.06,d:.9,p:R('A2 . . E3 . .  D2 . . A2 . .  E2 . . B2 . .  A2 . . E3 . .')} ]},
 // JAPÃO (FASE 4): escala hirajoshi, koto, shakuhachi e taiko
 japao:{s:.3,L:[
   {i:'pluck',v:.05,d:.9,p:R('A3 E4 A4 C5 E5 C5 A4 E4  F3 C4 F4 A4 C5 A4 F4 C4  E3 B3 E4 A4 B4 A4 E4 B3  A3 E4 A4 C5 E5 C5 A4 E4')},
   {i:'flute',v:.045,d:.98,p:R('E5 - - - C5 - A4 -  C5 - - - A4 - F4 -  B4 - - - E5 - - -  C5 - A4 - - - - -')},
   {i:'sine',v:.05,d:31,p:padP([[45]],32)},
   {k:'surdo',v:.06,p:hit(32,[0,16])},{k:'doum',v:.04,p:hit(32,[12,28])},{k:'wood',v:.025,p:hit(32,[4,20])} ]},
 // ÁRTICO (FASE 5): trilha natalina (melodia tradicional "Jingle Bells", domínio público) com guizos de trenó
 artico:{s:.23,L:[
   {i:'bell',v:.06,d:.9,p:R('E5 - E5 - E5 - - -  E5 - E5 - E5 - - -  E5 - G5 - C5 - D5 -  E5 - - - - - - -  F5 - F5 - F5 - F5 -  F5 - E5 - E5 - E5 E5  E5 - D5 - D5 - E5 -  D5 - - - G5 - - -')},
   {i:'pluck',v:.03,d:.7,p:comp([CH('C4','E4','G4'),CH('C4','E4','G4'),CH('C4','E4','G4'),CH('C4','E4','G4'),CH('C4','F4','A4'),CH('C4','E4','G4'),CH('B3','D4','G4'),CH('B3','D4','G4')],[2,6])},
   {i:'tri',v:.06,d:.9,p:bassP(['C2','C2','C2','C2','F2','C2','G2','G2'],[[0,0],[4,7]])},
   {k:'jingle',v:.035,p:Array.from({length:64},(_,i)=>i%2?0:(i%4?.6:1))} ]},
 // ZONA DE ÁUDIO: Caverna/Templo do Ártico — variação ABAFADA e tensa da trilha de fora (mesma melodia tradicional, mais lenta, em Dó menor)
  // `lp` = filtro passa-baixa (som abafado pela rocha) e `echo` = eco de caverna (ver bgmSet)
  caverna:{s:.34,lp:900,echo:1,L:[
    {i:'bell',v:.055,d:1.5,p:R('Eb4 - Eb4 - Eb4 - - -  Eb4 - Eb4 - Eb4 - - -  Eb4 - G4 - C4 - D4 -  Eb4 - - - - - - -  F4 - F4 - F4 - F4 -  F4 - Eb4 - Eb4 - Eb4 Eb4  Eb4 - D4 - D4 - Eb4 -  D4 - - - G4 - - -')},
    {i:'pad',v:.05,d:15,p:padP([CH('C3','Eb3','G3'),CH('Ab2','Eb3','C4'),CH('F2','Ab2','C3'),CH('G2','D3','B3')],16)},
    {i:'tri',v:.06,d:.9,p:bassP(['C2','C2','Ab1','F1','C2','C2','G1','G1'],[[0,0],[4,7]])},
    {k:'surdo',v:.03,p:hit(64,[0,2,16,18,32,34,48,50])},   // batida grave de coração do templo
    {k:'click',v:.02,p:hit(64,[10,27,41,58])} ]},           // gotas de água pingando na caverna
 // LUTA FINAL: batalha tensa em Ré menor, baixo serrilhado e bateria
 boss:{s:.17,L:[
   {i:'sq',v:.032,d:.8,p:R('A4 . D5 . F5 . E5 D5  Bb4 . D5 . F5 . D5 Bb4  C5 . E5 . G5 . E5 C5  C#5 . E5 . G5 Bb5 A5 G5')},
   {i:'saw',v:.05,d:.7,p:R('D2 D2 . D2 D3 . D2 .  Bb1 Bb1 . Bb1 Bb2 . Bb1 .  C2 C2 . C2 C3 . C2 .  A1 A1 . A1 A2 . A1 .')},
   {i:'brass',v:.03,d:1,p:comp([CH('D3','F3','A3'),CH('Bb2','D3','F3'),CH('C3','E3','G3'),CH('A2','C#3','E3')],[2,5])},
   {k:'kick',v:.06,p:every(32,2)},{k:'snare',v:.04,p:hit(32,[2,6,10,14,18,22,26,30])},{k:'hat',v:.02,p:every(32,2,1,1)} ]},
 // CUTSCENE · CURIOSIDADE/ESPERANÇA (Gato): sinos leves em Dó maior
 wonder:{s:.27,L:[
   {i:'bell',v:.05,d:.9,p:R('E5 . G5 . C6 . G5 .  A5 . E5 . C5 . E5 .  F5 . A5 . C6 . A5 .  G5 . B5 . D6 . B5 G5')},
   {i:'pluck',v:.03,d:.8,p:R('C4 E4 G4 E4 C4 E4 G4 E4  A3 C4 E4 C4 A3 C4 E4 C4  F3 A3 C4 A3 F3 A3 C4 A3  G3 B3 D4 B3 G3 B3 D4 B3')},
   {i:'tri',v:.06,d:.9,p:bassP(['C2','A1','F2','G1'],[[0,0],[4,7]])},{k:'shaker',v:.02,p:every(32,2,1,1)} ]},
 // CUTSCENE · MISTÉRIO/SABEDORIA (Gato Sábio, Anakim): pad etéreo em Ré dórico
 mystic:{s:.4,L:[
   {i:'pad',v:.04,d:7.5,p:padP([CH('D3','A3','E4','F4'),CH('Bb2','F3','A3','D4'),CH('G2','D3','Bb3','D4'),CH('A2','E3','A3','D4')])},
   {i:'bell',v:.04,d:1,p:R('D5 . . F5 . A5 . .  Bb4 . . D5 . F5 . .  G4 . . Bb4 . D5 . .  A4 . . D5 . E5 . .')},
   {i:'sine',v:.05,d:31,p:padP([[38]],32)} ]},
 // CUTSCENE · TENSÃO/PERIGO (Cachorrão): zumbido grave, segunda menor, batida de coração
 tense:{s:.25,L:[
   {i:'pad',v:.04,d:31,p:padP([CH('D2','A2')],32)},{i:'pad',v:.025,d:31,p:padP([CH('D3','Eb3')],32)},
   {i:'pluck',v:.05,d:.8,p:R('D3 . D3 . Eb3 . D3 .  D3 . D3 . Eb3 . D3 .  D3 . D3 . Eb3 . Ab3 .  D3 . D3 . Eb3 . D3 .')},
   {i:'bell',v:.035,d:1,p:R('. . . . . . . .  . . . . . . . .  D6 . . . . . Eb6 .  . . . . . . . .')},
   {k:'kick',v:.06,p:hit(32,[0,2,8,10,16,18,24,26])},{k:'click',v:.012,p:every(32,2)} ]},
 // CUTSCENE · DETERMINAÇÃO/HEROÍSMO: marcha com metais em Dó maior
 hero:{s:.22,L:[
   {i:'brass',v:.04,d:.95,p:R('C5 . C5 E5 G5 - - .  B4 . B4 D5 G5 - - .  C5 . E5 . A5 - G5 .  A5 . G5 . F5 . E5 D5')},
   {i:'tri',v:.07,d:.9,p:bassP(['C2','G2','A2','F2'],[[0,0],[2,0],[4,7],[6,0]])},
   {k:'kick',v:.05,p:hit(32,[0,4,8,12,16,20,24,28])},{k:'snare',v:.035,p:hit(32,[2,6,10,14,18,22,26,30])},{k:'hat',v:.018,p:every(32,2,1,1)} ]},
 // VITÓRIA/FINAL: fanfarra brilhante em Dó maior
 triumph:{s:.2,L:[
   {i:'brass',v:.045,d:.95,p:R('G4 . C5 . E5 - G5 -  A5 - F5 - A5 - C6 -  B5 - G5 - D6 - B5 G5  C6 - - - - - . .')},
   {i:'bell',v:.03,d:1,p:R('C6 . E6 . G6 . E6 .  A5 . C6 . F6 . C6 .  G5 . B5 . D6 . B5 .  E6 . G6 . C7 - - .')},
   {i:'tri',v:.07,d:.9,p:bassP(['C2','F2','G2','C2'],[[0,0],[2,12],[4,0],[6,12]])},
   {k:'kick',v:.05,p:hit(32,[0,4,8,12,16,20,24,28])},{k:'snare',v:.035,p:hit(32,[2,6,10,14,18,22,26,30])},{k:'hat',v:.018,p:every(32,2,1,1)} ]}
};
const INST={ // timbres: onda, ataque, ganho, filtro passa-baixa, decaimento fixo, harmônico extra, vibrato, sustentado
 tri:{w:'triangle',a:.01,v:1}, sine:{w:'sine',a:.02,v:1}, sq:{w:'square',a:.004,v:.6,lp:2600}, saw:{w:'sawtooth',a:.01,v:.5,lp:1500},
 pluck:{w:'triangle',a:.003,v:1.1,dec:.45}, bell:{w:'sine',a:.003,v:1,dec:1.2,over:2.76},
 pad:{w:'sawtooth',a:.25,v:.35,lp:900,sus:1}, brass:{w:'sawtooth',a:.04,v:.5,lp:1400,sus:1}, flute:{w:'sine',a:.06,v:1,vib:5.5,sus:1}
};
function bgmVoice(ins,m,t,dur,vol,dest){
    const I=INST[ins]||INST.tri, f=mf(m), o=AC.createOscillator(), v=AC.createGain(), pk=vol*I.v, tail=I.dec||Math.max(.08,dur);
    o.type=I.w; o.frequency.value=f; let nd=o;
    if(I.lp){ const lp=AC.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=I.lp; o.connect(lp); nd=lp; }
    nd.connect(v); v.connect(dest);
    v.gain.setValueAtTime(.0001,t); v.gain.linearRampToValueAtTime(pk,t+I.a);
    let end;
    if(I.sus){ v.gain.setValueAtTime(pk,t+Math.max(I.a,dur-.08)); v.gain.exponentialRampToValueAtTime(.0001,t+dur+.1); end=t+dur+.15; }
    else { v.gain.exponentialRampToValueAtTime(.0001,t+Math.max(.06,tail)); end=t+Math.max(.06,tail)+.05; }
    o.start(t); o.stop(end);
    if(I.over){ const o2=AC.createOscillator(), v2=AC.createGain(); o2.type='sine'; o2.frequency.value=f*I.over; v2.gain.setValueAtTime(pk*.35,t); v2.gain.exponentialRampToValueAtTime(.0001,t+tail*.5); o2.connect(v2); v2.connect(dest); o2.start(t); o2.stop(t+tail*.5+.05); }
    if(I.vib){ const lf=AC.createOscillator(), lg=AC.createGain(); lf.frequency.value=I.vib; lg.gain.value=f*.012; lf.connect(lg); lg.connect(o.frequency); lf.start(t); lf.stop(end); }
}
let noiseBuf;
function noiseB(){ if(!noiseBuf){ noiseBuf=AC.createBuffer(1,Math.floor(AC.sampleRate*.5),AC.sampleRate); const d=noiseBuf.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; } return noiseBuf; }
function bgmDrum(k,t,vol,dest){
    if(k=='kick'||k=='doum'||k=='surdo'){ const o=AC.createOscillator(), v=AC.createGain(), f0=k=='kick'?140:k=='surdo'?110:150, f1=k=='kick'?45:k=='surdo'?55:70;
        o.frequency.setValueAtTime(f0,t); o.frequency.exponentialRampToValueAtTime(f1,t+.12); v.gain.setValueAtTime(vol*1.6,t); v.gain.exponentialRampToValueAtTime(.0001,t+(k=='surdo'?.3:.2)); o.connect(v); v.connect(dest); o.start(t); o.stop(t+.35); return; }
    if(k=='wood'||k=='click'||k=='tek'){ const o=AC.createOscillator(), v=AC.createGain(); o.type='triangle'; o.frequency.value=k=='tek'?900:k=='wood'?1250:1700; v.gain.setValueAtTime(vol,t); v.gain.exponentialRampToValueAtTime(.0001,t+.07); o.connect(v); v.connect(dest); o.start(t); o.stop(t+.1); return; }
    const s=AC.createBufferSource(), fl=AC.createBiquadFilter(), v=AC.createGain(), d=k=='snare'?.14:k=='hat'?.04:k=='jingle'?.12:.06; // ruído: caixa, chimbal, shaker, guizos
    s.buffer=noiseB(); fl.type='highpass'; fl.frequency.value=k=='snare'?1500:k=='hat'?7000:k=='jingle'?6500:5500;
    v.gain.setValueAtTime(vol,t); v.gain.exponentialRampToValueAtTime(.0001,t+d); s.connect(fl); fl.connect(v); v.connect(dest); s.start(t); s.stop(t+d+.02);
    if(k=='jingle'){ [4100,5300].forEach(fq=>{ const o=AC.createOscillator(), w=AC.createGain(); o.frequency.value=fq; w.gain.setValueAtTime(vol*.5,t); w.gain.exponentialRampToValueAtTime(.0001,t+.09); o.connect(w); w.connect(dest); o.start(t); o.stop(t+.12); }); }
}
let bgm={id:null,gain:null,i:0,next:0}, bgmBus, bgmTg=-1;
function bgmEnsure(){ AC=AC||new AudioContext(); if(AC.state=='suspended') AC.resume(); if(!bgmBus){ bgmBus=AC.createGain(); bgmBus.gain.value=.5; const cp=AC.createDynamicsCompressor(); bgmBus.connect(cp); cp.connect(AC.destination); } }
function bgmSet(id,fade=.5){ // troca de faixa com fade cruzado de `fade` s; faixas com `lp` passam por filtro abafado e `echo` por eco de caverna
    if(bgm.id===id) return; const t=AC.currentTime;
    if(bgm.gain){ const og=bgm.gain, old=bgm.nodes||[og]; og.gain.cancelScheduledValues(t); og.gain.setValueAtTime(og.gain.value,t); og.gain.linearRampToValueAtTime(0,t+fade); setTimeout(()=>{ old.forEach(n=>{ try{ n.disconnect(); }catch(e){} }); },fade*1000+400); }
    const ng=AC.createGain(); ng.gain.setValueAtTime(0,t); ng.gain.linearRampToValueAtTime(1,t+fade);
    const T=TRK[id], nodes=[ng]; let out=ng;
    if(T&&T.lp){ const lp=AC.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=T.lp; lp.Q.value=.7; ng.connect(lp); nodes.push(lp); out=lp; } // ZONA DE ÁUDIO: som abafado da caverna
    if(T&&T.echo){ const dl=AC.createDelay(1), fb=AC.createGain(), wet=AC.createGain(); dl.delayTime.value=.32; fb.gain.value=.4; wet.gain.value=.35; out.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(bgmBus); nodes.push(dl,fb,wet); } // eco
    out.connect(bgmBus);
    bgm={id,gain:ng,nodes,i:0,next:t+.08};
}
function bgmSched(){ // agenda as notas com antecedência de 0,3 s
    const T=TRK[bgm.id]; if(!T) return;
    if(bgm.next<AC.currentTime-1) bgm.next=AC.currentTime+.05; // aba voltou do segundo plano: não acumula notas atrasadas
    while(bgm.next<AC.currentTime+.3){
        const st=bgm.i++, t=bgm.next;
        T.L.forEach(l=>{ const p=l.p, x=p[st%p.length]; if(!x||x==-1) return;
            if(l.k){ bgmDrum(l.k,t,(l.v||.05)*x,bgm.gain); return; }
            let run=1; if(!Array.isArray(x)) while(p[(st+run)%p.length]==-1 && run<64) run++;
            const dur=run*T.s*(l.d||.9); (Array.isArray(x)?x:[x]).forEach(m=>bgmVoice(l.i,m,t,dur,l.v||.05,bgm.gain));
        });
        bgm.next+=T.s;
    }
}
// BGM TEMÁTICO: qual faixa toca em cada estado do jogo (+ mixagem: DUCK abaixa a música quando há diálogo)
const DUCK=.3, LVTRK=['','ipanema','egito','lisboa','japao','artico'];
const CUT_MOOD=['wonder','mystic','mystic','tense','tense','hero']; // humor de cada fala da cutscene inicial (Gato, Gato Sábio, flashback do Cachorrão, determinação)
const FD_MOOD=['wonder','mystic','mystic','hero'];                   // humor de cada fala da cutscene final
// ZONA DE ÁUDIO: Transição Ártico para Caverna — a caverna/templo começa em x=1580 (mesmo ponto em que bg5() desenha a rocha).
// Histerese de ±20 px: quem fica na fronteira não faz a música alternar a cada passo.
const CAVE_X=1580;
function artZone(){ if(!L||!L.p) return 0; const x=L.p.x+13; if(L.zin==null) L.zin=x>=CAVE_X?1:0; else if(!L.zin&&x>=CAVE_X+20) L.zin=1; else if(L.zin&&x<CAVE_X-20) L.zin=0; return L.zin; }
function bgmWant(){
    let m=S.m;
    if(m=='set') m=(S.prevM=='pause'||S.prevM=='play')?'play':S.prevM=='bpause'?'boss':(S.prevM||'title'); // configurações mantêm a faixa de onde vieram
    if(m=='rankview') m=S.rkBack||'title';
    if(Cutscene.ativa()) return {id:'menu',d:.45}; // tema discreto durante a demonstração
    if(m=='credits') return {id:'creditos',d:.85,f:.6};
    if(m=='title') return {id:'menu',d:1};                           // menu principal
    if(m=='cut') return {id:CUT_MOOD[cut.i]||'wonder', d:(cut.t>=dl())?DUCK:1}; // fala na tela: música em segundo plano
    if(/^cut[1-5]$/.test(m)) return {id:LVTRK[+m[3]],d:1};             // chegada de avião: já toca o tema do país
    if(m=='black') return {id:'ipanema',d:1};
    if(m=='tut') return {id:'ipanema',d:1};                         // v3.5: tutorial toca o tema de Ipanema (sem corte entre tela preta, tutorial e fase 1)
    if(m=='play'||m=='pause'){
        if(S.ph==5) return {id:artZone()?'caverna':'artico', d:m=='pause'?.5:1, f:1.8}; // ZONA DE ÁUDIO: Transição Ártico para Caverna (crossfade de 1,8 s)
        return {id:LVTRK[S.ph]||'ipanema', d:m=='pause'?.5:1};
    }
    if(m=='boss'||m=='bpause'){
        if(!B) return {id:'boss',d:1};
        if(B.ph=='enter') return {id:'tense',d:1};
        if(B.ph=='intro') return {id:'tense',d:DUCK};                   // provocação do Cachorrão: tensão + fala em destaque
        if(B.ph=='win') return B.ws<=1?{id:'wonder',d:B.ws==1?DUCK:1}:{id:'triumph',d:1};
        return {id:'boss',d:m=='bpause'?.5:1};
    }
    if(m=='final'){ const ph=fin.ph;
        if(ph=='credits') return {id:'creditos',d:.85,f:.6};
        if(ph=='dlg') return {id:FD_MOOD[fin.i]||'wonder',d:DUCK};
        if(ph=='ball') return {id:'hero',d:1};
        if(ph=='plane') return {id:'wonder',d:1};
        if(ph=='home') return {id:'ipanema',d:DUCK};                    // narração "De volta em casa"
        if(ph=='glory') return {id:'triumph',d:.7};
        return {id:'triumph',d:1};
    }
    return null;
}
function bgmUpdate(){
    try{
        if(!AC||AC.state!=='running') return;
        if(!S.snd){ if(bgmBus&&bgm.id){ bgmBus.gain.setTargetAtTime(0,AC.currentTime,.05); bgm.id=null; bgmTg=-1; } return; }
        const w=bgmWant(); if(!w) return;
        bgmEnsure(); if(bgm.id!==w.id) bgmSet(w.id,w.f||.5);
        let tg=.5*w.d; if(window.speechSynthesis&&speechSynthesis.speaking) tg=Math.min(tg,.5*DUCK*.8); // voz sintetizada: música ainda mais baixa
        if(Math.abs(tg-bgmTg)>.001){ bgmBus.gain.setTargetAtTime(tg,AC.currentTime,.12); bgmTg=tg; }
        bgmSched();
    }catch(e){}
}
// ★ v4.6 · DESENTRAVAMENTO DO AUDIOCONTEXT na primeira interação (clique, toque e tecla) — mantém tentando até o contexto ficar "running"
['pointerdown','pointerup','click','touchstart','touchend','keydown'].forEach(ev=>addEventListener(ev,checarEAtivarAudio,{passive:true}));



// Miados de diálogo: um miadinho curto a cada 6 letras exibidas (tom varia por personagem)
let vc=0;
function voice(c,len,pt=1){ if(c<=0){ vc=0; return; } if(c<len && c%6==0 && c!=vc){ vc=c; meow(pt*(.9+Math.random()*.25),.45,.07); } }
