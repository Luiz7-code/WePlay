/* Demonstração cinematográfica do modo ocioso: nove cenas roteirizadas, com câmera e estado próprios. */
const Cutscene = (() => {
    const ABERTURA_MS=2400, ENCERRAMENTO_MS=3400;
    // Os tempos de cada ação continuam no relógio do roteiro (0–7 s).
    // O relógio real dá mais tempo às cenas em que se lê ou reage a várias ações.
    const ROTEIRO_S=7;
    const DURACOES_MS=[4800,4600,5300,5900,4700,5000,4200,4300,5400];
    const INICIOS_MS=DURACOES_MS.reduce((p,ms)=>[...p,p[p.length-1]+ms],[0]);
    const CHAO = 286;
    const CENAS = [
        {fase:1, gato:'banguela', lugar:'Ipanema', assunto:'Andar e pular', cor:'#7cf4ca', piso:'#287e59', desenho:ipanema},
        {fase:2, gato:'branco', lugar:'Egito', assunto:'Plataformas e moedas-patas', cor:'#ffe098', piso:'#a46d3f', desenho:egito},
        {fase:3, gato:'poseidon', lugar:'Portugal', assunto:'Enfrentar os cães', cor:'#ffbcbc', piso:'#815362', desenho:portugal},
        {fase:4, gato:'luke', lugar:'Japão', assunto:'Responder às perguntas', cor:'#f8c5ee', piso:'#655586', desenho:japao},
        {fase:5, gato:'luke', lugar:'Ártico', assunto:'Portas secretas e Fio Dourado', cor:'#afe6ff', piso:'#3c6693', desenho:artico},
        {fase:1, gato:'banguela', lugar:'Pelo mundo', assunto:'Checkpoints, personagens e viagem', cor:'#ffe098', piso:'#287e59', desenho:viagem},
        {fase:4, gato:'luke', lugar:'Japão', assunto:'Consultar o progresso', cor:'#cbb2ff', piso:'#655586', desenho:progresso},
        {fase:2, gato:'branco', lugar:'Egito', assunto:'Pausar e retomar', cor:'#d9acff', piso:'#a46d3f', desenho:pausa},
        {fase:5, gato:'banguela', lugar:'Templo da Sabedoria', assunto:'A batalha final', cor:'#ffafcb', piso:'#61406d', desenho:chefe, arena:true}
    ];
    const FIM_ETAPAS_MS=ABERTURA_MS+INICIOS_MS[CENAS.length];
    const DURACAO_MS=FIM_ETAPAS_MS+ENCERRAMENTO_MS;
    const ROTA=[[-43,-23],[31,30],[-9,38.7],[140,36],[10,81]];
    const LINHA_DO_TEMPO=['Treino','Treino','Treino','Treino','A jornada','A jornada','A jornada','A jornada','Batalha final'];
    let inicio = null;

    function sair(){
        if(inicio===null) return false;
        inicio=null;
        UI=[]; // descarta hitboxes antes do primeiro quadro de volta
        document.body.classList.remove('demo');
        cv.setAttribute('aria-label','Jogo Is Five Cats');
        return true;
    }

    function atualizar(agora){
        if(inicio!==null&&agora-inicio>=DURACAO_MS){
            sair();
            Entrada.registrar();
            return false;
        }
        if(inicio===null&&Entrada.ocioso(agora)){
            devClearInput();
            inicio=agora;
            document.body.classList.add('demo');
            cv.setAttribute('aria-label','Guia do fliperama. Veja uma demonstração dos comandos de Is Five Cats. Use qualquer comando para voltar ao jogo.');
        }
        return inicio!==null;
    }

    function bloco(cor,x,y,w,h){
        if(w<=0||h<=0) return;
        g.fillStyle=cor;
        g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
    }

    function dosar(t,a,b){
        const x=clamp((t-a)/(b-a),0,1);
        return x*x*(3-2*x);
    }

    function abertura(t){
        fundoFilme(t);
        faixaArcade(20,32,306,271,ARCADE_UI.gold);
        drawImg('logo',173,103,87);
        tx('GUIA DO FLIPERAMA',173,162,12,ARCADE_UI.gold,'center');
        tx('IS FIVE CATS',173,199,27,ARCADE_UI.light,'center');
        tx('Em Busca do Fio Sagrado',173,223,12,'#fff','center');
        fioDecorativo(173,241,180);
        tx('Cinco fases. Cinco fios.',173,273,12,ARCADE_UI.muted,'center');

        faixaArcade(346,32,274,271);
        tx('O CAMINHO DO FIO',483,64,13,ARCADE_UI.light,'center');
        mapaDaRota(364,82,238,139,S.calm?1:dosar(t,.10,1.93));
        tx('Ipanema · Egito · Portugal',483,249,11,'#fff','center');
        tx('Japão · Ártico',483,271,11,ARCADE_UI.muted,'center');
        rodape('Demonstração automática');
    }

    function fundoFilme(t){
        fundoArcade();
        g.save();
        g.globalAlpha=.38;
        g.drawImage(MAP,0,0,W,H);
        g.restore();
        const d=g.createLinearGradient(0,0,W,H);
        d.addColorStop(0,'#10071f33'); d.addColorStop(1,'#10071fee');
        g.fillStyle=d; g.fillRect(0,0,W,H);
        if(!S.calm){
            for(let i=0;i<24;i++){
                const x=((i*83+29+t*(i%3+1)*5)%W+W)%W;
                const y=(i*47+23)%H;
                bloco(i%4?'#996dc377':'#ffd36b77',x,y,i%4?1:2,i%4?1:2);
            }
        }
    }

    function mapaDaRota(x,y,w,h,avanco){
        g.save();
        g.beginPath(); g.rect(x,y,w,h); g.clip();
        g.drawImage(MAP,x,y,w,h);
        const pts=ROTA.map(([lo,la])=>[Math.round(x+(lo+180)*w/360),Math.round(y+(90-la)*h/152)]);
        for(let i=1;i<pts.length;i++){
            const [ax,ay]=pts[i-1], [bx,by]=pts[i], n=clamp(avanco*(pts.length-1)-i+1,0,1);
            if(n<=0) continue;
            g.strokeStyle=ARCADE_UI.gold; g.lineWidth=1.6;
            g.beginPath(); g.moveTo(ax,ay); g.lineTo(ax+(bx-ax)*n,ay+(by-ay)*n); g.stroke();
        }
        pts.forEach(([xx,yy],i)=>{
            const ativo=avanco+.0001>=i/(pts.length-1);
            bloco(ARCADE_UI.ink,xx-4,yy-4,9,9);
            bloco(ativo?ARCADE_UI.gold:ARCADE_UI.edge,xx-2,yy-2,5,5);
        });
        g.restore();
        g.strokeStyle=ARCADE_UI.edge; g.lineWidth=1;
        g.strokeRect(x+.5,y+.5,w-1,h-1);
    }

    function encerramento(t){
        fundoFilme(t);
        faixaArcade(22,24,W-44,158,ARCADE_UI.gold);
        tx('AGORA É COM VOCÊ',W/2,55,20,ARCADE_UI.light,'center');
        tx('Junte os cinco fios e enfrente o Cachorrão.',W/2,78,11,ARCADE_UI.muted,'center');
        ['banguela','branco','luke','poseidon','siames'].forEach((n,i)=>{
            const x=140+i*90;
            const y=S.calm ? 0 : Math.round(2*Math.sin(t*1.7+i));
            spr(cat(n,'sit',S.calm?0:Math.floor(t*2+i)%2),x-32,91+y,64,64);
            tx(SKIN_NAME[n],x,166,10,ARCADE_UI.muted,'center');
        });
        const guia=[
            ['▲▼','JOYSTICK','Andar','Selecionar'],
            ['X','X','Pular','Confirmar'],
            ['□','QUADRADO','Atacar','1 moeda-pata'],
            ['△','TRIÂNGULO','Ver progresso','Radar'],
            ['★','ESTRELA','Pausar','Retomar']
        ];
        guia.forEach(([icone,nome,a,b],i)=>{
            const x=22+i*120, meio=x+58;
            molduraPixel(x,197,116,105,ARCADE_UI.secondary,i===1?ARCADE_UI.gold:ARCADE_UI.edge,4);
            simbolo(icone,meio,217,ARCADE_UI.gold);
            tx(nome,meio,245,11,ARCADE_UI.light,'center');
            tx(a,meio,267,10,'#fff','center');
            tx(b,meio,285,10,ARCADE_UI.muted,'center');
        });
        rodape('Comandos do fliperama');
    }

    function rodape(texto){
        bloco(ARCADE_UI.ink,0,312,W,48);
        bloco(ARCADE_UI.edge,20,313,W-40,1);
        tx(texto,28,339,10,ARCADE_UI.muted);
        tx('Qualquer comando volta ao jogo',W-28,339,10,ARCADE_UI.light,'right');
    }

    function passagem(t,duracao){
        // Cortes secos quando há redução de efeitos; no restante, cortina de pixels sem clarões.
        if(S.calm) return;
        if(t<.22){
            const r=dosar(t,0,.22);
            for(let i=0;i<6;i++){
                const y=i*60, x=Math.round(W*clamp(r*(1.30-i*.052),0,1));
                bloco(i%2?'#140821':'#1a0c2b',x,y,W-x,60);
                if(x>0&&x<W) bloco('#8d63b9',x,y,2,60);
            }
        } else if(t>duracao-.08){
            const op=.23*dosar(t,duracao-.08,duracao);
            g.fillStyle='rgba(16,7,31,'+op+')'; g.fillRect(0,0,W,H);
        }
    }

    function corDeCena(){
        const d=g.createLinearGradient(0,0,0,H);
        d.addColorStop(0,'#10071f24'); d.addColorStop(.37,'#10071f00');
        d.addColorStop(.68,'#10071f00'); d.addColorStop(1,'#10071f35');
        g.fillStyle=d; g.fillRect(0,0,W,H);
    }

    function marco(texto,x,y,cor=ARCADE_UI.gold){
        const w=Math.ceil(texto.length*(S.big?8.5:7))+20;
        molduraPixel(x-w/2,y-18,w,24,ARCADE_UI.panel,cor,3);
        tx(texto,x,y-2,11,cor,'center');
    }

    function plataforma(cena,x,y,w,h=19){
        bloco('#21172d',x,y+3,w,h);
        bloco(cena.piso,x,y+4,w,h-5);
        bloco(cena.cor,x,y,w,4);
        for(let i=8;i<w-8;i+=18) bloco('#ffffff22',x+i,y+8,6,3);
    }

    function faixa(t,a,b){ return t>=a&&t<b; }
    function caminho(t,a,b,x0,x1){ return x0+(x1-x0)*clamp((t-a)/(b-a),0,1); }

    function alturaPulo(t,desde,pouso=0){
        if(t<desde) return 0;
        const f=Math.floor((t-desde)*60), {salto,gravidade}=FISICA_JOGADOR;
        const altura=salto*f-gravidade*f*(f+1)/2;
        return f>=salto/gravidade&&altura<=pouso ? pouso : Math.max(0,altura);
    }

    function gato(cena,t,x,altura=0,dx=0,noAr=false,face=1,chao=CHAO,skin=cena.gato){
        drawCatP({
            x:x-13,y:chao-28-altura,on:!noAr,ax:S.calm?0:dx,face:dx||face,
            ph:Math.abs(x),inv:0
        },S.calm?0:Math.floor(t*60),skin);
    }

    function simbolo(tipo,cx,cy,cor){
        g.save();
        g.strokeStyle=cor; g.fillStyle=cor; g.lineWidth=1.7;
        g.beginPath();
        if(tipo==='□') g.rect(cx-4.5,cy-4.5,9,9);
        else if(tipo==='△'){
            g.moveTo(cx,cy-5.5); g.lineTo(cx+5.5,cy+4.5); g.lineTo(cx-5.5,cy+4.5); g.closePath();
        } else if(tipo==='★'){
            for(let i=0;i<10;i++){
                const a=-Math.PI/2+i*Math.PI/5, r=i%2?2.5:6;
                const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;
                if(i) g.lineTo(x,y); else g.moveTo(x,y);
            }
            g.closePath(); g.fill(); g.restore(); return;
        } else if(tipo==='X'){
            g.moveTo(cx-4,cy-4); g.lineTo(cx+4,cy+4);
            g.moveTo(cx+4,cy-4); g.lineTo(cx-4,cy+4);
        } else if(tipo==='◀'||tipo==='▶'){
            const d=tipo==='◀'?-1:1;
            g.moveTo(cx+4*d,cy); g.lineTo(cx-3*d,cy-4); g.lineTo(cx-3*d,cy+4); g.closePath();
            g.fill(); g.restore(); return;
        } else {
            g.moveTo(cx-3,cy-2); g.lineTo(cx,cy-5); g.lineTo(cx+3,cy-2);
            g.moveTo(cx-3,cy+2); g.lineTo(cx,cy+5); g.lineTo(cx+3,cy+2);
        }
        g.stroke(); g.restore();
    }

    function comando(x,rotulo,ativo,cor,icone=''){
        const larguraIcone=icone?15:0;
        const w=Math.max(75,Math.ceil(rotulo.length*(S.big?8.5:7))+16+larguraIcone);
        const texto=ativo?'#fff':ARCADE_UI.muted;
        molduraPixel(x,314,w,25,ativo?ARCADE_UI.primary:ARCADE_UI.secondary,ativo?cor:ARCADE_UI.edge,3);
        if(icone) simbolo(icone,x+12,326,ativo?cor:texto);
        tx(rotulo,x+(w+larguraIcone)/2,331,11,texto,'center');
        return x+w+8;
    }

    function chave(x,y,numero,ok){
        bloco(ok?'#8a2be2':'#4a1380',x-12,y-30,24,30);
        bloco(ARCADE_UI.gold,x-12,y-30,24,3);
        tx(ok?'✓':numero,x,y-9,16,'#fff','center');
    }

    function moeda(x,y){
        bloco(ARCADE_UI.gold,x-6,y-6,12,12);
        bloco('#b8860b',x-2,y-2,4,4);
    }

    function inimigo(fase,t,x,chao,face=-1){
        const frame=S.calm?0:Math.floor(t*9)%(fase===1&&IMG.caramelo?CARAM_N:RUN_N);
        g.save();
        g.translate(x,chao);
        g.scale(face,1);
        spr(dogSpr(fase,frame,0),-35,-60,71,64);
        g.restore();
    }

    function ipanema(cena,t){
        const direita=faixa(t,.45,2.5)||faixa(t,4.2,6.1), esquerda=faixa(t,2.95,3.85);
        const x=caminho(t,.45,2.5,100,325)+caminho(t,2.95,3.85,0,-109)+caminho(t,4.2,6.1,0,185);
        const altura=alturaPulo(t,4.8);
        if(IMG.cristo){
            const xMonumento=547, base=CHAO-7, alturaEstatua=115;
            // A base do sprite sobrepõe o degrau de pedra, que encosta no chão.
            bloco('#242a37',xMonumento-27,CHAO-3,54,5);
            bloco('#414958',xMonumento-23,base,46,5);
            bloco('#637080',xMonumento-23,base,46,2);
            drawImg('cristo',xMonumento,base-alturaEstatua/2+1,alturaEstatua);
        }
        gato(cena,t,x,altura,direita?1:esquerda?-1:0,altura>0,faixa(t,2.95,4.2)?-1:1);
        const b=comando(16,'JOYSTICK',direita||esquerda,cena.cor,esquerda?'◀':'▶');
        comando(b,'PULAR',faixa(t,4.8,5.15),cena.cor,'X');
        return 'Mova o joystick para os lados. Aperte X para pular.';
    }

    function egito(cena,t){
        const x=caminho(t,.4,4.35,102,492);
        const altura=alturaPulo(t,1.67,57);
        const pegou=x>=356;
        plataforma(cena,258,CHAO-57,280);
        if(!pegou) moeda(356,CHAO-71);
        gato(cena,t,x,altura,faixa(t,.4,4.35)?1:0,altura>0&&altura!==57);
        if(pegou) marco('+1 MUNIÇÃO',356,CHAO-104);
        const b=comando(16,'PULAR',faixa(t,1.67,2),cena.cor,'X');
        const c=comando(b,'PONTOS  '+(pegou?'0,5':'0'),pegou,cena.cor);
        comando(c,'MUNIÇÃO  '+(pegou?'1':'0'),pegou,cena.cor);
        return 'Suba nas plataformas. Cada moeda-pata dá pontos e 1 munição.';
    }

    function portugal(cena,t){
        const x=caminho(t,.35,1.6,98,240)+caminho(t,4.25,6.65,0,242);
        const alvo=caminho(t,.4,3.04,527,448);
        const atirou=t>=2.35, acertou=t>=3, pisao=t>=5.9;
        const altura=alturaPulo(t,5.28);
        const quique=pisao?Math.max(0,Math.sin(Math.PI*clamp((t-5.9)/.48,0,1))*36):0;
        if(t<3.5) inimigo(3,t,alvo,CHAO);
        if(t>=4.1) inimigo(3,t,404,CHAO);
        gato(cena,t,x,Math.max(altura,quique),faixa(t,.35,1.6)||faixa(t,4.25,6.65)?1:0,altura>0||quique>0);
        if(atirou&&!acertou) drawBall(caminho(t,2.35,3,x+19,alvo-20),CHAO-18,8);
        if(faixa(t,3,4.05)) marco('ACERTOU!',alvo,CHAO-69);
        if(pisao) marco('ACERTO POR CIMA!',406,CHAO-97);
        const b=comando(16,'ATACAR',faixa(t,2.35,2.75),cena.cor,'□');
        const c=comando(b,'MUNIÇÃO  '+(atirou?'0':'1'),faixa(t,2.35,4.12),cena.cor);
        comando(c,'PULAR',faixa(t,5.28,5.68),cena.cor,'X');
        return t<4.14?'Da fase 2 em diante, o quadrado lança um novelo. Custa 1 moeda-pata.':'Também dá para acertar os cães pulando por cima.';
    }

    function japao(cena,t){
        const x=caminho(t,.35,1.55,147,306);
        const abriu=x>=300, acertou=t>=4.35, concluiu=t>=5.85;
        chave(324,CHAO,'1',concluiu);
        gato(cena,t,x,0,faixa(t,.35,1.55)?1:0);
        if(abriu&&!concluiu){
            faixaArcade(122,99,396,180);
            tx('Quanto é 7 × 8?',320,124,15,'#fff','center');
            const foco=t<2.9?0:1;
            ['A) 54','B) 56','C) 62','D) 64'].forEach((rotulo,i)=>{
                const y=134+i*27, ativo=i===foco;
                molduraPixel(149,y,342,24,ativo?ARCADE_UI.primary:ARCADE_UI.secondary,
                    ativo?(acertou?ARCADE_UI.good:ARCADE_UI.gold):ARCADE_UI.edge,3);
                tx(acertou&&ativo?rotulo+'  ✓':rotulo,160,y+17,11,'#fff');
            });
            if(acertou) tx('✓ Correto!  ·  X CONTINUAR',320,268,11,ARCADE_UI.good,'center');
        }
        if(concluiu) marco('RESPOSTA REGISTRADA',324,CHAO-63,ARCADE_UI.good);
        const b=comando(16,'JOYSTICK',faixa(t,2.9,3.32),cena.cor,'▲▼');
        comando(b,'CONFIRMAR',faixa(t,4.35,4.7)||faixa(t,5.85,6.2),cena.cor,'X');
        return t<1.55?'Aproxime-se de uma caixa para abrir a pergunta.':'Use o joystick para selecionar a resposta e X para confirmar.';
    }

    function artico(cena,t){
        const abriu=t>=3.1, pegou=t>=5.38;
        const x=caminho(t,.35,2.6,123,310)+caminho(t,3.45,6.15,0,225);
        chave(218,CHAO,'1',t>=1.6);
        chave(312,CHAO,'2',abriu);
        const porta=abriu?88*(1-clamp((t-3.1)/.42,0,1)):88;
        bloco('#7d8aa0',385,CHAO-88,16,porta);
        bloco('#afc7df',382,CHAO-93,22,5);
        if(!abriu) bloco('#ffdc8f',390,CHAO-38,6,7);
        if(abriu&&!pegou) drawFio(469,CHAO-22,.9);
        if(pegou) marco('+ FIO DOURADO',468,CHAO-62);
        gato(cena,t,x,0,faixa(t,.35,2.6)||faixa(t,3.45,6.15)?1:0);
        const b=comando(16,'PORTA  '+(abriu?'ABERTA':'FECHADA'),abriu,cena.cor);
        comando(b,'FIO DOURADO',pegou,cena.cor);
        return abriu?'Acerte todas as perguntas da fase e recolha o Fio Dourado.':'No Ártico, cada par de respostas certas abre uma porta.';
    }

    function viagem(cena,t){
        const passou=t>=1.46, encontrou=t>=2.72, voou=t>=5.2;
        const x=caminho(t,.3,5.2,82,488);
        const flag=175, npc=322;
        bloco('#c9b6e8',flag,CHAO-44,3,44);
        bloco(passou?'#3ddc84':'#888',flag+3,CHAO-44,18,12);
        gato(cena,t,npc,0,0,false,-1,CHAO,'branco');
        tx(encontrou?'SÍRIA ✓':'SÍRIA',npc,CHAO-55,12,'#fff','center');
        const px=voou?caminho(t,5.2,6.78,488,706):488;
        const py=voou?caminho(t,5.2,6.78,CHAO,142):CHAO;
        drawPlane(px,py);
        if(!voou){
            tx('PORTAL',488,CHAO-84,12,'#fff','center');
            gato(cena,t,x,0,faixa(t,.3,5.2)?1:0);
        }
        if(voou){
            faixaArcade(390,99,206,42,ARCADE_UI.gold);
            tx('FASE CONCLUÍDA!',493,125,13,ARCADE_UI.gold,'center');
        }
        const b=comando(16,'CHECKPOINT',passou,cena.cor);
        const c=comando(b,'NOVA SKIN',encontrou,cena.cor);
        comando(c,'PRÓXIMA FASE',voou,cena.cor);
        return t<2.67?'Passe pela bandeira para marcar seu ponto de retorno.':
            t<5.2?'Encontre gatos para liberar skins. Com o fio, vá ao portal.':'Conclua a fase e siga para a próxima de avião.';
    }

    function progresso(cena,t){
        const aberta=t>=2.1, pct=Math.round(caminho(t,.2,2.1,52,64));
        const x=caminho(t,.2,2.1,118,240);
        gato(cena,t,x,0,faixa(t,.2,2.1)?1:0);
        if(aberta){
            faixaArcade(318,109,264,157,cena.cor);
            tx('RADAR · JAPÃO',338,134,14,cena.cor);
            tx('Vidas 3 · Pontos 12,5',338,161,12);
            tx('Perguntas 2/4 · Patas 6',338,184,12);
            tx('Progresso da fase: '+pct+'%',338,207,12);
            bloco(ARCADE_UI.trim,338,221,220,9);
            bloco(ARCADE_UI.gold,338,221,220*pct/100,9);
            tx('Também anuncia o progresso em voz alta.',338,251,8,ARCADE_UI.muted);
        }
        comando(16,'PROGRESSO',faixa(t,2.1,2.55),cena.cor,'△');
        return 'Aperte o triângulo para conferir o progresso, os pontos e as vidas.';
    }

    function pausa(cena,t){
        const parada=faixa(t,1.65,5.05), tempoGato=parada?1.65:t>=5.05?t-3.4:t;
        const x=caminho(tempoGato,.3,3.45,133,450);
        gato(cena,tempoGato,x,0,faixa(tempoGato,.3,3.45)?1:0);
        inimigo(2,tempoGato,caminho(tempoGato,.3,3.45,545,490),CHAO);
        if(parada){
            bloco('#0e071cbd',0,84,W,222);
            faixaArcade(185,97,270,182,cena.cor);
            tx('JOGO PAUSADO',320,128,15,ARCADE_UI.light,'center');
            ['Retomar jogo','Reiniciar fase','Trocar skin','Configurações'].forEach((v,i)=>{
                molduraPixel(211,139+i*31,218,25,i?ARCADE_UI.secondary:ARCADE_UI.primary,
                    i?ARCADE_UI.edge:ARCADE_UI.gold,3);
                tx(v,320,156+i*31,11,'#fff','center');
            });
        }
        comando(16,t<5.05?'PAUSAR':'RETOMAR',faixa(t,1.65,2.05)||faixa(t,5.05,5.45),cena.cor,'★');
        return 'Aperte a estrela para pausar. Aperte de novo para retomar.';
    }

    function chefe(cena,t){
        const alerta=t<1.35, chao=BA.GY;
        const bx=caminho(t,1.35,2.47,500,385), saltou=alturaPulo(t,1.8,95);
        const x=caminho(t,.3,2.43,214,145);
        const saiu=caminho(t,3.5,4.4,0,118);
        const gatoX=x+saiu;
        const altura=saltou-caminho(t,3.65,4.42,0,95);
        const ataque=t>=4.58, acerto=t>=5.2;
        const av=caminho(t,1.92,2.94,375,28);
        if(alerta){
            bloco('#9c245850',248,chao-57,297,57);
            tx('!',bx,chao-138,23,cena.cor,'center');
        }
        if(faixa(t,1.92,2.94)){
            g.fillStyle='#ff5a8c'; g.beginPath(); g.moveTo(av-13,chao); g.lineTo(av+13,chao); g.lineTo(av,chao-22); g.closePath(); g.fill();
        }
        // Sprite do próprio chefe, animado sem ler ou trocar o estado da luta.
        const frame=S.calm||!faixa(t,1.35,2.47)?0:Math.floor(t*13)%RUN_N;
        g.save(); g.translate(bx,chao); g.scale(-2,2);
        g.drawImage(bossFrame(frame,0),-64,-58,100,64);
        g.restore();
        gato(cena,t,gatoX,Math.max(0,altura),faixa(t,.3,2.43)?-1:faixa(t,3.5,4.4)?1:0,
            (saltou>95||faixa(t,1.8,2.2)||faixa(t,3.65,4.42)),t<3.5?-1:1,chao);
        if(ataque&&!acerto) drawBall(caminho(t,4.58,5.2,gatoX+17,bx-18),chao-18,7);
        if(acerto) marco('−'+DMG_YARN+' HP',bx,chao-122,cena.cor);
        faixaArcade(52,96,258,48,cena.cor);
        const hp=BOSS_HP-(acerto?DMG_YARN:0);
        tx('CACHORRÃO  '+hp+'/'+BOSS_HP,68,116,12,cena.cor);
        bloco(ARCADE_UI.trim,68,124,225,8);
        bloco('#e0245e',68,124,225*hp/BOSS_HP,8);
        const b=comando(16,'PULAR',faixa(t,1.8,2.18),cena.cor,'X');
        comando(b,'ATACAR',faixa(t,4.58,4.95),cena.cor,'□');
        return t<3.91?'Desvie da investida e da onda. Use as plataformas como refúgio.':'Acerte o Cachorrão com novelos. Só eles tiram vida do chefe.';
    }

    function trecho(cena,indice,tempo,decorrido){
        if(cena.arena) drawArena();
        else {
            const cam={x:(cena.fase===5?1440:0)+(S.calm?0:tempo*8),y:cena.fase===5?554:0};
            bg(cena.fase,cam,H,840,3790);
            plataforma(cena,0,CHAO,W,22);
        }
        corDeCena();
        bloco(ARCADE_UI.ink,0,307,W,53);
        const dica=cena.desenho(cena,tempo);

        faixaArcade(12,9,W-24,77,cena.cor);
        tx(cena.lugar.toUpperCase()+'  /  '+SKIN_NAME[cena.gato],26,28,11,cena.cor);
        const numero=String(indice+1).padStart(2,'0');
        tx(LINHA_DO_TEMPO[indice].toUpperCase()+'  ·  '+numero+'/09',W-26,28,10,ARCADE_UI.muted,'right');
        tx(cena.assunto,26,49,17,ARCADE_UI.light);
        wrap(dica,W-67,11).slice(0,2).forEach((linha,i)=>tx(linha,26,65+i*14,11));
        tx('Qualquer comando volta ao jogo',W-16,332,10,ARCADE_UI.muted,'right');

        const largura=(W-32-4*(CENAS.length-1))/CENAS.length;
        CENAS.forEach((item,i)=>{
            const x=16+i*(largura+4), p=clamp((decorrido-INICIOS_MS[i])/DURACOES_MS[i],0,1);
            bloco(ARCADE_UI.trim,x,348,largura,4);
            bloco(item.cor,x,348,largura*p,4);
        });
    }

    function desenhar(agora){
        if(inicio===null) return;
        const decorrido=Math.max(0,agora-inicio);
        g.save();
        try {
            g.imageSmoothingEnabled=false;
            if(decorrido<ABERTURA_MS){
                abertura(decorrido/1000);
                passagem(decorrido/1000,ABERTURA_MS/1000);
            } else if(decorrido<FIM_ETAPAS_MS){
                const desde=decorrido-ABERTURA_MS;
                const indice=DURACOES_MS.findIndex((_,i)=>desde<INICIOS_MS[i+1]);
                const local=desde-INICIOS_MS[indice], duracao=DURACOES_MS[indice];
                trecho(CENAS[indice],indice,local/duracao*ROTEIRO_S,desde);
                passagem(local/1000,duracao/1000);
            } else {
                const t=(decorrido-FIM_ETAPAS_MS)/1000;
                encerramento(t);
                passagem(t,ENCERRAMENTO_MS/1000);
            }
        } finally {
            g.restore();
        }
    }
    return {ativa:()=>inicio!==null,sair,atualizar,desenhar};
})();
