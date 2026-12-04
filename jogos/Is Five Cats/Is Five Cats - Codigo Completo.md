# Is Five Cats: Em Busca do Fio Sagrado

Versão 5.9.2. A interface continua roxa, com a pixel art original, e foi adaptada para a botoeira do fliperama.

## Correções da versão 5.8

- A última vida perdida para uma onda do Cachorrão retorna ao Ártico sem exceção.
- O quiz explica a resposta apenas depois do acerto, e o progresso não cobre a explicação.
- O jogo congela enquanto o aviso de girar o celular está visível, inclusive durante os créditos obrigatórios.

## Como jogar

Extraia o ZIP inteiro e abra `index.html`. Se o navegador bloquear a leitura de arquivos locais, abra um terminal na pasta que contém o HTML, rode `python -m http.server 8000` e acesse `http://localhost:8000`.

Conecte a botoeira USB ao computador. Com o jogo em foco, pressione um botão ou mova o joystick para que o navegador detecte o controle. Em celulares, o jogo mantém os controles de toque na horizontal.

| Comando | Ação |
|---|---|
| Joystick ← / → | Andar nas fases e navegar lateralmente nos menus |
| Joystick ↑ / ↓ | Navegar pelos menus e selecionar uma alternativa nas perguntas |
| × (X / cruz) | Pular na partida (segure para saltar de novo a cada pouso); confirmar a seleção ou avançar diálogos |
| □ (quadrado) | Atacar com um novelo quando o ataque estiver liberado; consome uma moeda-pata |
| △ (triângulo) | Consultar o progresso, com leitura em voz alta quando disponível |
| ★ (estrela) | Pausar ou retomar o tutorial, as fases e a batalha final |

## Calibrar o fliperama (Modo Desenvolvedor)

No menu, abra **Modo Dev**, entre com a senha habitual e selecione **Calibrar fliperama**. A calibração não aparece nas Configurações comuns e não tem atalho direto. Ao salvar ou voltar, você retorna ao painel do Modo Dev; os perfis salvos na versão 5.9 continuam compatíveis.

1. Se a placa é um **Controle USB (Gamepad)**, conecte e acione uma botoeira para o navegador detectá-la. Selecione o dispositivo, solte tudo e clique em **Registrar repouso** com o joystick no centro.
2. Se a placa se comporta como um teclado, selecione **Placa que envia teclas**. Neste modo, não é preciso registrar repouso.
3. Clique em **Calibrar os 9 comandos**. Siga a sequência indicada: acione um comando por vez, solte e aguarde. As linhas também permitem ajustar ou limpar um comando individualmente. Para USB, o painel mostra a leitura ao vivo, aceita eixos, botões e POV/Hat e deixa selecionar o sinal manualmente se houver sinais simultâneos.
4. Use **Aplicar e salvar**. A configuração é guardada no mesmo navegador e endereço. **Exportar perfil** cria um JSON para backup ou para usar em outro computador. **Importar perfil JSON** também aceita um perfil USB exportado da calibração de referência; confira se o controle corresponde e salve para aplicar. Se o navegador impedir a gravação, a configuração fica apenas na sessão: exporte o JSON para restaurar depois.
5. **Restaurar padrão → Aplicar e salvar** remove a calibração. Antes de calibrar, os controles existentes funcionam normalmente. Para USB, um perfil vale para o dispositivo identificado; se dois dispositivos iguais estiverem conectados, desconecte o que não estiver usando para evitar entradas ambíguas.

| Entrada | Ação no Is Five Cats |
|---|---|
| UP / DOWN / LEFT / RIGHT | Navegar (menus e perguntas) e andar para os lados na partida |
| K1 | Voltar na interface (mesma ação do Esc no jogo) |
| K2 | Atacar (quadrado) |
| K3 | Ver progresso (triângulo) |
| K4 | Pular / confirmar (X) |
| L1 | Pausar / retomar (estrela) |

No WePlay, atualize apenas os arquivos da pasta do próprio **Is Five Cats** e use o inicializador normal com Python para manter a integração de retorno dos jogos. Se você já embutiu a integração no HTML para uso direto por arquivo, preserve a linha que carrega `voltar-fliperama.js`. O ZIP é do jogo, não altera o menu nem os outros jogos.

### Várias ações no mesmo botão

Em **Modo Dev → Calibrar fliperama**, abra a coluna **Ações** na linha do comando e marque as opções desejadas. Por exemplo, em K4 mantenha **Pular / confirmar** e adicione **Atacar** e **Ver progresso**. A mesma pressão aciona as três ações quando disponíveis. Pulo e ataque continuam sujeitos às regras da partida; o progresso aparece uma vez por pressão.

- O sinal físico e as ações são separados. Não é preciso recalibrar para adicionar ações, e os perfis da v5.9.1 continuam compatíveis.
- Você pode deixar uma entrada calibrada sem ação. Direções opostas e Pausar/Voltar no mesmo comando se substituem para não gerar duas ordens contraditórias.
- Em menus, confirmar não vale como salto. Se a ação pausar ou trocar de tela, pulo e ataque não vazam para a tela seguinte.
- A personalização é do Is Five Cats, não altera a senha do Modo Dev nem o retorno configurado separadamente no WePlay.

## Demonstração automática

Após 20 segundos de inatividade nas telas compatíveis, o jogo abre uma demonstração visual de 50 segundos, com abertura pelo mapa, nove capítulos e revisão dos comandos. Ela mostra como andar, pular pelas plataformas, pegar moedas-patas, atacar, responder com o joystick e ×, liberar portas e Fios Dourados, viajar entre fases, trocar personagens, consultar progresso, pausar e enfrentar o Cachorrão. Interaja com a botoeira ou com a tela para voltar ao ponto anterior, sem perder a partida.

## Créditos

A opção **Créditos** fica no menu principal. Os nomes sobem em rolagem e ficam parados no fim para facilitar a leitura. A música original “De Volta ao Lar” toca nos créditos do menu e do final quando o som está ligado. Quando a aventura termina, os créditos aparecem obrigatoriamente antes do registro da pontuação no ranking, com avanço liberado após 10 segundos. Com movimento reduzido, os nomes aparecem de uma vez.

**Programação:** Laura de Souza e Miguel Gomes.  
**Design:** Isabella Faria, Sarah Henriques e Thaís Lavínia.

## Banco de perguntas

São **417 perguntas jogáveis** nas cinco fases, com quatro alternativas e explicação: 191 no Fácil, 113 no Médio e 113 no Difícil. Cada fase continua com a mesma quantidade de caixas por partida da versão anterior. O jogo sorteia as perguntas e embaralha as alternativas, preservando a resposta correta.

Com o banco padrão, nenhuma pergunta reaparece nas cinco partidas seguintes da mesma dificuldade e fase. O jogo também compara os últimos 16 conjuntos e evita repetir um conjunto inteiro quando encontra outra combinação disponível. As perguntas de uma fase só entram no histórico quando o jogador chega nela. Reiniciar uma fase na mesma partida mantém o conjunto. O jogo guarda o histórico no armazenamento local do navegador; se ele estiver bloqueado, o controle de repetições vale enquanto a página estiver aberta.

O Banco de Perguntas fica no Modo Desenvolvedor. A atualização preserva perguntas personalizadas e acrescenta as novas. Se você editar o banco e deixar uma fase com menos perguntas do que o necessário para seis lotes, o jogo repete somente o mínimo necessário.

## Opções de teste no Modo Desenvolvedor

- **Imortalidade:** impede dano. Se o gato cair para fora do mapa, volta ao checkpoint sem perder pontos.
- **Munição infinita:** permite atacar sem gastar o estoque de moedas-patas. O contador mostra ∞ enquanto estiver ligada.
- **Derrotar o Cachorrão:** aparece habilitado durante a batalha. Encerra a luta na hora e mantém a sequência normal da vitória e dos créditos.

Os dois modos ficam ativos somente na sessão e são desligados ao sair da autenticação do Modo Desenvolvedor.

## Arquivos principais

- `index.html`: abre o jogo.
- `css/style.css`: interface e controles de toque.
- `js/input.js`: leitura dos comandos e controles padrão.
- `js/arcade-sinais.js`, `js/arcade-perfil.js`, `js/arcade-calibracao.js`: detecção, perfil e tela de calibração.
- `js/perguntas.js`: expansão dos bancos de perguntas.
- `js/ui.js`: menu, créditos, tutorial, perguntas, ranking e diálogos.
- `js/cutscene.js`: demonstração automática.
- `js/game.js`, `js/entities.js`, `js/config.js`: fases, física, personagens e dados.
- `js/arte.js`, `js/assets.js`, `js/audio.js`, `assets/sprites/`: arte e áudio.
- `Is Five Cats - Codigo Completo.md`: cópia dos fontes desta versão para consulta.

## Código completo dos arquivos

### `css/style.css`

```css
/* Is Five Cats · identidade arcade da interface */
:root {
    --bg: #efe6fa;
    --fg: #1c0b30;
    --arcade-ink: #10071f;
    --arcade-panel: #170a2c;
    --arcade-edge: #8153b3;
    --arcade-light: #e8b8f8;
    --arcade-trim: #311750;
    --arcade-primary: #6723af;
    --arcade-secondary: #361859;
    --arcade-hover: #592582;
    --arcade-gold: #ffd36b;
    --arcade-muted: #c9b6e8;
    box-sizing: border-box;
    padding-top: env(safe-area-inset-top, 0px);
    padding-bottom: env(safe-area-inset-bottom, 0px);
}
@media (prefers-color-scheme: dark) {
    :root:not([data-theme="light"]) { --bg: #08060e; --fg: #f1e4ff; }
}
:root[data-theme="dark"] { --bg: #08060e; --fg: #f1e4ff; }

html { scroll-padding-top: env(safe-area-inset-top, 0px); }

body {
    margin: 0;
    background: var(--bg);
    color: var(--fg);
    font: 13px monospace;
    display: flex;
    flex-direction: column;
    align-items: center;
}

canvas {
    width: min(100%, 960px);
    aspect-ratio: 16/9;
    image-rendering: pixelated;
    background: #07040d;
    display: block;
    touch-action: none;
    border-radius: 8px;
    box-shadow: 0 4px 18px rgba(168,56,248,0.35), 0 0 0 2px var(--arcade-edge);
    margin-top: 10px;
}

/* v4.9: regras antigas do #pad substituídas pelo bloco "BOTÕES VIRTUAIS" no fim deste arquivo */

p { margin: 4px 10px; text-align: center; max-width: 800px; line-height: 1.5; }
body.big{font-size:17px} /* texto grande também no HTML */

/* DEV MODE: botão discreto + modal de senha/painel */
#dev-ov{position:fixed;inset:0;z-index:10001;display:none;align-items:center;justify-content:center;background:rgba(8,6,14,.86)}
#dev-ov.on{display:flex}
.dev-box{background:var(--arcade-panel);border:2px solid var(--arcade-edge);border-radius:3px;padding:16px 20px;width:min(92vw,460px);max-height:90vh;overflow:auto;color:#f6e9ff;font:13px monospace;box-sizing:border-box}
.dev-box h2{margin:0 0 10px;font-size:16px;color:var(--arcade-light)}
.dev-box h3{margin:12px 0 6px;font-size:12px;color:#c58bff}
.dev-box label{display:block;margin-bottom:4px}
.dev-box input{width:100%;box-sizing:border-box;padding:8px;font:15px monospace;background:#08060e;color:#fff;border:1px solid var(--arcade-edge);border-radius:2px}
.dev-box button{background:var(--arcade-secondary);color:#fff;border:1px solid var(--arcade-edge);border-radius:2px;font:12px monospace;padding:7px 10px;cursor:pointer}
.dev-box button:hover,.dev-box button:focus-visible{background:var(--arcade-hover)}
.dev-box button.sel{background:var(--arcade-primary);box-shadow:0 0 0 2px var(--arcade-gold)}
.dev-row{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
#dev-err{color:#ff8fc0;min-height:16px;margin-top:6px}#dev-msg{color:#8ff0b0;min-height:16px;margin:10px 0 0;text-align:left}
/* ACESSIBILIDADE: Redução de Efeitos Visuais (também no HTML) */
body.calm canvas{box-shadow:0 0 0 2px var(--arcade-edge)}
body.calm *{transition:none!important;animation:none!important}
/* ===== v3.3 · CORREÇÃO DO BOTÃO "MODO DEV" (BUG DE UI) =====
   Antes: left:6px; bottom:6px (canto inferior esquerdo) -> podia ficar fora da área visível (barra do navegador, home indicator, página alta).
   Agora: position:fixed ancorado no canto SUPERIOR DIREITO do viewport, respeitando a safe-area (notch), com z-index 10000 (acima de tudo). */
#dev-btn{position:fixed;top:max(15px,calc(env(safe-area-inset-top,0px) + 8px));right:max(15px,calc(env(safe-area-inset-right,0px) + 8px));left:auto;bottom:auto;z-index:10000;background:rgba(21,9,42,.9);color:var(--arcade-muted);border:1px dashed #8a6ac0;border-radius:2px;font:11px monospace;padding:5px 9px;opacity:.9;cursor:pointer;max-width:calc(100vw - 30px);box-sizing:border-box}
#dev-btn:hover,#dev-btn:focus-visible{opacity:1;background:var(--arcade-secondary)}
#dev-btn.ok{color:#8ff0b0;border-color:#3a8a5a}
#dev-ov{z-index:10001} /* o modal da senha fica acima do botão e da tela do gerenciador */

/* ===== v3.4 · GERENCIADOR DE PERGUNTAS (só acessível pelo painel do Modo DEV) ===== */
[hidden]{display:none!important}
#qm-app{position:fixed;inset:0;z-index:9000;background:#08060e;color:#f6e9ff;font:14px monospace;box-sizing:border-box}
#qm-app{display:flex;flex-direction:column;overflow:hidden}
.qm-head{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:12px 130px 10px 16px;border-bottom:2px solid var(--arcade-secondary);background:var(--arcade-panel)} /* padding-right reserva espaço para o botão DEV fixo */
.qm-head h1{margin:0;font-size:18px;color:var(--arcade-light);flex:1 1 auto}
.qm-head .ver{color:#8d7bb0;font-size:11px}
.qm-actions{display:flex;flex-wrap:wrap;gap:6px}
#qm-app button{background:var(--arcade-secondary);color:#fff;border:1px solid var(--arcade-edge);border-radius:2px;font:12px monospace;padding:7px 10px;cursor:pointer}
#qm-app button:hover,#qm-app button:focus-visible{background:var(--arcade-hover)}
#qm-app button.sel{background:var(--arcade-primary);box-shadow:0 0 0 2px var(--arcade-gold)}
#qm-app button.danger{background:#6b1646;border-color:#ff9ec7}
#qm-app button.danger:hover,#qm-app button.danger.arm{background:#c4175f}
#qm-status{min-height:20px;padding:6px 16px;font-size:12px;color:#8ff0b0}
#qm-status.bad{color:#ff8fc0}
.qm-main{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:minmax(0,1.5fr) minmax(300px,1fr);gap:14px;padding:0 16px 16px}
.qm-left,.qm-right{min-height:0;overflow:auto;background:var(--arcade-ink);border:1px solid var(--arcade-trim);border-radius:3px;padding:12px}
#qm-tabs{display:flex;flex-wrap:wrap;gap:6px}
#qm-info{color:#b79be0;font-size:12px;margin:8px 0}
#qm-list h3{margin:14px 0 6px;font-size:13px;color:#c58bff;border-bottom:1px solid var(--arcade-trim);padding-bottom:3px}
.qm-item{background:#1a0c33;border:1px solid var(--arcade-trim);border-radius:2px;padding:8px 10px;margin-bottom:8px}
.qm-top{display:flex;gap:8px;align-items:flex-start;justify-content:space-between}
.qm-q{font-weight:bold;color:#fff;margin:2px 0 4px;overflow-wrap:anywhere}
.qm-badge{display:inline-block;font-size:10px;color:var(--arcade-light);background:#2f1659;border-radius:3px;padding:1px 5px;margin-right:4px}
.qm-opts{margin:4px 0 0;padding:0;list-style:none;font-size:12px;color:var(--arcade-muted)}
.qm-opts li{padding:1px 0;overflow-wrap:anywhere}
.qm-opts li.ok{color:#8ff0b0;font-weight:bold}
.qm-exp{font-size:11px;color:#9f86c8;margin-top:4px;overflow-wrap:anywhere}
.qm-empty{color:#8d7bb0}
.qm-right h2{margin:0 0 8px;font-size:15px;color:var(--arcade-light)}
.qm-right label{display:block;margin:8px 0 3px;font-size:12px;color:#c58bff}
.qm-right input[type=text],.qm-right select,.qm-right textarea{width:100%;box-sizing:border-box;padding:7px;font:13px monospace;background:#08060e;color:#fff;border:1px solid var(--arcade-edge);border-radius:2px}
.qm-right textarea{min-height:64px;resize:vertical}
.qm-opt{display:flex;align-items:center;gap:6px;margin-top:5px}
.qm-opt input[type=radio]{flex:0 0 auto;width:18px;height:18px;accent-color:var(--arcade-primary)}
.qm-opt b{flex:0 0 auto;color:var(--arcade-light)}
.qm-hint{font-size:11px;color:#8d7bb0;margin:4px 0 0}
.qm-right button[type=submit]{margin-top:12px;width:100%;padding:10px;font-size:14px;font-weight:bold}
@media (max-width:820px){
  .qm-main{grid-template-columns:1fr;overflow:auto;display:block}
  .qm-left,.qm-right{overflow:visible;margin-bottom:12px}
  .qm-head{padding-right:120px}
}
/* ===== v3.5 · TELA CHEIA + UI LIMPA =====
   - O canvas agora ocupa a altura útil da janela mantendo 16:9 (antes: máx. 960 px) e centraliza.
   - O texto de mapeamento de teclas do rodapé (#controls-desc) foi REMOVIDO do HTML.
   - Os botões na tela (#pad) só aparecem em dispositivos de toque (em desktop o visual fica limpo; teclado continua igual).
   - Modo tela cheia: classe body.fs (Fullscreen API) ou body.fs.pseudo (alternativa para iOS/Safari sem Fullscreen API). */
#bar{width:min(100%,calc((100vh - 44px)*16/9));display:flex;justify-content:flex-start;align-items:center;gap:6px;margin-top:6px}
/* ★ CORREÇÃO UI PAUSE (v3.6): na v3.5 o botão PAUSE ficava dentro do #pad, que é display:none em desktop (mouse/teclado) -> sumia do gameplay.
   Agora ele mora na barra superior (#bar), que sempre aparece, e em tela cheia a barra vira um overlay fixo (z-index 10000) no canto superior esquerdo. */
#pause-btn{background:var(--arcade-secondary);color:#fff;border:1px solid var(--arcade-edge);border-radius:2px;font:bold 12px monospace;padding:6px 12px;cursor:pointer;box-shadow:0 2px 0 #1a0833}
#pause-btn:hover,#pause-btn:focus-visible{background:var(--arcade-hover)}
#pause-btn:active{transform:translateY(2px);box-shadow:none}
body.big #pause-btn{font-size:15px}
canvas{width:min(100%,calc((100vh - 44px)*16/9));width:min(100%,calc((100dvh - 44px)*16/9));margin-top:4px}
body.fs{background:#000;height:100vh;height:100dvh;overflow:hidden;justify-content:center}
/* ★ CORREÇÃO UI PAUSE: em tela cheia a barra NÃO é mais escondida; fica fixa por cima do canvas com o botão PAUSE sempre acessível */
body.fs #bar{display:flex;position:fixed;top:max(6px,env(safe-area-inset-top,0px));left:max(6px,env(safe-area-inset-left,0px));width:auto;margin:0;z-index:10000;opacity:.55}
body.fs #bar:hover,body.fs #bar:focus-within{opacity:1}
/* v4.8: botão "(F) tela cheia" removido da UI (a tela cheia é automática) */
body.fs canvas{width:min(100vw,calc(100vh*16/9));width:min(100vw,calc(100dvh*16/9));margin:0;border-radius:0;box-shadow:none}
/* v4.7: proporção 16:9 garantida e centralizada em tela cheia (sem esticar/achatar os sprites de 128 px nem a UI) */
body.fs canvas{aspect-ratio:16/9;height:auto;max-width:100vw;max-height:100vh;max-height:100dvh;margin:auto}
body.fs #dev-btn{opacity:.15}
body.fs #dev-btn:hover,body.fs #dev-btn:focus-visible{opacity:1}
body.fs.pseudo #bar{display:flex;position:fixed;top:max(6px,env(safe-area-inset-top,0px));left:max(6px,env(safe-area-inset-left,0px));width:auto;margin:0;z-index:10000;opacity:.45}
/* ===== v4.0 · tags de dificuldade e filtro no Banco de Perguntas ===== */
.qm-badge.dif-facil{background:#14502e;color:#b9f5d0}
.qm-badge.dif-medio{background:#6b4d0e;color:#ffe3a0}
.qm-badge.dif-dificil{background:#6b1646;color:#ffc2dc}
#qm-dif-tabs{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.qm-req{color:#ff8fc0}

/* =====================================================================================================
   ★ v4.9 · CSS DOS BOTÕES VIRTUAIS (gamepad touch) + RESPONSIVIDADE MOBILE
   - body.touch  : celular/tablet detectado em JS ('ontouchstart' in window || navigator.maxTouchPoints > 0). No desktop NADA disso se aplica.
   - body.pad-on : o overlay só aparece durante a jogabilidade (não cobre menus, quiz nem diálogos).
   - Escala: canvas = min(100vw, 100dvh*16/9) (16:9 sem distorcer os sprites de 128 px); botões em vmin (acompanham o menor lado da tela).
   ===================================================================================================== */
#pad,#rotate-overlay{display:none}
html.touch{overflow:hidden;height:100%;overscroll-behavior:none}
body.touch{margin:0;width:100%;height:calc(100vh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));height:calc(100dvh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));
  overflow:hidden;justify-content:center;background:#000;overscroll-behavior:none;touch-action:none;
  -webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;
  --pb:clamp(56px,19vmin,104px)}
body.touch canvas{width:min(100vw,calc(100vh*16/9));width:min(100vw,calc(100dvh*16/9));margin:0;border-radius:0;box-shadow:none;touch-action:none;-webkit-touch-callout:none}
body.touch #bar{display:flex;position:fixed;top:max(6px,env(safe-area-inset-top,0px));left:max(6px,env(safe-area-inset-left,0px));width:auto;margin:0;z-index:10000;opacity:.6}
body.touch #pause-btn{min-width:42px;height:36px;padding:0 10px;font-size:17px;line-height:1;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
body.touch.pad-on #pad{display:block}
#pad{position:fixed;left:0;right:0;top:0;bottom:0;pointer-events:none;z-index:9000;touch-action:none;-webkit-user-select:none;user-select:none}
#pad .dpad-left,#pad .actions-right{position:absolute;bottom:max(14px,calc(env(safe-area-inset-bottom,0px) + 8px));display:flex;align-items:flex-end;gap:calc(var(--pb)*.3)}
#pad .dpad-left{left:max(14px,calc(env(safe-area-inset-left,0px) + 10px))}
#pad .actions-right{right:max(14px,calc(env(safe-area-inset-right,0px) + 10px))}
#pad button.touch-btn{pointer-events:auto;box-sizing:border-box;width:var(--pb);height:var(--pb);margin:0;padding:0;border-radius:50%;
  background:rgba(74,19,128,.5);border:2px solid rgba(216,152,248,.75);color:#fff;font:bold calc(var(--pb)*.4)/1.05 monospace;text-align:center;
  box-shadow:0 3px 0 rgba(26,8,51,.55);touch-action:none;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;cursor:pointer}
#pad button.touch-btn .ico{display:block;line-height:1}
#pad button.touch-btn small{display:block;font-size:calc(var(--pb)*.15);letter-spacing:.5px;margin-top:2px;opacity:.9}
#pad button.action-btn{width:calc(var(--pb)*1.1);height:calc(var(--pb)*1.1)}
#pad button.action-btn .ico{font-size:calc(var(--pb)*.4)}
#pad button.touch-btn.on{background:rgba(168,56,248,.78);border-color:#fff;transform:scale(.94);box-shadow:none}
#pad button#radar-btn{position:absolute;right:0;bottom:calc(var(--pb)*1.1 + 12px);width:calc(var(--pb)*.62);height:calc(var(--pb)*.62);background:rgba(106,43,196,.45);border-color:rgba(224,176,255,.7)}
#pad button#radar-btn .ico{font-size:calc(var(--pb)*.24)}
#pad button#radar-btn small{font-size:calc(var(--pb)*.11);margin-top:0}
body.big #pad button.touch-btn small{font-size:calc(var(--pb)*.17)}
/* aviso de orientação (retrato -> girar para paisagem) */
body.touch #rotate-overlay:not([hidden]){display:flex}
#rotate-overlay{position:fixed;left:0;right:0;top:0;bottom:0;z-index:20000;background:#08060e;color:#f6e9ff;align-items:center;justify-content:center;text-align:center;padding:24px;box-sizing:border-box;-webkit-user-select:none;user-select:none}
#rotate-overlay .rot-box{max-width:420px}
#rotate-overlay h2{margin:10px 0 6px;font:bold 22px monospace;color:var(--arcade-light)}
#rotate-overlay p{font:14px/1.5 monospace;color:var(--arcade-muted);margin:6px auto 16px}
#rotate-overlay button{background:var(--arcade-secondary);color:#fff;border:1px solid var(--arcade-edge);border-radius:2px;font:bold 13px monospace;padding:11px 18px;touch-action:manipulation}
.rot-phone{font-size:64px;display:inline-block;animation:rotGire 2.4s ease-in-out infinite}
@keyframes rotGire{0%,15%{transform:rotate(0deg)}55%,85%{transform:rotate(-90deg)}100%{transform:rotate(0deg)}}
@media (max-height:380px){ #rotate-overlay .rot-phone{font-size:42px} #rotate-overlay h2{font-size:18px} }

/* ★ v5.1 · TECLADO (Desktop): anel de foco bem visível nos botões/campos HTML (Modo DEV, Banco de Perguntas, Pause) — navegação 100% sem mouse */
#dev-ov button:focus-visible,#dev-ov input:focus-visible,#qm-app button:focus-visible,#qm-app input:focus-visible,#qm-app select:focus-visible,#qm-app textarea:focus-visible,#pause-btn:focus-visible,#dev-btn:focus-visible{outline:3px solid var(--arcade-gold);outline-offset:2px}

/* Durante a demonstração, só o canvas precisa de atenção. */
body.demo #dev-btn { visibility: hidden; }

/* Acabamento dos painéis e da botoeira: mesmo relevo discreto dos botões no jogo. */
#pause-btn, .dev-box button, #qm-app button, #rotate-overlay button {
    box-shadow: inset 0 -2px 0 #130923, 0 2px 0 #10071f;
}
.dev-box, .qm-head, #rotate-overlay .rot-box {
    box-shadow: inset 0 3px 0 var(--arcade-trim);
}
#rotate-overlay .rot-box {
    padding: 12px 18px 14px;
    border: 1px solid var(--arcade-edge);
    background: var(--arcade-panel);
}
#pad button.touch-btn {
    border-radius: 12%;
    background: rgba(54,24,89,.72);
    border-color: rgba(232,184,248,.75);
}
#pad button#radar-btn {
    background: rgba(54,24,89,.72);
    border-color: rgba(232,184,248,.75);
}
#pad button.touch-btn.on, #pad button#radar-btn.on {
    background: var(--arcade-primary); border-color: var(--arcade-gold);
}

/* Painel de manutenção, com a mesma paleta e molduras quadradas do jogo. */
#cal-dialogo{width:min(720px,calc(100vw - 30px));max-height:calc(100dvh - 26px);box-sizing:border-box;overflow:auto;margin:auto;background:#150c23;color:#f6e9ff;border:4px solid #a76bde;border-radius:0;box-shadow:6px 6px 0 #461984;overscroll-behavior:contain;padding:14px 17px;font:14px/1.4 monospace;text-align:left;touch-action:pan-y}
#cal-dialogo::backdrop{background:#090511d9}
#cal-dialogo h2{margin:0 0 6px;color:#e8b8f8;font-size:22px}
#cal-dialogo p{margin:4px 0 8px}
#cal-dialogo label,#cal-dialogo small{display:block;color:#e7d1fc;margin:4px 0}
#cal-dialogo button,#cal-dialogo select,#cal-dialogo input{font:inherit;color:#fff;background:#432667;border:2px solid #9164bf;border-radius:0;max-width:100%;padding:4px 7px;cursor:pointer}
#cal-dialogo button:hover,#cal-dialogo button:focus-visible,#cal-dialogo select:focus-visible,#cal-dialogo input:focus-visible{outline:2px solid #ffd36b;outline-offset:2px;background:#633690}
#cal-dialogo output{display:block;color:#ffd577;min-height:1.5em;padding:4px 0}
#cal-dialogo table{width:100%;font:inherit;table-layout:auto;border-collapse:collapse;text-align:left}
#cal-dialogo td,#cal-dialogo th{border-bottom:1px solid #563882;padding:3px 4px}
#cal-dialogo td button{margin:1px 4px 1px 0}
#cal-dialogo .cal-botoes{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin:6px 0}
#cal-ativos{color:#cda9ed}
#cal-salvar{background:#6828a8!important}

#cal-dialogo .cal-lista-acoes{min-width:8em}
#cal-dialogo .cal-lista-acoes summary{cursor:pointer;color:#f6d386;padding:.3em .4em;background:#322044;border:1px solid #8757ad}
#cal-dialogo .cal-lista-acoes label{display:flex;align-items:center;gap:.4em;font-size:.92em}
#cal-dialogo .cal-lista-acoes input{width:1em;height:1em;flex:none;margin:0;accent-color:#b87cff}
```

### `index.html`

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<!-- v4.9 · MOBILE: sem zoom/pinça, ocupa a tela toda (inclusive área do notch) -->
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="theme-color" content="#08060e">
<link rel="icon" href="data:,">
<title>Is Five Cats: Em Busca do Fio Sagrado</title>
<meta name="description" content="Is Five Cats · Jogo de plataforma arcade 2D: Em Busca do Fio Sagrado">
<script>
(() => {
    let falhou = false;
    const mostrar = (texto, fatal = false) => {
        if (fatal && falhou) return;
        if (fatal) falhou = true;
        const atualizar = () => {
            const aviso = document.getElementById('boot-status');
            aviso.hidden = !texto;
            aviso.textContent = texto;
        };
        if (document.getElementById('boot-status')) atualizar();
        else document.addEventListener('DOMContentLoaded', atualizar, {once:true});
        if (fatal) console.error('[Is Five Cats]', texto);
    };
    window.inicioJogo = {
        get falhou() { return falhou; },
        erro: texto => mostrar(texto, true),
        pronto: () => { if (!falhou) mostrar(''); }
    };
    addEventListener('error', evento => {
        if (evento.target instanceof HTMLElement) {
            const arquivo = evento.target.getAttribute('src') || evento.target.getAttribute('href');
            if (arquivo && evento.target.matches('script, link[rel="stylesheet"]')) {
                mostrar('Falha ao carregar ' + arquivo + '. Extraia o ZIP inteiro e confira as pastas js/ e css/.', true);
            }
        } else if (evento.message && !document.getElementById('boot-status')?.hidden) {
            mostrar('Erro ao iniciar o jogo: ' + evento.message, true);
        }
    }, true);
})();
</script>
<link rel="stylesheet" href="css/style.css">
</head>
<body>

<!-- ★ v4.8 · UI LIMPA: o botão/legenda "(F) Tela cheia" foi REMOVIDO daqui; a tela cheia agora é automática no 1º clique/tecla (ver js/ui.js e startGame em js/game.js) -->
<div id="bar"><!-- ★ CORREÇÃO UI PAUSE (v3.6): botão PAUSE agora na barra superior (sempre visível durante o gameplay; escondido só em menus/cutscenes) -->
<button id="pause-btn" type="button" title="★ Pausar ou retomar" aria-label="Pausar o jogo" hidden>★ PAUSAR</button></div>
<p id="boot-status" role="status">Carregando Is Five Cats…</p>
<noscript>Ative o JavaScript do navegador para jogar.</noscript>
<canvas id="c" aria-label="Jogo Is Five Cats"></canvas>
<!-- ===== v4.9 · OVERLAY DE CONTROLES TOUCH (gamepad virtual): aparece só em celular/tablet durante a jogabilidade; CSS em "BOTÕES VIRTUAIS" e ouvintes touchstart/touchmove/touchend em js/ui.js ===== -->
<div id="pad" class="touch-overlay" aria-label="Controles de toque">
    <div class="dpad-left">
        <button id="btn-left" class="touch-btn" data-acao="esquerda" type="button" aria-label="Esquerda"><span class="ico">◄</span></button>
        <button id="btn-right" class="touch-btn" data-acao="direita" type="button" aria-label="Direita"><span class="ico">►</span></button>
    </div>
    <div class="actions-right">
        <button id="radar-btn" class="touch-btn mini" type="button" aria-label="Ver o progresso"><span class="ico">△</span><small>PROGRESSO</small></button>
        <button id="atk-btn" class="touch-btn action-btn" data-acao="atacar" type="button" aria-label="Atacar" style="display:none"><span class="ico">□</span><small>ATACAR</small></button>
        <button id="btn-jump" class="touch-btn action-btn" data-acao="pular" type="button" aria-label="Pular"><span class="ico">×</span><small>PULAR</small></button>
    </div>
</div>
<!-- v4.9 · AVISO DE ORIENTAÇÃO: pede para girar o celular quando aberto em retrato (portrait) -->
<div id="rotate-overlay" role="alert" hidden>
    <div class="rot-box">
        <div class="rot-phone" aria-hidden="true">📱</div>
        <h2>Gire o celular</h2>
        <p>Para jogar, coloque o aparelho na posição <b>horizontal</b> (paisagem).</p>
        <button id="rot-ignore" type="button">Jogar assim mesmo</button>
    </div>
</div>
<!-- v3.5 · LIMPEZA DE UI: o texto fixo com o mapeamento de teclas (antes <p id="controls-desc">) foi removido; as dicas agora aparecem no tutorial interativo -->

<!-- ===== v3.4 · BANCO DE PERGUNTAS (CRUD sobre o localStorage): oculto; só abre pelo painel do Modo DEV após a senha 1319# ===== -->
<div id="qm-app" hidden role="dialog" aria-modal="true" aria-label="Gerenciador de Perguntas">
  <div class="qm-head">
    <h1>🛠 Banco de Perguntas <span class="ver">v4.0 · Modo DEV</span></h1>
    <div class="qm-actions">
      <button id="qm-back" type="button">← Voltar ao Modo Desenvolvedor</button>
      <button id="qm-play" type="button">Fechar Banco</button>
      <button id="qm-reset" type="button" class="danger">Restaurar perguntas originais</button>
    </div>
  </div>
  <div id="qm-status" role="status"></div>
  <div class="qm-main">
    <section class="qm-left" aria-label="Lista de perguntas">
      <div id="qm-tabs"></div>
      <div id="qm-dif-tabs" aria-label="Filtro por dificuldade"></div>
      <p id="qm-info"></p>
      <div id="qm-list"></div>
    </section>
    <section class="qm-right" aria-label="Adicionar pergunta">
      <h2>Adicionar pergunta</h2>
      <form id="qm-form" autocomplete="off">
        <label for="qm-bank">Banco (onde a pergunta aparece)</label>
        <select id="qm-bank"></select>
        <label for="qm-subj">Matéria</label>
        <input id="qm-subj" type="text" list="qm-subjs" maxlength="30" placeholder="Ex.: História, Matemática, Inglês">
        <datalist id="qm-subjs"></datalist>
        <!-- v4.0 · TAG OBRIGATÓRIA de Ano Escolar / Dificuldade (filtra as perguntas por dificuldade no jogo) -->
        <label for="qm-dif">Ano escolar / Dificuldade <span class="qm-req" aria-hidden="true">* obrigatório</span></label>
        <select id="qm-dif" required>
          <option value="">— Selecione —</option>
          <option value="facil">Fácil · 6º/7º ano</option>
          <option value="medio">Médio · 8º/9º ano</option>
          <option value="dificil">Difícil · Ensino Médio</option>
        </select>
        <label for="qm-q">Pergunta</label>
        <textarea id="qm-q" maxlength="200" placeholder="Digite o enunciado"></textarea>
        <label>Alternativas (marque a correta)</label>
        <div class="qm-opt"><input type="radio" name="qm-a" value="0" aria-label="A é a correta" checked><b>A</b><input id="qm-o0" type="text" maxlength="50" aria-label="Alternativa A"></div>
        <div class="qm-opt"><input type="radio" name="qm-a" value="1" aria-label="B é a correta"><b>B</b><input id="qm-o1" type="text" maxlength="50" aria-label="Alternativa B"></div>
        <div class="qm-opt"><input type="radio" name="qm-a" value="2" aria-label="C é a correta"><b>C</b><input id="qm-o2" type="text" maxlength="50" aria-label="Alternativa C"></div>
        <div class="qm-opt"><input type="radio" name="qm-a" value="3" aria-label="D é a correta"><b>D</b><input id="qm-o3" type="text" maxlength="50" aria-label="Alternativa D"></div>
        <label for="qm-e">Explicação (opcional, mostrada ao acertar)</label>
        <input id="qm-e" type="text" maxlength="160">
        <p class="qm-hint">Cada pergunta vira uma caixa numerada na fase, na dificuldade escolhida. Se houver mais perguntas que o máximo de caixas que a fase comporta, o jogo sorteia as que aparecem a cada partida.</p>
        <button type="submit">＋ Adicionar pergunta</button>
      </form>
    </section>
  </div>
</div>

<!-- DEV MODE: botão de acesso + modal (senha em campo de texto convencional) e painel -->
<button id="dev-btn" type="button" title="Modo desenvolvedor">desenvolvedor</button>
<div id="dev-ov"><div class="dev-box" role="dialog" aria-modal="true" aria-label="Modo Desenvolvedor">
  <div id="dev-auth"><h2>Modo Desenvolvedor</h2>
    <label for="dev-pass">Senha</label><input id="dev-pass" type="password" autocomplete="off" spellcheck="false" maxlength="32">
    <div id="dev-err" role="alert"></div>
    <div class="dev-row"><button id="dev-ok" type="button">Entrar</button><button id="dev-cancel" type="button">Cancelar</button></div></div>
  <div id="dev-panel" hidden><h2>Painel do Desenvolvedor</h2>
    <h3>Seleção de fases (ignora bloqueio)</h3><div class="dev-row" id="dev-levels"></div>
    <h3>Personagem (troca livre, vale na hora)</h3><div class="dev-row" id="dev-skins"></div>
    <h3>Opções de teste (só nesta sessão)</h3>
    <div class="dev-row" aria-label="Opções de teste">
        <button id="dev-imortal" type="button" aria-pressed="false">Imortalidade: desligada</button>
        <button id="dev-infinita" type="button" aria-pressed="false">Munição infinita: desligada</button>
        <button id="dev-derrotar-boss" type="button" aria-describedby="dev-boss-dica" disabled>Derrotar o Cachorrão</button>
    </div>
    <p id="dev-boss-dica">Disponível durante a batalha contra o Cachorrão.</p>
    <h3>Fliperama</h3><div class="dev-row"><button id="dev-calibracao" type="button" aria-haspopup="dialog">Calibrar fliperama</button></div>
    <h3>Ranking</h3><div class="dev-row"><button id="dev-rk" type="button">Zerar Ranking Top 10</button></div>
    <!-- v3.4: acesso ao Banco de Perguntas movido para DENTRO do painel (só aparece após a senha 1319#) -->
    <h3>Banco de Perguntas</h3><div class="dev-row"><button id="dev-qb" type="button">Acessar Banco de Perguntas</button></div>
    <div class="dev-row" style="margin-top:14px"><button id="dev-close" type="button">Fechar painel</button><button id="dev-logout" type="button">Sair do modo dev</button></div>
    <p id="dev-msg" role="status"></p></div>
</div></div>


<dialog id="cal-dialogo" aria-labelledby="cal-titulo">
  <h2 id="cal-titulo">Calibração do fliperama</h2>
  <p>Configure o sinal físico e marque várias opções na coluna Ações. Exemplo: Pular + Atacar + Ver progresso.</p>
  <label>Tipo de entrada <select id="cal-modo"><option value="usb">Controle USB (Gamepad)</option><option value="teclado">Placa que envia teclas</option></select></label>
  <div id="cal-usb">
    <label>Dispositivo <select id="cal-dispositivo"></select></label>
    <button id="cal-repouso" type="button">1. Registrar repouso</button>
    <small>Solte as botoeiras e centralize o joystick. Controle do perfil: <span id="cal-origem"></span>.</small>
    <label>Leitura do eixo <select id="cal-eixo"><option value="auto">Automática</option><option value="axis">Analógico</option><option value="hat">POV / Hat</option></select></label>
    <label>Sinal <select id="cal-sinal"><option value="">Automático</option></select></label>
  </div>
  <div class="cal-botoes">
    <button id="cal-sequencia" type="button">Calibrar os 9 comandos</button>
    <button id="cal-pular" type="button">Pular etapa</button>
    <button id="cal-cancelar" type="button">Cancelar captura</button>
  </div>
  <output id="cal-status" aria-live="polite"></output>
  <p id="cal-ativos">Ativos: nenhum</p>
  <table><thead><tr><th>Comando</th><th>Sinal</th><th>Ações</th><th>Ajuste</th></tr></thead><tbody id="cal-linhas"></tbody></table>
  <div class="cal-botoes">
    <label>Importar perfil JSON <input id="cal-importar" type="file" accept=".json,application/json"></label>
    <button id="cal-exportar" type="button">Exportar perfil</button>
  </div>
  <div class="cal-botoes">
    <button id="cal-salvar" type="button">Aplicar e salvar</button>
    <button id="cal-padrao" type="button">Restaurar padrão</button>
    <button id="cal-fechar" type="button">Voltar ao Modo Dev sem salvar</button>
  </div>
</dialog>

<!-- Scripts clássicos carregados em ordem. A página também abre por file://. -->
<script src="js/config.js"></script>
<script src="js/arte.js"></script>
<script src="js/assets.js"></script>
<script src="js/arcade-sinais.js"></script>
<script src="js/arcade-perfil.js"></script>
<script src="js/input.js"></script>
<script src="js/audio.js"></script>
<script src="js/entities.js"></script>
<script src="js/perguntas.js"></script>
<script src="js/ui.js"></script>
<script src="js/game.js"></script>
<script src="js/cutscene.js"></script>
<script src="js/arcade-calibracao.js"></script>
<script src="js/main.js"></script>
</body>
</html>
```

### `js/arcade-calibracao.js`

```javascript
/* Assistente de calibração do painel: repouso, acionamento e soltura. */
const Calibracao=(()=>{
    'use strict';
    const A=window.ArcadeInput, F=Fliperama, $=id=>document.getElementById('cal-'+id);
    const dlg=$('dialogo'), modo=$('modo'), devices=$('dispositivo'), linhas=$('linhas');
    const cells={}, seletores={};
    let aberta=false, rascunho, fila=[], captura=null, repouso=null, teclando=null;
    let assinaturaPads='', assinaturaSinais='', mensagem='', ultimo=null, perfilModificado=false;
    const aviso=t=>{mensagem=t;$('status').textContent=t;};
    const padAtual=()=>F.pads().find(p=>String(p.index)===devices.value);
    const teclado=()=>modo.value==='teclado';
    const botoesSoltos=p=>!p.buttons.some(b=>b.pressed||b.value>.5);
    function cancelar(){fila=[];captura=repouso=teclando=null;ultimo=null;}
    function formatar(b){
        if(!b)return 'Não configurado';
        if(b.type==='button')return 'B'+b.index;
        if(b.type==='axis')return 'Eixo '+b.index+(b.sign>0?' +':' −');
        return 'POV '+b.index+' ('+b.values.map(v=>v.toFixed(2)).join(' / ')+')';
    }
    function atualizar(){
        for(const k of F.ordem){
            cells[k].textContent=teclado()?(rascunho.teclas[k]||'Não configurado'):formatar(rascunho.controle?.bindings[k]);
            const {caixas,resumo}=seletores[k];
            const acoes=rascunho.acoes[k];
            for(const [nome,caixa] of Object.entries(caixas))caixa.checked=acoes.includes(nome);
            resumo.textContent=acoes.length?acoes.length+' '+(acoes.length===1?'ação':'ações'):'Sem ação';
            resumo.title=acoes.map(a=>F.acoes[a]).join(' · ')||'Sem ação';
        }
        $('usb').hidden=teclado();
        $('ativos').textContent='Ativos: nenhum';
        $('origem').textContent=rascunho.controle?.device.id||'Sem controle USB calibrado';
        $('salvar').textContent=perfilModificado?'Aplicar e salvar':'Salvar e voltar';
    }
    function editar(k){
        cancelar();fila=k?[k]:F.ordem.slice();proxima();
    }
    function proxima(){
        captura=teclando=null;
        if(!fila.length){aviso('Calibração pronta. Confira as entradas ao vivo e salve.');return;}
        const k=fila[0];
        if(teclado()){
            teclando={k,code:null};
            aviso(k+' · '+F.nomes[k]+': pressione e solte somente este comando.');
            return;
        }
        const pad=padAtual(), p=rascunho.controle;
        if(!pad||!p||!A.matches(pad,p)){
            cancelar();aviso('Primeiro registre o repouso do controle USB selecionado.');return;
        }
        captura={pad:A.identity(pad),c:new A.Capture(p.neutral,k,$('eixo').value,$('sinal').value)};
        aviso(k+' · '+F.nomes[k]+': solte os controles.');
    }
    function gravarVinculo(k,v){
        try{
            const novo=A.clone(rascunho);
            if(teclado())novo.teclas[k]=v;
            else novo.controle.bindings[k]=v;
            rascunho=F.validar(novo);perfilModificado=true;
            fila.shift();atualizar();proxima();
        }catch(e){
            aviso(e.message+' Tente outro sinal para '+k+'.');
            if(captura)captura.c.reset();
            if(teclando)teclando.code=null;
        }
    }
    function atualizarDispositivos(){
        const pads=F.pads(), id=pads.map(A.identity).join(';');
        if(id===assinaturaPads)return;
        assinaturaPads=id;
        const salvo=devices.value;
        devices.replaceChildren();
        if(!pads.length)devices.append(new Option('Nenhum controle detectado',''));
        for(const p of pads)devices.append(new Option(p.id+' · porta '+(p.index+1),String(p.index)));
        if(pads.some(p=>String(p.index)===salvo))devices.value=salvo;
        else{
            const preferido=pads.find(p=>rascunho.controle&&A.matches(p,rascunho.controle));
            if(preferido)devices.value=String(preferido.index);
        }
    }
    function atualizarSinais(pad){
        const id=A.identity(pad);
        if(id===assinaturaSinais)return;
        assinaturaSinais=id;
        $('sinal').replaceChildren(new Option('Automático',''));
        if(!pad)return;
        pad.buttons.forEach((_,i)=>$('sinal').append(new Option('Botão B'+i,'button:'+i)));
        pad.axes.forEach((_,i)=>$('sinal').append(new Option('Eixo A'+i,'axis:'+i)));
    }
    function tick(agora){
        requestAnimationFrame(tick);
        if(!aberta||document.hidden)return;
        atualizarDispositivos();
        const pad=padAtual(), id=A.identity(pad);
        atualizarSinais(pad);
        if(teclado())return;
        if((repouso||captura)&&((repouso||captura).pad!==id||(ultimo!==null&&agora-ultimo>350))){
            cancelar();aviso('Leitura interrompida. Reconecte o controle e inicie de novo.');
        }
        ultimo=agora;
        if(repouso&&pad){
            const soltos=botoesSoltos(pad), eixos=Array.from(pad.axes);
            if(!soltos||!repouso.eixos||!eixos.every((v,i)=>Number.isFinite(v)&&Math.abs(v-repouso.eixos[i])<.045)){
                repouso.desde=agora;repouso.eixos=eixos;
            }else if(agora-repouso.desde>=500){
                const dispo={id:pad.id,buttons:pad.buttons.length,axes:eixos.length};
                let bindings=rascunho.controle&&A.matches(pad,rascunho.controle)?A.clone(rascunho.controle.bindings):A.emptyBindings();
                for(const k of F.ordem){
                    const b=bindings[k];
                    if(!b||b.type==='button')continue;
                    if(Math.abs(eixos[b.index]-b.neutral)>.12)bindings[k]=null;
                    else b.neutral=eixos[b.index];
                }
                try{
                    rascunho=F.validar({...rascunho,controle:{version:1,device:dispo,neutral:eixos,bindings,holdMs:null}});
                    perfilModificado=true;atualizar();
                    aviso('Repouso registrado. Inicie a sequência ou escolha um comando.');
                }catch(e){aviso(e.message);}
                repouso=null;
            }
        }
        if(captura&&pad){
            const cap=captura.c, b=cap.sample(pad,agora), k=cap.command;
            if(b)gravarVinculo(k,b);
            else{
                const instr={rest:'Solte os controles.',press:'Acione somente este comando e segure brevemente.',release:'Solte e centralize o joystick.'};
                const extras=cap.phase==='press'&&!cap.source&&A.candidates(pad,cap.neutral,cap.mode,k).length>1?
                    ' Mais de um sinal detectado; escolha o botão ou eixo no campo Sinal.':'';
                const texto=k+' · '+F.nomes[k]+': '+instr[cap.phase]+extras;
                if(texto!==mensagem)aviso(texto);
            }
        }
        const live=pad&&rascunho.controle&&A.matches(pad,rascunho.controle)?
            F.ordem.filter(k=>A.active(rascunho.controle.bindings[k],pad)).join(' + '):'';
        const texto='Ativos: '+(live||'nenhum')+(pad?'':' · pressione uma botoeira para o navegador detectar');
        if($('ativos').textContent!==texto)$('ativos').textContent=texto;
    }
    function abrir(){
        if(aberta||!devOpen||!devAuth||qbOpen||retratoAtivo())return;
        rascunho=F.perfil();cancelar();assinaturaPads=assinaturaSinais='-';
        perfilModificado=false;modo.value=rascunho.controle||!Object.keys(rascunho.teclas).length?'usb':'teclado';
        atualizar();atualizarDispositivos();
        aberta=true;Entrada.limpar();Entrada.registrar();
        dlg.showModal();
        aviso('Escolha o tipo de entrada. Para USB, comece registrando o repouso.');
    }
    function fechar(){
        if(!aberta)return;
        cancelar();aberta=false;
        if(dlg.open)dlg.close();
        Entrada.limpar();Entrada.registrar();
        if(devOpen&&devAuth)document.getElementById('dev-calibracao').focus();
    }
    for(const k of F.ordem){
        const row=document.createElement('tr'), nome=document.createElement('th'), valor=document.createElement('td'), tools=document.createElement('td');
        const acaoCel=document.createElement('td'), lista=document.createElement('details'), resumo=document.createElement('summary');
        lista.className='cal-lista-acoes';resumo.setAttribute('aria-label','Editar ações de '+k);
        lista.append(resumo);
        const caixas={};
        for(const [acao,titulo] of Object.entries(F.acoes)){
            if(acao==='nenhuma')continue;
            const label=document.createElement('label'), input=document.createElement('input'), texto=document.createElement('span');
            input.type='checkbox';texto.textContent=titulo;label.append(input,texto);lista.append(label);caixas[acao]=input;
            input.onchange=()=>{
                cancelar();
                const ativas=new Set(rascunho.acoes[k]);
                if(!input.checked)ativas.delete(acao);
                else{
                    for(const par of F.exclusivas)if(par.includes(acao))par.forEach(a=>ativas.delete(a));
                    ativas.add(acao);
                }
                rascunho.acoes[k]=Array.from(ativas);perfilModificado=true;atualizar();
                const instru=k+': '+(ativas.size?Array.from(ativas).map(a=>F.acoes[a]).join(' + '):'sem ação')+'.';
                aviso(instru+' Salve para aplicar.');
            };
        }
        seletores[k]={caixas,resumo};
        acaoCel.append(lista);
        const editarBotao=document.createElement('button'), limparBotao=document.createElement('button');
        nome.scope='row';nome.textContent=k+' · '+F.nomes[k];cells[k]=valor;
        editarBotao.type=limparBotao.type='button';editarBotao.textContent='Ajustar';limparBotao.textContent='Limpar';
        editarBotao.setAttribute('aria-label','Ajustar '+k);limparBotao.setAttribute('aria-label','Limpar '+k);
        editarBotao.onclick=()=>editar(k);
        limparBotao.onclick=()=>{
            cancelar();
            if(teclado())delete rascunho.teclas[k];else if(rascunho.controle)rascunho.controle.bindings[k]=null;
            perfilModificado=true;atualizar();aviso('Vínculo '+k+' removido no rascunho.');
        };
        tools.append(editarBotao,limparBotao);row.append(nome,valor,acaoCel,tools);linhas.append(row);
    }
    modo.onchange=()=>{cancelar();atualizar();aviso(teclado()?'Use este modo se a placa envia teclas ao computador.':'Selecione o controle USB e registre o repouso.');};
    devices.onchange=()=>{cancelar();atualizarSinais(padAtual());aviso('Dispositivo selecionado. Registre o repouso antes de calibrar.');};
    $('eixo').onchange=$('sinal').onchange=()=>{if(captura)proxima();};
    $('repouso').onclick=()=>{
        const pad=padAtual();cancelar();
        if(!pad){aviso('Conecte o controle e pressione uma botoeira primeiro.');return;}
        repouso={pad:A.identity(pad),desde:performance.now(),eixos:null};
        aviso('Solte as botoeiras e mantenha o joystick parado no centro.');
    };
    $('sequencia').onclick=()=>editar();
    $('pular').onclick=()=>{if(fila.length){fila.shift();proxima();}};
    $('cancelar').onclick=()=>{cancelar();aviso('Captura cancelada. Os vínculos já feitos continuam no rascunho.');};
    $('fechar').onclick=fechar;
    $('padrao').onclick=()=>{
        cancelar();rascunho=F.vazia();perfilModificado=true;atualizar();
        aviso('Padrão selecionado. Use Aplicar e salvar para confirmar.');
    };
    $('salvar').onclick=()=>{
        try{
            cancelar();
            if(rascunho.controle&&!F.ordem.some(k=>rascunho.controle.bindings[k]))rascunho.controle=null;
            const persistido=F.aplicar(rascunho);
            if(persistido){
                fechar();
                document.getElementById('dev-msg').textContent='Calibração salva neste navegador.';
            }
            else aviso('Aplicado nesta sessão. O navegador bloqueou a gravação; exporte o JSON.');
        }catch(e){aviso(e.message);}
    };
    $('exportar').onclick=()=>{
        try{
            const json=JSON.stringify(F.validar(rascunho),null,2);
            const url=URL.createObjectURL(new Blob([json],{type:'application/json'}));
            const link=document.createElement('a');link.href=url;link.download='is-five-cats-fliperama.json';
            link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);aviso('Perfil exportado em JSON.');
        }catch(e){aviso(e.message);}
    };
    $('importar').onchange=async e=>{
        const file=e.target.files[0];e.target.value='';if(!file)return;
        cancelar();
        try{
            if(file.size>65536)throw Error('Arquivo grande demais (máximo de 64 KB).');
            const perfil=F.validar(JSON.parse((await file.text()).replace(/^\uFEFF/,'')));
            if(!aberta)return;
            rascunho=perfil;modo.value=perfil.controle?'usb':'teclado';perfilModificado=true;atualizar();
            aviso('Perfil importado. Confira os comandos e use Aplicar e salvar.');
        }catch(error){aviso('Importação recusada: '+error.message);}
    };
    dlg.addEventListener('cancel',e=>{e.preventDefault();fechar();});
    addEventListener('blur',()=>{if(aberta&&(captura||teclando||repouso)){cancelar();aviso('Captura interrompida. Retorne à janela e inicie de novo.');}});
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&aberta){cancelar();aviso('Captura interrompida. Inicie de novo.');}});
    addEventListener('keydown',e=>{
        if(!aberta)return;
        if(e.code==='Escape'){e.preventDefault();e.stopImmediatePropagation();fechar();return;}
        if(!teclando)return;
        e.preventDefault();e.stopImmediatePropagation();
        if(e.repeat||e.isComposing)return;
        if(!F.codigoPermitido(e.code)){aviso('Tecla reservada. Acione outro comando para '+teclando.k+'.');return;}
        if(!teclando.code){
            teclando.code=e.code;
            $('ativos').textContent='Ativo: '+e.code;
            aviso(teclando.k+' · '+F.nomes[teclando.k]+': solte '+e.code+'.');
        }
    },true);
    addEventListener('keyup',e=>{
        if(!aberta||!teclando)return;
        e.preventDefault();e.stopImmediatePropagation();
        if(e.code===teclando.code){
            $('ativos').textContent='Ativo: nenhum';
            gravarVinculo(teclando.k,e.code);
        }
    },true);
    requestAnimationFrame(tick);
    return {abrir,fechar,get aberta(){return aberta;}};
})();
```

### `js/arcade-perfil.js`

```javascript
/* A calibração só traduz entradas; as ações continuam em Entrada e acaoInterface. */
const Fliperama=(()=>{
    'use strict';
    const A=window.ArcadeInput, chave='ifc_fliperama_v1';
    const padrao={UP:'cima',DOWN:'baixo',LEFT:'esquerda',RIGHT:'direita',K1:'voltar',K2:'atacar',K3:'radar',K4:'pular',L1:'pausar'};
    const nomes={UP:'Joystick ↑',DOWN:'Joystick ↓',LEFT:'Joystick ←',RIGHT:'Joystick →',K1:'Botão K1',K2:'Botão K2',K3:'Botão K3',K4:'Botão K4',L1:'Botão L1'};
    const acoes={cima:'Navegar para cima',baixo:'Navegar para baixo',esquerda:'Esquerda',direita:'Direita',pular:'Pular / confirmar',atacar:'Atacar',radar:'Ver progresso',pausar:'Pausar / retomar',confirmar:'Só confirmar (sem pular)',voltar:'Voltar'};
    const exclusivas=[['cima','baixo'],['esquerda','direita'],['pausar','voltar']];
    const ordem=['UP','DOWN','LEFT','RIGHT','K1','K2','K3','K4','L1'];
    const vazia=()=>({versao:1,teclas:{},controle:null,acoes:Object.fromEntries(ordem.map(k=>[k,[padrao[k]]]))});
    const codigoPermitido=code=>typeof code==='string'&&
        /^(Key[A-Z]|Digit[0-9]|Arrow(Up|Down|Left|Right)|Space|Enter|Backspace|Delete|Home|End|Page(Up|Down)|Numpad([0-9]|Add|Subtract|Multiply|Divide|Decimal|Enter)|Shift(Left|Right)|Alt(Left|Right)|Control(Left|Right)|Bracket(Left|Right)|Backquote|Semicolon|Quote|Comma|Period|Slash|Backslash|IntlBackslash|Minus|Equal)$/.test(code);
    function validar(raw){
        // O JSON do painel de referência também pode ser importado diretamente.
        if(raw?.version===1&&raw.bindings)raw={versao:1,teclas:{},controle:raw};
        if(raw?.versao!==1||!raw.teclas||typeof raw.teclas!=='object'||Array.isArray(raw.teclas))throw Error('Perfil inválido.');
        if(raw.acoes!=null&&(typeof raw.acoes!=='object'||Array.isArray(raw.acoes)))throw Error('Mapa de ações inválido.');
        const out=vazia(), vistos=new Set();
        for(const k of ordem){
            const code=raw.teclas[k], valor=raw.acoes?.[k];
            if(valor!=null){
                const lista=Array.isArray(valor)?valor:[valor];
                if(lista.length>Object.keys(acoes).length||lista.some(a=>typeof a!=='string'||!Object.hasOwn(acoes,a)))throw Error('Ação inválida: '+k);
                const unicas=[...new Set(lista)];
                if(exclusivas.some(par=>par.every(a=>unicas.includes(a))))throw Error('Foram escolhidas ações incompatíveis: '+k);
                out.acoes[k]=unicas;
            }
            if(code==null)continue;
            if(!codigoPermitido(code))throw Error('Tecla reservada ou inválida: '+k);
            if(vistos.has(code))throw Error('Esta tecla já foi usada: '+k);
            vistos.add(code);out.teclas[k]=code;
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
    let atual=vazia(), mapa=new Map();
    function ativar(p){
        atual=validar(p);
        mapa=new Map(ordem.filter(k=>atual.teclas[k]).map(k=>[atual.teclas[k],atual.acoes[k]]));
    }
    try{const salvo=localStorage.getItem(chave);if(salvo)ativar(JSON.parse(salvo));}catch{}
    const pads=()=>{try{return Array.from(navigator.getGamepads?.()||[]).filter(p=>p&&p.connected!==false);}catch{return [];}};
    function aplicar(p){
        const seguro=validar(p);
        ativar(seguro);
        Entrada.limpar();
        try{localStorage.setItem(chave,JSON.stringify(seguro));return true;}catch{return false;}
    }
    function parear(lista){
        return atual.controle?lista.filter(p=>A.matches(p,atual.controle)):[];
    }
    function ler(pad,anterior){
        const set=new Set();
        for(const k of ordem){
            const b=atual.controle?.bindings[k], lista=atual.acoes[k];
            if(b?.type==='button'&&window.WePlayVoltar?.bloquearBotao(pad,b.index))continue;
            if(A.active(b,pad,lista.some(a=>anterior?.acoes.has(a))))lista.forEach(a=>set.add(a));
        }
        if(set.has('cima')&&set.has('baixo')){set.delete('cima');set.delete('baixo');}
        if(set.has('esquerda')&&set.has('direita')){set.delete('esquerda');set.delete('direita');}
        return set;
    }
    return {ordem,nomes,acoes,exclusivas,codigoPermitido,validar,aplicar,vazia,pads,parear,ler,temControle:()=>!!atual.controle,
        lerTecla:code=>mapa.get(code), teclaCalibrada:code=>mapa.has(code), perfil:()=>A.clone(atual)};
})();
```

### `js/arcade-sinais.js`

```javascript
/* Offline shared input/calibration logic. No DOM, navigation or game rules. */
(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ArcadeInput = api;
})(globalThis, function() {
  'use strict';
  const commands = ['K1', 'K2', 'K3', 'K4', 'L1', 'UP', 'DOWN', 'LEFT', 'RIGHT'];
  const clone = value => JSON.parse(JSON.stringify(value));
  const emptyBindings = () => Object.fromEntries(commands.map(k => [k, null]));
  function referenceProfile() {
    const bindings = emptyBindings();
    ['K1','K2','K3','K4'].forEach((k,index) => bindings[k] = {type:'button',index});
    return {version:1, device:null, neutral:[], bindings, holdMs:null};
  }
  function validate(raw) {
    if (!raw || raw.version !== 1) throw Error('Versão de configuração inválida.');
    const p = {version:1, device:null, neutral:[], bindings:emptyBindings(), holdMs:null};
    if (raw.device !== null) {
      const d = raw.device;
      if (!d || typeof d.id !== 'string' || !Number.isInteger(d.buttons) || d.buttons < 0 || d.buttons > 256 || !Number.isInteger(d.axes) || d.axes < 0 || d.axes > 256) throw Error('Dispositivo inválido.');
      p.device = {id:d.id,buttons:d.buttons,axes:d.axes};
    }
    if (!Array.isArray(raw.neutral) || raw.neutral.length > 256 || !raw.neutral.every(Number.isFinite)) throw Error('Repouso inválido.');
    p.neutral = [...raw.neutral];
    if (raw.holdMs !== null) {
      if (!Number.isFinite(raw.holdMs) || raw.holdMs < 100 || raw.holdMs > 60000) throw Error('Duração deve ser de 100 a 60000 ms, ou null.');
      p.holdMs = raw.holdMs;
    }
    const seen = new Set();
    for (const k of commands) {
      const b = raw.bindings?.[k];
      if (b === null || b === undefined) continue;
      if (!Number.isInteger(b.index) || b.index < 0 || b.index > 255) throw Error('Índice inválido: '+k);
      let next;
      if (b.type === 'button') next = {type:'button',index:b.index};
      else if (b.type === 'axis' && Number.isFinite(b.neutral) && [-1,1].includes(b.sign)) next = {type:'axis',index:b.index,neutral:b.neutral,sign:b.sign};
      else if (b.type === 'hat' && Number.isFinite(b.neutral) && Array.isArray(b.values) && b.values.length > 0 && b.values.length <= 8 && b.values.every(v => Number.isFinite(v) && Math.abs(v-b.neutral) > .1)) next = {type:'hat',index:b.index,neutral:b.neutral,values:[...new Set(b.values)].sort((a,b)=>a-b)};
      else throw Error('Sinal inválido: '+k);
      if (p.device && b.index >= (b.type === 'button' ? p.device.buttons : p.device.axes)) throw Error('Índice fora do dispositivo: '+k);
      // Hats may share diagonal values; their central directions must differ.
      const signature = JSON.stringify(next);
      if (seen.has(signature)) throw Error('Sinal duplicado: '+k);
      seen.add(signature); p.bindings[k] = next;
    }
    return p;
  }
  function identity(pad) { return pad ? JSON.stringify([pad.index,pad.id,pad.buttons.length,pad.axes.length]) : ''; }
  function matches(pad, profile) {
    if (!pad || pad.connected === false) return false;
    const d = profile.device;
    return d ? pad.id === d.id && pad.buttons.length === d.buttons && pad.axes.length === d.axes : /0079.*0006|Generic USB Joystick/i.test(pad.id);
  }
  function active(binding, pad, previous=false) {
    if (!binding || !pad || pad.connected === false) return false;
    if (binding.type === 'button') return !!(pad.buttons[binding.index]?.pressed || pad.buttons[binding.index]?.value > .5);
    const v = pad.axes[binding.index];
    if (!Number.isFinite(v)) return false;
    if (binding.type === 'hat') return binding.values.some(n => Math.abs(v-n) < (previous ? .09 : .06));
    return (v-binding.neutral)*binding.sign >= (previous ? .18 : .4);
  }
  // Capture a single deliberate signal against an explicitly recorded rest pose.
  function candidates(pad, neutral, mode='auto', command='') {
    const list = [];
    pad.buttons.forEach((b,index) => { if (b.pressed || b.value > .5) list.push({type:'button',index}); });
    pad.axes.forEach((v,index) => {
      const n = neutral[index];
      if (!Number.isFinite(n) || !Number.isFinite(v) || Math.abs(v-n) < (mode==='hat'?.1:.4)) return;
      if (mode === 'hat' || (mode === 'auto' && Math.abs(n) > 1.05)) {
        let values = [v];
        // Standard normalized eight-position POV values; include adjacent diagonals.
        // Unknown encodings remain exact-value bindings instead of guessing a layout.
        const sector = Math.round((v+1)*3.5);
        if (['UP','DOWN','LEFT','RIGHT'].includes(command) && sector >= 0 && sector <= 7 && Math.abs(v-(-1+sector*2/7)) < .04) {
          values = [-1+((sector+7)%8)*2/7, -1+sector*2/7, -1+((sector+1)%8)*2/7];
        }
        list.push({type:'hat',index,neutral:n,values});
      } else list.push({type:'axis',index,neutral:n,sign:Math.sign(v-n)});
    });
    return list;
  }
  class Reader {
    constructor(profile) { this.configure(profile); }
    configure(profile) { this.profile = validate(profile); this.reset(); }
    reset() { this.id='';this.context=null;this.last=null;this.ready=false;this.neutralSince=null;this.previous={};this.heldSince=null;this.fired=false; }
    sample(pad, now, context, observable=true) {
      const id=identity(pad);
      if (!observable || !matches(pad,this.profile)) { this.reset(); return {pressed:[],keys:{},combo:{reached:false,externalReturnEnabled:false}}; }
      if (id !== this.id || context !== this.context || this.last !== null && (now-this.last > 250 || now < this.last)) {
        this.reset();this.id=id;this.context=context;
      }
      this.last=now;
      const keys=Object.fromEntries(commands.map(k=>[k,active(this.profile.bindings[k],pad,this.previous[k])]));
      if(keys.UP&&keys.DOWN)keys.UP=keys.DOWN=false;
      if(keys.LEFT&&keys.RIGHT)keys.LEFT=keys.RIGHT=false;
      const any = commands.some(k=>active(this.profile.bindings[k],pad,this.previous[k]));
      if (!this.ready) {
        if (any) this.neutralSince=null;
        else { if(this.neutralSince===null)this.neutralSince=now;if(now-this.neutralSince>=150)this.ready=true; }
        this.previous=keys;
        return {pressed:[],keys,combo:{reached:false,externalReturnEnabled:false}};
      }
      const pressed=commands.filter(k=>keys[k]&&!this.previous[k]);this.previous=keys;
      let reached=false,elapsedMs=0;
      if(keys.K2&&keys.K4) {
        if(this.heldSince===null)this.heldSince=now;
        elapsedMs=now-this.heldSince;
        if(this.profile.holdMs!==null&&elapsedMs>=this.profile.holdMs&&!this.fired){reached=true;this.fired=true;}
      } else {this.heldSince=null;this.fired=false;}
      return {pressed,keys,combo:{reached,elapsedMs,externalReturnEnabled:false}};
    }
  }
  class Capture {
    constructor(neutral,command,mode='auto',source='') {this.neutral=[...neutral];this.command=command;this.mode=mode;this.source=source;this.reset();}
    reset(){this.phase='rest';this.since=null;this.signal=null;this.token='';}
    sample(pad,now) {
      const resting=!pad.buttons.some(b=>b.pressed || b.value > .5)&&pad.axes.every((v,i)=>Math.abs(v-this.neutral[i])<.1);
      const list=candidates(pad,this.neutral,this.mode,this.command).filter(b=>!this.source||this.source===`${b.type==='button'?'button':'axis'}:${b.index}`);
      if(this.phase==='rest') {
        if(!resting)this.since=null;
        else {if(this.since===null)this.since=now;if(now-this.since>=200){this.phase='press';this.since=null;}}
      } else if(this.phase==='press') {
        if(list.length!==1){this.since=null;this.token='';return null;}
        const token=JSON.stringify(list[0]);
        if(token!==this.token){this.token=token;this.since=now;}
        if(now-this.since>=180){this.signal=list[0];this.phase='release';this.since=null;}
      } else if(resting) {
        if(this.since===null)this.since=now;
        if(now-this.since>=200)return clone(this.signal);
      } else this.since=null;
      return null;
    }
  }
  return {commands,clone,emptyBindings,referenceProfile,validate,identity,matches,active,candidates,Reader,Capture};
});
```

### `js/arte.js`

```javascript
/* Sprites originais. Caminhos relativos a index.html. */
// catrun e dog1 usam PNG incorporado para permitir getImageData também via file://.
// Em HTTP, qualquer entrada pode apontar para um PNG de mesma origem.
const SPRITES = {
    cat_banguela: 'assets/sprites/cat_banguela.png',
    cat_branco: 'assets/sprites/cat_branco.png',
    cat_luke: 'assets/sprites/cat_luke.png',
    cat_poseidon: 'assets/sprites/cat_poseidon.png',
    cat_siames: 'assets/sprites/cat_siames.png',
    cat_sabio: 'assets/sprites/cat_sabio.png',
    dog1: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEcAAAA+CAYAAAB5nQYWAAAMp0lEQVR42u2b+W9c13XHP+e+92YYSorRFtES1XEicZMsW+SslNwaBYIiKgwFbbXZtWzXhWPZSX8s+kMKGGhaoED/gMZy2tiRZWuzC6RFixRFDcOqJQ45pBQ52rhoIbVEThDblRyRb+bd0x/eQtKiyBlSsliURxA4wzv3zjvfe+73LPcQFmRBFmRBFmRBFmRBFuT/nch8e6CU66kgKAqAX63IXNaKX89mHZlvwGzo7EQAVQWUo6XuuhWLQdlQKIARUDjS1UUlqMr/OXBSrqeqysbOTiBURBCKhTwAXd09iMy8+ynHVUUQoDOae7S7O1wrn6erpxugZpDMvQbGczzdUCiwsVhERDjS1cXfrf0hCpR6erCBRQQ68wVSrqfT/S/m84hAIZdFVenq6QHgb9p2Uyr3sLFYZEOxSHrCcZu3lpNyPd1YLEZHCI6USnxvzW5ccfjuqW8h0dN1FgqICKgmnz348/8BYPuKL4bvr46/L/WUsVaJpvC3a34AKC+d2UVnoYC1AaVyeUZLNPcSmGIuh9WQeo+USnyv7RWMONGOaQIMSqhlJDFA25YtQTV8v23ZEgBsYMlnswmwEIJkreWv23ZztFRCxNCZz5NypregewaOqibWECvuiEGt8t3T36KzUKCQy6HWAoqiWGux0We3RmCE88P1tixdnABSyOUo5LKICH916jnEOKgq8T+iVeclOJWgKl09PSDC0e6QKK1arAaohkBMBFKtYm0EBPDWteuhQcXjwNsf3pjEFiKGYi4XjmsVxYZ0rcrR7p4Zidm9974qtCC/WpGXzuxSBDrz+eTodPWWw+OVzUU6a3zieOva9cSCYmAURRSScyWCOIaX+l9ELPhBRcQYFZnnhBx6K1cn7mDK9TSfzYYPFmlQigACKGayhLrLxDMa4qUaaqQgxkyah9XEUlKup7XETvfclU9l2vExiV/n2zPJWKmvl+6+3sRzXb5yNeGheE73sb5bAJ0IZq1B5Tw4VrdKb98xctmOxEEZx3Djxqfct2QJgdoEJICVy1Ykivcc65u0zo0bn3Lf4iUgkhzTesTMJ1BSrqcoZDPjwMgEBrjZtBos3LhxAyyIwvLlS2NqQVQQDUHxm5txjEHVoqoUa3Dd8xocgFw2w4OtzZ/ZaeW+RYvCI9HazOLGRYCSaW9HIquwVsl2tGPE8MXG0KUvamwkm8lEuZqtm2FlPlmNqvLsnzyBovzsdD9iJOJkSUBKLEqEttWrMI6DqsWIoArWBpwZOj8eR0Xz1jQ3IWJ47c19NedW84JzPMfVWGFVRYywbm0rJ06exnUcIt8MCsYY2lavAhFe27cPgwEBq4oQju/cvo0zg0PhWpAQtpH6bMG95xwD5DIdiBi6y73jBh3tvBJjo6xpXh2OhecERxz+6NGnULU4rku1UsUY4c1Db/Dktq2cGRzCqmKMiQJBvTvgPLrxET1aKtVdE5nOWgQhm+kYJ1SJY5top41JsGqLjkUyKsrO7VvZe/B1ArVsePD36Dr5LsY47Ny2BURoa27C8zx+evIkIkIQBJPjoztByCnXUxGpa+HbSdpLadpLqTGGTEf7xDiOfDbLj/btx1qdtNNrm5sxYiazpIYufuf2rXiuS2ADHGN4cusfYxyDSFjXqVYrIU+J8PqBQ3UVzqRWcDYUi1hr6S6XGav4M87zXE+ToxEHaapUhgIAGlpSjPb7k+Y0tjRQtQFGhKef2A4KJ/sHWNO8GhHBiElyqThnRS17D75NYC35bIY1TasRE1tYGEwaBGstew+9VdOz1+3KbRAqVcznJ9VmpzouaS+l/uVN+INVxgYq+INV/MFqAgyNm6ckx6qt4l/ZRGCVNw6+jRhhbUszpweGUBvl0xHJqlX27D/Aj/YfJLABItBdLrPn4KEk+wbhzMAgqlo3MHW5cs91tTNfAFXe23eUhpbULQTnGMOvz45B42b49b9OvdAMY+mVP8F/uYD7fAljDH/6xA5OnD7DuraWyAph7/5DBBpgxPD0EzvC5DUqyr/6xj7EGJ55fAciwolTpzjxwUlu+qN1c0LNhFypVuVoqaSrHvgaNG5mtD9U8Autaay1jA1UalJ+pjFrw0eqvlLE3VXi1Tf3A8q61pYkvlFRnnn8cUSEV/bs4fr16/zFd76DiPCrjz9iyZIlLG5YhF/1k4x/NvxY96S06+loDASQanLxB6t3BJgE7MDi7y6gX3+fVJOHtYrjhFYjIjy9Y1vCZT/Yu5fnn3oqLFUQurxX9uwh7aZA5na1I7P1OLHHGB3w7xgwsXyhJQ3Azf6x8CH/65Hw677+Pg3NKWyUfDpiCNSOB48iBNbiGgerSiWozMm9ziq3Gqv4MlbxxcZFgjsIDEBH+3qWLVtGY2uahub0pLHRAZ/K7iJ+tcLNAT+x2sruImMDFapDAWMv5+9IXjTrCDnlejo2ULnjwBAliQIs/dJSVJUru0qh3x6qzf69XSUQIeW46s8haJ31RM911b/8B3ccmNuNpZu9SQGjPzjOe4vaGqhUqxhjsNZixDA64JNu9j5/zkm5no5d3jQn5Re1NfDpmdHZk7a1ScSuquPe8jPS0JKqO76ZWz1HmVGJiTs9lYLVKKicjTXdPDvG2ECF0X6f0UvfuC0wNG4G/ZwJWVEaWxumVeKWPOwzCk4avwu8NT42e3RmfR7TXkon5UYTzb4lnbjb6Ui7oSXF6KVv1K28bPrL8Y36yd/fdl6qyZ1TFWH2ZVKdxuyj+CQh0tsob62dEzBTvZ84z8yxijD72f/4yG3tNfVCd3IFknI9tVFjSGV34dbP7urGn+L3c64X7SrNKXWYdZzT4KV1dIbPTHyoeAdTL3TjiOHm93Pj1oOd+Qi/0MPYy/mZvWi0KXG0PBdgZmU5KdfTuOo/aaGovtJ3/PgtrjMucagqrU3NDJ4bItPejkUxYij39ZHt6EhucI88P9nTNbxYTopZo9/P3xYY/+XCrb+723FO3KcXlzR1QomAKBn8xS9+yfClkSljivhmoa25JdlZay2D588lnwnBCXOko7tuDQMaXiwzOsHikt9/uxzGOdOBdjez8pTraS6TScBwHIdVX7mfoYsXKfcdj8Bi2mAr5Xrauro5+cZlS7+E6zq8897hkJscT/O5LDYIEGNYv3YNiHD8ZycxRij3HeOr9z8AcSuKtVy+ehWrlqavreI3f+s3CILxwLCtaRXGOOzZf2DW4NTnrTS0mqavPoDreXSXexmrjIkfJaI1bUVE467rJn018VhPby+IsK61JQQgCAiCABCyHR2cH77A+eGLXBgZZmj4goxWxgTg3IULfHjtl3z80cd89KuPEusMgoAnt2/DdRy9q+DEdVtBMEZ4ff+BmgvunuNqy+rmsL9GYOWK5aDKO+8dTuKQeHeNMRjHQUz4Orv+IarVahI5+NWKTIxd/GpFVJWLIxcZunA+2cUzg+c4PTCIAE/t2D5tafeOgBPL6wcO1eUNQq4Jj96K5cuwannn8GH8KeotH177kBOnT48/mhKCBeQymalLKFVfxqoVEYgACm9K4na32QbJNYEjItEdUnihVg8w8eW9iLBixTIA3v3v96ec71crcvHSCEaEE6dOY61FsTzU1pL0Dk5bZ6pWREQo9/Ul57j/XHQ1PIuQztRCxtmOjoQX6v0SMZLcQclU0fUUAPX09mFE+ODsWdSCMZJQ1kzHI+G+CV82cP4C2Uw7DV76LnZZTOCdeqqG/UPh9Uh8Z/3oIxuT+/Hbzenp64s6thS1xJdU1HKj61crUu7tizaF5Gf7ww/VBZCZMb4J0UDVcuXqz1ENy5hpN1XXLlhrwy4sG7aC/O7GDdNawVjFl77jP+WD02fDECLqtqgnXYpvaTvWPcjwyAi59od57umd4zXwuVqOiFBsX8/IpSts3fwYwyOX+J1Cjm8/9+y0u//ZnRy6cB6ryvDIpei6F4r5HGkvpdOBJMCp/sEkBcllMjV5Hr9akd5jx1j/4JqkGzVe8IVnn6lpDVOLlzLGhP0vcY1ShP9893Dd/PPJJ59gHIfs+nVkH17HhYvD/Plzf8ZXfvv+KVvuNfqusO02DpKUXCaD57pai4Kv7t3HP+19ky3ffCwBqdaOi5o9zmd9xWwSuy8vXa5LFi9m86bfB2Dvobd5ctsWfvzv/8HwpZFb1kt7KVXVyIXHfKNcvXqNlSu/jKpS7u1lpiJ6mL6Md98qUKnh2T/3zq7wL1uoCeiY83KZDMWO9bz1L//G1m8+BsD+f/4xj2/5Q2wQ8A8/fG3OGfgdK1nMReq6KonSlSQUEJM0NMUWIMa5a8867/5S73YZvTGGwFqcqKFpImfcDatZkAWZvfwvHzrXrkzQ38sAAAAASUVORK5CYII=',
    dog2: 'assets/sprites/dog2.png',
    dog3: 'assets/sprites/dog3.png',
    dog4: 'assets/sprites/dog4.png',
    dog5: 'assets/sprites/dog5.png',
    yarn: 'assets/sprites/yarn.png',
    logo: 'assets/sprites/logo.png',
    five: 'assets/sprites/five.png',
    shield5: 'assets/sprites/shield5.png',
    catrun: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQgAAAAsCAYAAACZvCZrAAAImUlEQVR42u1cPYhUVxQ+T9dCFEQQAyLIOgElMMsgwUkZTdDdZiAkjdNsmhRukSLBwBRaxGJAiUiKSZFqmxEEm7HY2SVmU2ZNkMWFkIDrIoiQRJFIxCKGSaH35cyde8899+fND5wPFnX2zXvf+953zj333PsEEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAjYODi1s3dwamdPlBAfTJoPhPMQyN65frV35/pVFmlJJumNMA6aTqIPFAcO53HxrY/OFOdtwyD77MnTnokURbbTbpLHScD169hpN0mt1O82NtdhnBKvTUPsg3HibNN5XPnGch5KgnjrjQPQaTehu7yaE9aDHxtF/X7cA25czKD0oozQaTdHqivmMV2dA/05K96hPlDfS520cWJV0J95Cr4pees6Y85Y543NdSfnbS7SqYRWyUH9ubG5PkAaP4jp6tzIDM0NuFgzxOqrvj9dncvNYDJCzMie2guKJ+arnrnNB1trS06u6jy6r1J6GAec8gY+v3oOLr74HvH9p6xKdZ31gRn7l+Kc2TJluVTpO/DhyxdZqNEW5k8BAMDs6RN9hClsrS3BdHUu56FfnxIxhivWYGttCWr1BplEAABq9Yb1mibTp9JXBYYO/dz4GHVP1PWK8AI+p3q2Pj6w8bZpkFpjH86UzqaKxMY51hNczio5KK/j62YukTHpUMIL86e8koMusn5tk8ijCDhXEvPRNoRziHmxGXz5xmgcGmguzrYErL6Dn08IZzUYhHrXNbCZOONBKcQTavAycdYrBXWMLdYyTlYLNTInOZhKG3ysHnyUgWMFdgVzaMBRZsBViK+2VMDZjIB1pfi6dPAZNDjJweUDH862ctlHY0oHfP7u8iqcvXAJvvnyC5g9faKPt4mvLUFQnH08YeKsn9uH85TpoZtIa6N1z0VaJYezFy45zaAIA8Ar0haDcAIVl/+1egMOTu3s+RjCN+D+P7Zhne6oc5dLlbzENs1HfbTFc3SWETw1pbygPi+XKk599Tm6rw84fJXGmLNJ40676eUJ/MwU31ZWB8jq0D1zCNTUGfNvLa7A7LU6XD7+NL9/fC080FHJUePcC50255wB2JwHmpSmi+ukt9aW8h9O5/6X3x9Ba3FloCxVhFtZHWr1Rt601EmrbK83sB6+fJGVS5W+89oEplYZ9AacahbpAad+FK/p6hx0l1f7PucYWGlcLlWgVm8Yg2VrbcnYGDU1C026AoBVV6Xpudt7jZ14quIy3afiahoV8b/xfYf4QL+2zXcmjU39I2oFTddYbyDGNpNNOpdLlb4ms83HLk+YqgeuPym+U9RIR5nj9QjSM/UGAF4tbeoVBJdwa3EFAADO3d4L3TOHnCMGHtVMic0198MJZ2C0YGZekx42UyjutpHOd/UBJwcudO0onqbGLP7s9Ty/hz3EmWtzfNBaXIFOu7+SoCoAfYSu1RsDvHElYeJn88Sb783DFXXAtQcw22tDd3k1P67TbsL92W/hyskdcO9WHiPg4louVXqUxriSoPjqsTtdnYPtu/f3cYbuJ/lxavqPOVtXMah5s+2B6g0gW9MQf7599/787599/w8svBZZJQVFupXV4crJHfDv33+w5rumh437A67+isnApgShSnZl4NlrD+Dy8afePZpYvj66hmrq4wc8WnN8gDmn9AFnBYWjsckXVO9IT5i+fTtXb0KvqLm+sHH++euv4O1PPwe9oalzjibtE3gukVVmx6RDm6O20cs1mqpjXYms027m5r13azHnGrMEyOXLNQM2r8sIvjxNS8Gu1Q+XFygfxK74UA1j3yRBVUHcxmrItCTGF1zOehLORmVkV6lJkS5iVcJ3tEht3pBVFO6IYdKUsx+iiCQ8Ch+k0Nh3qTOFH1yrKdS1qaVOF+eBZc5hiBxC2LY2W1SCsJl9GAEXoivWNtYIw+CM+y7D9EGMvhi/3X313SMzlcKTQ0i1Y+McwzcbBWGMYwduwJ1HH/Z99tEHHyfLvpMQcCGjRIyuKRJDbNAN0wepEgTGrsfnAQCMnFNUDCFVi0vvYwdu5JyPzFRYG9+SbMqJEfmvX+/CnqMz8HzfxaRl5KQEHFdbH+11XVNWDNygG0e+rk12vt7e9fh8n29j+Zo2fKWONwDIOXPiLfMVtQjSmHBskpikgNP3zdumYPh9BB/OKZNuUYlY51tkMnMlCVtDchhTNmoXpGvjHscTVLOV2nm8LXR0cM0ZucLqyQE3AH3fbDMlM4obl+fzfRdhz9EZOFy9mQsd+5q37bumfRy1eiPfUMPdoHW4ejP/flFvxdo2QflA3Qv2QVHJgfPcXf6w7bMpgrPa8GW7ptpw5xNvpvOoDYUmX2Y+Acd5S5D6vSnT2bb06t1rn7cP8XnxPI56O9NVdejbeKn99r7JzLZFmHpRjTNHxc3hFE0+39HPpymZosnrw9ekHeVvPajwG6apqkl1TdP7R3jgxM9T94KPh00ViPcyp2nbLLXdlWpscsjrD45bvukBh3f1ubhy1pypVY6QEpNbfXA3h9kMjZuuRU81TAbGz4EabIZROZiSBOarJ1O88kYNLql422INJw0q1jgrhaadsdRSffTSoct0rhFPH41DAkW/ljKlzZDcXW3Uq98+GgzT9D/8+B08u//TQJLVq5WiG4B6ZWULyCIrmxAfb2yuw5M/H8O777w/sBlMn6oVXfGYpvhUxcp9Pd01JYzaB6FntNBR05btimgAxu5mo6qJUYx+MeV+jB6hSaKo/4yoiODDZb7Ol/ufBBWZwEJe/XZN76lzRm0BTdm1TW2aVDw5o+M4wtU/GtYqAU4SnFJ51MnUNJUcRgXGmYLGTmFDKupsHIxc5LyuKJ7jniBGyZnTtxq3issXk/D8ufc5afciEAjGBP8Bgv29JkzA+PIAAAAASUVORK5CYII=',
    plane: 'assets/sprites/plane.png',
    cristo: 'assets/sprites/cristo.png',
    caramelo: 'assets/sprites/caramelo.png',
};
```

### `js/assets.js`

```javascript
/* Carregamento e desenhos de reserva para os sprites. */
const IMG = {};

function spriteReserva(nome){
    if (nome === 'catrun' || nome === 'caramelo' || nome === 'cristo') return null;
    const tela = document.createElement('canvas');
    const cachorro = /^dog[1-5]$/.test(nome);
    const gato = nome.startsWith('cat_');
    tela.width = cachorro ? 71 : gato ? 24 : 32;
    tela.height = cachorro ? 62 : gato ? 26 : 32;
    const ctx = tela.getContext('2d');
    const bloco = (cor, x, y, w, h) => {
        ctx.fillStyle = cor;
        ctx.fillRect(x, y, w, h);
    };

    if (gato){
        const pelo = {
            cat_banguela:'#4b475d', cat_branco:'#fff3ef', cat_luke:'#adacb2',
            cat_poseidon:'#ff8a47', cat_siames:'#d4ab84', cat_sabio:'#e4dbef'
        }[nome];
        bloco('#21172d', 4, 6, 17, 19);
        bloco('#21172d', 5, 1, 5, 9);
        bloco('#21172d', 15, 1, 5, 9);
        bloco(pelo, 6, 3, 3, 7);
        bloco(pelo, 16, 3, 3, 7);
        bloco(pelo, 6, 8, 13, 15);
        bloco(pelo, 2, 18, 5, 4);
        bloco('#9ee875', 8, 11, 2, 3);
        bloco('#9ee875', 15, 11, 2, 3);
        bloco('#ff9ca9', 12, 15, 2, 2);
    } else if (cachorro){
        bloco('#332039', 5, 22, 50, 29);
        bloco('#a46143', 8, 25, 45, 21);
        bloco('#a46143', 42, 11, 22, 24);
        bloco('#7b453d', 51, 7, 11, 16);
        bloco('#e95c69', 56, 19, 5, 4);
        bloco('#38203a', 61, 25, 8, 5);
        for (const x of [10, 24, 39, 54]) bloco('#673744', x, 44, 8, 17);
    } else if (nome === 'plane'){
        bloco('#453068', 1, 13, 30, 8);
        bloco('#f7e9ff', 3, 11, 24, 8);
        bloco('#c58bff', 12, 5, 8, 7);
        bloco('#c58bff', 12, 19, 8, 7);
        bloco('#21172d', 8, 22, 4, 6);
        bloco('#21172d', 22, 22, 4, 6);
    } else {
        bloco('#4a1380', 3, 2, 26, 27);
        bloco('#c58bff', 5, 4, 22, 23);
        bloco(nome === 'yarn' ? '#ffc83d' : '#7d32b8', 7, 6, 18, 19);
        ctx.fillStyle = '#fff0d2';
        ctx.font = 'bold 19px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(nome === 'yarn' ? '≈' : '5', 16, 23);
    }
    return tela;
}

function carregarSprite(nome, src){
    return new Promise(resolve => {
        const imagem = new Image();
        const finalizar = (erro) => {
            clearTimeout(limite);
            imagem.onload = imagem.onerror = null;
            if (!erro) IMG[nome] = imagem;
            else {
                console.warn('[Is Five Cats] Sprite ' + nome + ': ' + erro + ' Usando desenho de reserva.');
                IMG[nome] = spriteReserva(nome);
            }
            resolve();
        };
        const limite = setTimeout(() => finalizar('Tempo de carregamento excedido.'), 6000);

        imagem.onload = () => {
            // A troca de paleta e a animação recortam e leem pixels destas imagens.
            if (nome === 'catrun' || nome === 'dog1' || nome === 'caramelo'){
                const [w, h] = nome === 'catrun' ? [264, 44] : nome === 'dog1' ? [71, 62] : [992, 100];
                if (imagem.width !== w || imagem.height !== h){
                    finalizar('Dimensões esperadas: ' + w + '×' + h + '.');
                    return;
                }
            }
            if (nome === 'catrun' || nome === 'dog1'){
                const tela = document.createElement('canvas');
                const ctx = tela.getContext('2d');
                try {
                    ctx.drawImage(imagem, 0, 0);
                    ctx.getImageData(0, 0, 1, 1);
                } catch {
                    finalizar('O navegador bloqueou a leitura dos pixels. Use PNG incorporado em file:// ou um PNG servido pelo mesmo endereço em HTTP.');
                    return;
                }
            }
            finalizar();
        };
        imagem.onerror = () => finalizar(src.startsWith('data:') ? 'PNG incorporado inválido.' : 'Arquivo indisponível: ' + src + '.');
        imagem.src = src;
    });
}

function loadAssets(){
    return Promise.all(Object.entries(SPRITES).map(([nome, src]) => carregarSprite(nome, src)));
}

function spr(im, x, y, w, h){
    g.imageSmoothingEnabled = false;
    g.drawImage(im, x, y, w, h);
}

function drawImg(nome, cx, cy, h){
    const im = IMG[nome];
    if (!im) return;
    const w = h * im.width / im.height;
    spr(im, Math.round(cx - w / 2), Math.round(cy - h / 2), w, h);
}
```

### `js/audio.js`

```javascript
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
```

### `js/config.js`

```javascript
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
```

### `js/cutscene.js`

```javascript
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
```

### `js/entities.js`

```javascript
/* Is Fives Cats — js/entities.js
 * Sprites e entidades: gatos jogáveis (spritesheet de corrida), cachorros comuns, Cachorro Caramelo
 * (spritesheet de 8 quadros, espelhado), NPCs (Gato Sábio), fios/novelos e o BOSS Cachorrão (arena, IA, HP, stun, desenho).
 */

// ===== IMAGE MAPPING · GATOS: sprites anexados na ordem Banguela, Síria, Luke, Poseidon e Anakim =====
const CATIMG={banguela:'cat_banguela', branco:'cat_branco', luke:'cat_luke', poseidon:'cat_poseidon', siames:'cat_siames', sabio:'cat_sabio'}; // branco=Síria, siames=Anakim, sabio=Gato Sábio (v3.5: antigo mago/sábio)
const cache={};
function cat(n,pose,f){ // devolve canvas 128x128 (sprite na grade 4x); poses = transformações do mesmo sprite
    const k=n+pose+f; if(cache[k]) return cache[k];
    if(pose=='run'){ const r=runCat(n,f); return IMG.catrun?(cache[k]=r):r; } // Lógica de fatiamento dos 6 frames do spritesheet (ver runCat)
    if(pose=='jump'){ const r=runCat(n,0); return IMG.catrun?(cache[k]=r):r; } // pulo: usa o quadro de corpo totalmente esticado do spritesheet (sem deformar o sprite parado)
    const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'); x.imageSmoothingEnabled=false;
    const im=IMG[CATIMG[n]]; if(!im) return c;
    const sw=im.width*4, sh=im.height*4;
    x.translate(64,124);
    if(pose=='sit'){ const sq=(f%2)?4:0; x.scale(1,(sh-sq)/sh); }                         // respiração (achata 1 pixel)
    else { x.scale(.92,1.08); x.rotate(-.05); }                                            // pulo: esticar
    x.drawImage(im,-sw/2,-sh,sw,sh);
    if(n=='sabio'){ // ★ BARBA DO GATO SÁBIO (v3.6): barbinha branca desenhada no Canvas sobre o queixo do sprite (23x26 px, escala 4x; queixo em x=9,5 e y=12,5 do sprite)
        const bx=px=>-sw/2+px*4, by=py=>-sh+py*4;                // coordenadas do sprite -> canvas (já dentro da respiração/pulo)
        x.beginPath(); x.moveTo(bx(7.7),by(12.6));
        x.quadraticCurveTo(bx(7.5),by(15.4),bx(9.5),by(17.3));   // lado esquerdo até a ponta
        x.quadraticCurveTo(bx(11.5),by(15.4),bx(11.3),by(12.6)); // lado direito de volta
        x.quadraticCurveTo(bx(9.5),by(13.4),bx(7.7),by(12.6));   // borda de cima (linha da boca)
        x.closePath(); x.fillStyle='white'; x.fill(); x.lineWidth=1.6; x.strokeStyle='#a99bc4'; x.stroke(); // contorno lilás p/ destacar do pelo branco
        x.beginPath(); x.moveTo(bx(8.6),by(14.0)); x.lineTo(bx(8.9),by(15.7)); x.moveTo(bx(9.5),by(14.3)); x.lineTo(bx(9.5),by(16.5)); x.moveTo(bx(10.4),by(14.0)); x.lineTo(bx(10.1),by(15.7));
        x.lineWidth=1; x.strokeStyle='#cfc6e0'; x.stroke();      // fios da barba
    }
    return cache[k]=c;
}

// ===== CICLO DE CORRIDA (run cycle) =====
// Os sprites anexados são imagens únicas. Aqui geramos RUN_N quadros por ciclo de passada (pernas alternadas, corpo quicando,
// tronco inclinado e cauda balançando) para que gatos e cachorros CORRAM de verdade em vez de deslizar como uma foto parada.
const RUN_N=8; // quadros por ciclo completo de corrida
// Pose de uma perna na fase u (0..1): 1ª metade = apoio (pé desliza para trás no chão); 2ª = balanço (pé sobe e vai para frente)
function stepPose(u,S,L){ u=((u%1)+1)%1; if(u<.5) return {x:S*(1-4*u), y:0}; const s=(u-.5)*2; return {x:-S+2*S*s, y:L*Math.sin(Math.PI*s)}; }
// ===== CORRIDA DOS GATOS JOGÁVEIS: SPRITESHEET DE 6 QUADROS (substitui o antigo gerador procedural deformado) =====
// Cada quadro é um QUADRADO de CAT_SIZE x CAT_SIZE px; os 6 ficam lado a lado (frameX = 0..5) numa faixa de 264x44 px.
const CAT_RUN_N=6;     // quantidade de quadros do ciclo de corrida dos gatos (cachorros/chefe continuam com RUN_N)
const CAT_SIZE=44;     // largura = altura de cada quadro no spritesheet (sempre quadrado => sem deformação)
const CAT_STAGGER=9;   // staggerFrames: a cada 9 unidades de distância andada (p.ph) troca de quadro => a velocidade da animação acompanha o deslocamento
function catRunFrame(ph){ return Math.floor((ph||0)/CAT_STAGGER)%CAT_RUN_N; } // frameX atual a partir da distância percorrida
// Paleta-base do spritesheet (ordem fixa) e paleta de cada skin: contorno, pelagem, sombra, coleira, tom médio, pontas, brilho do olho, olho, tag, tag escura, focinho
const CAT_BASE=['#1c0409','#efe1d9','#dcccc5','#c8b3a9','#ceaa90','#86634f','#f2edef','#64abea','#facd56','#eba528','#e89696'];
const CAT_SKINPAL={ // siames (Anakim) = cores originais do spritesheet; as demais trocam só as cores (mesma silhueta e mesmos quadros)
    banguela:['#121111','#363636','#2c2c2c','#a9645d','#2e2e2e','#242323','#dfe8b0','#97ac58','#f0c040','#c88a20','#a9645d'],
    branco:  ['#5a2a30','#ffffff','#f4ecee','#f2b0cc','#f3e4e8','#e8d6dc','#ffffff','#5aaef0','#f0c040','#e0a020','#f4a0a8'],
    luke:    ['#4a2a2e','#b8bab8','#a4a6a4','#e8c030','#a0a2a0','#7a7c7a','#ffffff','#e6d060','#f08cb0','#d06890','#f0a0a8'],
    poseidon:['#3e000b','#ff8344','#f26f30','#4aa0f0','#ea6a28','#c8501a','#ffffff','#8bc34a','#f0c040','#d09020','#f08888']
};
const catSheets={};
function catSheet(n){ // devolve a faixa de 6 quadros já recolorida para a skin n (gerada uma única vez e guardada em cache)
    if(catSheets[n]) return catSheets[n];
    const im=IMG.catrun; if(!im) return null;
    const c=document.createElement('canvas'); c.width=im.width; c.height=im.height; const x=c.getContext('2d'); x.imageSmoothingEnabled=false; x.drawImage(im,0,0);
    const pal=CAT_SKINPAL[n];
    if(pal){ // recolore por correspondência exata de cor (o PNG usa só 11 cores fixas)
        const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
        const map={}; CAT_BASE.forEach((h,i)=>{ const b=rgb(h); map[(b[0]<<16)|(b[1]<<8)|b[2]]=rgb(pal[i]); });
        const id=x.getImageData(0,0,c.width,c.height), d=id.data;
        for(let i=0;i<d.length;i+=4){ if(!d[i+3]) continue; const t=map[(d[i]<<16)|(d[i+1]<<8)|d[i+2]]; if(t){ d[i]=t[0]; d[i+1]=t[1]; d[i+2]=t[2]; } }
        x.putImageData(id,0,0);
    }
    return catSheets[n]=c;
}
function runCat(n,f){ // quadro f (0..CAT_RUN_N-1) da corrida do gato n => canvas 128x128 (cada quadro quadrado é esticado igualmente em X e Y)
    const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'); x.imageSmoothingEnabled=false;
    const sh=catSheet(n); if(!sh) return cat(n, 'sit', f);
    const frameX=((f%CAT_RUN_N)+CAT_RUN_N)%CAT_RUN_N; // índice do quadro na faixa
    x.drawImage(sh, frameX*CAT_SIZE,0,CAT_SIZE,CAT_SIZE, 0,0,128,128); // recorte exato do quadrado (sx,sy,sw,sh) => destino 128x128 sem distorção
    return c;
}
// Cachorros (e o Cachorrão): 4 pernas em fases alternadas (balanço de pé + levantada) e tronco/cabeça subindo e descendo.
// As linhas das pernas (a partir de y=46 do sprite) são recortadas e deslocadas mais quanto mais perto do pé (efeito pêndulo).
function dogLegs(im,f,o={}){
    const c=document.createElement('canvas'); c.width=71; c.height=64; const x=c.getContext('2d'); x.imageSmoothingEnabled=false;
    const w=im.width, h=im.height, top=46, S=o.S||3, L=o.L||3, ph=f/RUN_N, bob=-Math.round(Math.abs(Math.sin(ph*6.2832))), B0=1;
    c._bob=bob;
    x.drawImage(im,0,0,w,top,0,B0+bob,w,top);                              // tronco + cabeça
    const edges=[0,22,34,48,w], off=[0,.5,0,.5];                            // 4 grupos de colunas = 4 pernas
    for(let gi=0;gi<4;gi++){
        const st=stepPose(ph+off[gi],S,L), x0=edges[gi], gw=edges[gi+1]-x0;
        const dest=r=>{ const t=(r-top)/(h-1-top); return B0+r+Math.round(bob*(1-t)-st.y*t); };
        for(let r=top;r<h;r++){
            const t=(r-top)/(h-1-top), dx=Math.round(st.x*t), y0=dest(r), y1=r<h-1?dest(r+1):y0+1, dh=Math.max(1,Math.min(3,y1-y0));
            x.drawImage(im,x0,r,gw,1,x0+dx,y0,gw,dh);
        }
    }
    return c;
}


// Lógica de desbloqueio do Luke e Poseidon: skins liberadas após encontrá-los
const SKINS=['banguela','branco','luke','poseidon'], SKIN_NAME={banguela:'Banguela',branco:'Síria',luke:'Luke',poseidon:'Poseidon',siames:'Anakim'}; // nomes padronizados (gato branco = Síria)
const isUnlocked=n=>n=='banguela'||(n=='branco'&&S.unlockedWhite)||(n=='luke'&&S.unlockedLuke)||(n=='poseidon'&&S.unlockedPoseidon);


function mkDog([a,b,y]){
    const pl=plats.find(([px,py,pw])=>py==y && a<px+pw && b>px);
    if(pl){ a=Math.max(a,pl[0]); b=Math.min(b,pl[0]+pl[2]); }
    // Vida ajustada para 3
    return {x:a, y:y-DH, gy:y, a, b, d:1, hp:3, cool:0, ph:0}; // ph = distância andada (anima as pernas) // gy = topo da plataforma (Y fixo)
}


// ===== IMAGE MAPPING · CACHORROS: pitbull anexado como sprite base (dog1..dog5 = fases 1..5) =====
// Expressão de raiva (sobrancelhas, olhos vermelhos, presas, veia na testa) + roupa: 1 Rio (camisa do Brasil), 2 Egito (nemes),
// 3 Portugal (chapéu de navegador + listras), 4 Japão (hachimaki + haori), 5 Ártico (ROUPAS DE ELFO: gorro pontudo, túnica verde, cinto)
const DW=42, DH=30; // caixa de colisão dos cachorros (sprite maior que o antigo)
// ★ v4.4 · ANIMAÇÃO DO CACHORRO CARAMELO (Fase 1) COM SPRITE SHEET REAL: 8 quadros de caminhada (faixa 8x1) já recortados, sem fundo xadrez,
// todos voltados para a DIREITA e com as patas apoiadas na mesma linha do chão. O ciclo percorre os 8 quadros em ordem e fecha em loop (7 -> 0).
// Cadência por DISTÂNCIA andada (d.af acumula sp/passo): ele só troca de pata quando realmente anda, sem "deslizar" nem acelerar sozinho.
const CARAM_N=8, CARAM_CW=124, CARAM_CH=100;   // nº de quadros e tamanho de cada quadro na faixa (px)
const CARAM_PASSO=5.2;      // px andados por quadro na patrulha (0,8 px/tick => ~9 quadros/s, passo natural)
const CARAM_PASSO_ATK=3.6;  // px andados por quadro na investida (1,1 px/tick => ~18 quadros/s, trote rápido)
const CARAM_EYE_X=100, CARAM_EYE_Y=[19.2,19.2,19.2,18,18.5,18.5,18.5,18.4]; // ★ v4.5 · posição do olho (px do quadro original 124x100) medida em cada um dos 8 quadros
function caramFrame(f,fl,a){ // f = quadro 0..7; fl=1 => flash branco ao ser atingido; a=1 => investida (corpo levemente inclinado p/ frente)
    // Fixa o brilho do olho depois de reduzir cada quadro para a metade.
    const sh=IMG.caramelo, c=document.createElement('canvas'); c.width=71; c.height=64; const x=c.getContext('2d'); // tamanho final 71x64 (1:1 no render)
    
    x.save(); x.translate(35,60); if(a) x.rotate(.05); // pivô nos pés: a investida inclina o corpo sem tirar as patas do chão
    x.drawImage(sh, f*CARAM_CW,0,CARAM_CW,CARAM_CH, -31,-49,62,50); // recorte exato do quadro f (sx,sy,sw,sh) -> destino reduzido (dx,dy,dw,dh)
    const ex=Math.round(-31+CARAM_EYE_X*.5), ey=Math.round(-49+CARAM_EYE_Y[f]*.5); // centro do olho no destino
    x.fillStyle='#1a0e06'; x.fillRect(ex-1,ey-1,3,3);                  // olho escuro, proporcional à cabeça
    x.fillStyle='#ffffff'; x.fillRect(ex,ey-1,1,1);                    // brilho do olho
    x.restore();
    if(fl){ x.globalCompositeOperation='source-atop'; x.fillStyle='#fff'; x.fillRect(0,0,71,64); }
    return c;
}
function dogSpr(ph,f,fl,a=0){ // f = quadro (0..RUN_N-1) do ciclo de corrida; fl=1 => flash branco ao ser atingido; a=1 => investida (só Caramelo)
    const k='d'+ph+f+fl+(ph==1?a:0); if(cache[k]) return cache[k];
    if(ph==1 && IMG.caramelo) return cache[k]=caramFrame(f,fl,a); // ★ v4.2 · Fase 1 usa o Cachorro Caramelo (animado)
    const im=IMG['dog'+ph]; if(!im){ const e=document.createElement('canvas'); e.width=71; e.height=64; return e; }
    const c=dogLegs(im,f); // 4 pernas alternando + tronco balançando (ver dogLegs)
    if(fl){ const x=c.getContext('2d'); x.globalCompositeOperation='source-atop'; x.fillStyle='#fff'; x.fillRect(0,0,71,64); }
    return cache[k]=c;
}

function drawNpc(n,pos,label){ // NPC virado para o jogador
    g.save(); g.translate(pos[0]+32,pos[1]-56); g.scale(-1,1); spr(cat(n,'sit',Math.floor(L.t/30)%2),0,0,64,64); g.restore();
    tx(label, pos[0],pos[1]-62, 11, '#fff', 'center');
}

// Ajuste visual do fio dourado: fio torto flutuando
function drawFio(x,y,k=1){
    g.save(); g.translate(x,y); g.scale(k,k); g.rotate(-.35+Math.sin(FXFR()/25)*.12);
    g.shadowColor='#ffd36b'; g.shadowBlur=S.calm?0:8; /* ACESSIBILIDADE: sem brilho/balanço no fio */ g.lineCap='round'; g.lineJoin='round';
    const path=()=>{ g.beginPath(); g.moveTo(-16,5); g.bezierCurveTo(-12,-11,-5,11,0,-2); g.bezierCurveTo(5,-13,9,9,14,-6); g.bezierCurveTo(18,-12,21,1,15,2); };
    g.strokeStyle='#b8860b'; g.lineWidth=5; path(); g.stroke();
    g.shadowBlur=0; g.strokeStyle='#ffd36b'; g.lineWidth=3; path(); g.stroke();
    g.strokeStyle='#fff2b0'; g.lineWidth=1; path(); g.stroke();
    g.restore();
}

// ===== IMAGE MAPPING · NOVELO DOURADO: imagem anexada (com aura) =====
function drawBall(cx,cy,r){
    const im=IMG.yarn; if(!im){ g.fillStyle='#ffc83d'; g.beginPath(); g.arc(cx,cy,r,0,7); g.fill(); return; }
    const w=r*2.56, h=w*im.height/im.width; g.drawImage(im,cx-w/2,cy-h/2,w,h);
}

// Novelo dourado gigante: 4 fios convergem e formam a bola
function drawGiantBall(a){
    const cx=W/2, cy=128, m=Math.min(1,a/60);
    if(m<1){
        g.strokeStyle='#ffc83d'; g.lineWidth=3;
        [[-140,-20],[140,-20],[-140,20],[140,20]].forEach(([dx,dy])=>{ g.beginPath(); g.arc(cx+dx*(1-m),cy+dy*(1-m),8,0,7); g.stroke(); });
        g.lineWidth=1;
    } else {
        drawBall(cx,cy,Math.min(30,14+(a-60)*.4)); // novelo (imagem anexada)
    }
}


// =====================================================================================================
// ===== BOSS FINAL · CACHORRÃO (arena do Templo da Sabedoria) =====
// Fluxo: pega o último Fio Dourado -> startBoss() -> chefe despenca (enter) -> diálogo (intro) -> luta (fight)
//        100% COMBATE FÍSICO (v3.6: quiz removido) -> chefe derrotado foge correndo (win) -> startFinal() (cutscene final já existente)
// O Cachorrão NÃO aparece no mapa: só nas cutscenes e nesta arena (tela fixa própria; o level design da fase 5 não é tocado).
// =====================================================================================================
const BA={GY:300, plats:[[50,205,110],[480,205,110],[265,150,110]]};   // chão e plataformas de refúgio da arena
// ★ HP DO BOSS REBALANCEADO (v3.6): sem perguntas, só os novelos de ataque matam o Cachorrão.
//   v3.7: com a janela de stun maior o jogador acerta bem mais novelos por ciclo, então o HP subiu de 60 para 120 (3 de dano por novelo = 40 acertos).
//   Estimativa: ~5 acertos por ciclo de ataque (~5-7 s) => luta de ~45-70 s. Abaixo de 50% de vida ele entra em FÚRIA (mais rápido).
const BOSS_HP=120, DMG_YARN=3;                                             // vida total do chefe | dano de cada novelo acertado
// ★ TEMPO DE STUN EXPANDIDO (v3.7), em ticks (60 = 1 s). Antes: 75 (canto) e 60 (pisada). Agora o chefe fica TONTO ~4,5 s no canto após bater na parede:
const STUN_CANTO=270, STUN_CANTO_FURIA=190;                                // boss parado e tonto no canto (normal | em fúria)
const REST_PISADA=120, REST_PISADA_FURIA=85;                               // descanso após a pisada no chão (normal | em fúria)
// v3.6: QB (4 perguntas) NÃO é mais usado na luta; a lista só continua existindo porque o Banco de Perguntas (Modo DEV/LocalStorage) a semeia.
const QB=[
    {s:'Astronomia', q:'Qual é o planeta mais próximo do Sol?', o:['Vênus','Mercúrio','Marte','Terra'], a:1, e:'Mercúrio é o planeta mais próximo do Sol.'},
    {s:'Matemática', q:'Quanto é 12 × 12?', o:['124','132','144','156'], a:2, e:'12 × 12 = 144.'},
    {s:'Ciências', q:'Qual gás as plantas absorvem na fotossíntese?', o:['Gás carbônico','Oxigênio','Nitrogênio','Hélio'], a:0, e:'As plantas usam o gás carbônico (CO₂) para produzir seu alimento.'},
    {s:'Geografia', q:'Qual é o maior oceano da Terra?', o:['Atlântico','Índico','Ártico','Pacífico'], a:3, e:'O Pacífico cobre cerca de um terço da superfície do planeta.'}
];
const BD_INTRO=[
    {w:'d',t:'GRRR! Então foi você quem juntou todos os Fios Dourados!'},
    {w:'d',t:'Esse Novelo Gigante sempre foi MEU! Entregue-o agora!'},
    {w:'p',t:'Nunca! O novelo pertence a todos os gatos!'},
    {w:'d',t:'Então prove! Enfrente os meus dentes e lance seus novelos, se for capaz!'}
];
const BD_WIN=[
    {w:'d',t:'Argh... meu novelo... eu só queria um pouquinho de lã...'},
    {w:'p',t:'Nunca é tarde para aprender a dividir, Cachorrão!'}
];
let B=null;
const bossDlg=()=>S.m=='boss' && B && (B.ph=='intro' || (B.ph=='win' && B.ws==1));
const bdChars=()=>Math.max(0,Math.floor(B.dt*.8));
const btoast=s=>{ B.ts=s; B.tt=220; };

// --- sprite do Cachorrão: pitbull da fase 1 recolorido (camisa carmesim, detalhes roxos) + capa + coroa, desenhado em 2x ---
function rgb2hsl(r,g,b){ r/=255; g/=255; b/=255; const mx=Math.max(r,g,b), mn=Math.min(r,g,b), l=(mx+mn)/2, d=mx-mn; let h=0,s=0;
    if(d){ s=l>.5?d/(2-mx-mn):d/(mx+mn); h=mx==r?((g-b)/d+(g<b?6:0)):mx==g?(b-r)/d+2:(r-g)/d+4; h*=60; } return [h,s,l]; }
function hsl2rgb(h,s,l){ const k=n=>(n+h/30)%12, a=s*Math.min(l,1-l), f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1))); return [Math.round(f(0)*255),Math.round(f(8)*255),Math.round(f(4)*255)]; }
let bossSrc=null;
function bossBase(){
    if(bossSrc) return bossSrc;
    const im=IMG.dog1, c=document.createElement('canvas'); c.width=im.width; c.height=im.height; const x=c.getContext('2d'); x.drawImage(im,0,0);
    const id=x.getImageData(0,0,c.width,c.height), d=id.data;
    for(let i=0;i<d.length;i+=4){
        if(d[i+3]<40) continue; const mx=Math.max(d[i],d[i+1],d[i+2]), mn=Math.min(d[i],d[i+1],d[i+2]); if(mx-mn<45) continue; // cinzas/branco/preto não mudam
        const [h,s,l]=rgb2hsl(d[i],d[i+1],d[i+2]); if(h<35||h>170) continue;                                              // só amarelo/verde (a roupa)
        const [r,g2,b]=hsl2rgb(h<85?350:275, Math.min(1,s*.95), l*.8); d[i]=r; d[i+1]=g2; d[i+2]=b;
    }
    x.putImageData(id,0,0); return bossSrc=c;
}
function bossFrame(f,fl){ // quadro f do ciclo de corrida do chefe; fl=1 flash branco (dano), fl=2 silhueta escura (flashback)
    const k='B'+f+'_'+fl; if(cache[k]) return cache[k];
    const OX=29, c=document.createElement('canvas'); c.width=100; c.height=64; const x=c.getContext('2d'); x.imageSmoothingEnabled=false;
    if(!IMG.dog1) return c;
    const dog=dogLegs(bossBase(),f,{S:3.4,L:3.6}), bob=dog._bob, wv=Math.sin(f/RUN_N*6.2832)*2.2;
    x.fillStyle='#6a1230'; x.beginPath(); x.moveTo(OX+52,31+bob); x.lineTo(OX+20,29+bob+wv); x.lineTo(OX+2,44+bob+wv*1.6); x.lineTo(OX+10,52+bob+wv); x.lineTo(OX+30,50+bob); x.lineTo(OX+46,46+bob); x.closePath(); x.fill(); // capa ao vento
    x.drawImage(dog,OX,0);
    const cy=3+bob; x.fillStyle='#ffd36b'; x.fillRect(OX+41,cy+4,12,4); x.fillRect(OX+41,cy+1,2,3); x.fillRect(OX+46,cy-1,2,5); x.fillRect(OX+51,cy+1,2,3); // coroa
    x.fillStyle='#b8860b'; x.fillRect(OX+41,cy+7,12,1); x.fillStyle='#e0245e'; x.fillRect(OX+47,cy+5,2,2);
    if(fl){ x.globalCompositeOperation='source-atop'; x.fillStyle=fl==1?'#fff':'rgba(10,4,24,.78)'; x.fillRect(0,0,100,64); }
    return cache[k]=c;
}
function drawBossSpr(b){
    const dead=b.st=='dead', moving=b.st=='walk'||b.st=='charge'||(dead&&B.ws==2);
    const f=moving?Math.floor(b.ph/7)%RUN_N:0, fl=(!S.calm&&b.fl>0&&Math.floor(b.fl/2)%2==0)?1:0, S2=2;
    g.fillStyle='rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(b.x,BA.GY+3,Math.max(2,58*(1-(BA.GY-b.y)/400)),9,0,0,7); g.fill(); // Correção do travamento do Boss: raio negativo da sombra (b.y=-170 na entrada) lançava IndexSizeError e matava o loop
    g.save(); g.translate(b.x,b.y);
    if(b.st=='tele') g.translate(Math.sin(B.t*1.7)*2,0);                                // treme antes de atacar
    if(dead&&B.ws<2){ const tl=Math.min(.45,B.t/110*.45); g.rotate(-tl*(b.face<0?-1:1)); g.translate(0,Math.min(8,B.t/12)); } // cambaleia e tomba
    if(b.st=='roar') g.scale(1+.03*Math.sin(FXFR()/4),1);
    g.scale(b.face<0?-S2:S2, S2*(b.st=='tele'?.94:b.st=='slam'?.9:1)); g.imageSmoothingEnabled=false;
    g.drawImage(bossFrame(f,fl),-64,-58,100,64); /* ★ TRAVA DE SOLO: sprite 3 px mais baixo, as patas encostam na linha do chão (BA.GY) */       // pés exatamente em b.y
    if(!dead){ g.fillStyle=`rgba(255,40,40,${.45+.3*Math.sin(FXFR()/6)})`; [[8,-41],[19,-40]].forEach(([ex,ey])=>{ g.beginPath(); g.arc(ex,ey,3.2,0,7); g.fill(); }); } // olhos brilhando
    g.restore();
}

// --- lógica da luta ---
function startBoss(){
    // v3.6: o chefe não usa mais perguntas (qbApplyBoss() removido desta função)
    L.parts=[]; L.tt=0;
    L.t=Math.max(L.t,60); // v3.5 · BUGFIX (tela preta): drawLevel() cobre a tela de preto enquanto L.t<40; no atalho DEV o contador ficava em 0
    B={ ph:'enter', t:0, dl:BD_INTRO, di:0, dt:0, ws:0, coins:[], coinT:60,
        p:{x:70,y:BA.GY-28,vx:0,vy:0,w:26,h:28,face:1,on:1,hp:3,inv:0,ax:0,ph:0,lf:0},
        b:{x:520,y:-170,vy:0,vx:0,face:-1,st:'drop',t:0,wt:70,rest:60,hp:BOSS_HP,max:BOSS_HP,inv:0,fl:0,ph:0,next:'charge',rage:0,stun:0},
        shown:BOSS_HP, yarns:[], waves:[], pops:[], shake:0, atkCool:0, hits:0, tt:0, ts:'', deaths:0 };
    S.m='boss'; beep(110,.5,'sawtooth'); say('O Cachorrão apareceu! Batalha final!');
}
function advB(){ // avança o diálogo (intro ou fala de derrota)
    if(!bossDlg()) return;
    const s=B.dl[B.di];
    if(bdChars()<s.t.length){ B.dt=s.t.length/.8+1; return; }
    B.di++; B.dt=0;
    if(B.di>=B.dl.length){
        if(B.ph=='intro'){ B.ph='fight'; B.b.st='walk'; B.b.t=0; B.b.wt=70; btoast(`□ Atacar: lançar novelo (gasta 1 moeda-pata · ${DMG_YARN} de dano) · Acerte ${Math.ceil(BOSS_HP/DMG_YARN)} novelos!`); say('Lute! Lance novelos com o botão atacar para derrotar o Cachorrão.'); }
        else { B.ws=2; B.t=0; B.b.face=1; }
    } else say(B.dl[B.di].t);
}
function bPlayer(ctrl){ // física do jogador na arena (mesma do mapa); ctrl=0 trava os comandos nos diálogos
    const p=B.p, ax=ctrl ? Entrada.horizontal() : 0;
    p.ax=ax; p.vx=ax*FISICA_JOGADOR.passo; if(ax) p.face=ax;
    if(ctrl && Entrada.pulo() && p.on){ p.vy=-FISICA_JOGADOR.salto; p.on=0; dust(p.x+13,p.y+28); somPulo(); }
    if(ax&&p.on){ p.ph+=3; const fi=Math.floor(p.ph/8)%RUN_N; if(fi!==p.lf&&fi%4==0) dust(p.x+13-ax*8,p.y+28); p.lf=fi; } // distância percorrida alimenta o ciclo de corrida
    p.vy=Math.min(p.vy+FISICA_JOGADOR.gravidade,FISICA_JOGADOR.quedaMaxima); p.x=clamp(p.x+p.vx,0,W-p.w);
    const pb=p.y+p.h; p.y+=p.vy; let land=0;
    for(const [x,y,w] of [[0,BA.GY,W],...BA.plats]) if(p.x+p.w>x && p.x<x+w && p.vy>=0 && pb<=y+1 && p.y+p.h>=y){ p.y=y-p.h; p.vy=0; land=1; }
    if(land){ if(!p.on) dust(p.x+13,p.y+28); p.on=1; } else p.on=0;
    if(p.inv>0) p.inv--;
    if(devImortalAtivo()&&p.y>H+80){
        Object.assign(p,{x:70,y:BA.GY-p.h,vx:0,vy:0,on:1,inv:60});
        btoast('Imortalidade · voltou à arena!');
    }
}
function hurtB(dir){ if(devImortalAtivo()) return; const p=B.p; p.hp--; p.inv=90; p.vy=-6; p.on=0; p.x=clamp(p.x+dir*34,0,W-p.w); beep(150,.2,'sawtooth'); vib(100); B.shake=Math.max(B.shake,10); if(p.hp<=0) deathB(); }
// ★ v4.1 · RESPAWN DO ÁRTICO AO MORRER NO BOSS CACHORRÃO: o jogador volta ao INÍCIO da fase do Ártico (Fase 5).
// FLAG DE PERGUNTAS JÁ RESPONDIDAS: L.jaRespondida[i] guarda quais caixas foram concluídas; elas continuam desativadas (L.q[i]=1)
// e as portas continuam abertas, então o jogador atravessa a fase sem refazer o quiz e enfrenta o Boss de novo.
function reiniciarArticoAposMorteNoBoss(){
    addScore(-0.5); // penalidade de morte (a trava mínima em 0 continua em addScore)
    // 1) salva a flag de respostas ANTES de qualquer reposicionamento
    L.jaRespondida = Q.map((_,i)=>!!L.q[i]);
    // 2) volta o jogador ao início do mapa do Ártico com vida cheia
    Object.assign(L.p,{x:60,y:GY-28,vx:0,vy:0,hp:3,inv:90,on:1,face:1});
    L.ck=null; L.ckI=-1; L.cka=[]; // início da fase (checkpoints podem ser reativados na travessia)
    L.cam.x=0; L.cam.y=clamp(GY-216,0,WH-H);
    // 3) mantém as perguntas já respondidas desativadas (não exige resposta de novo) e as portas abertas
    L.jaRespondida.forEach((ok,i)=>{ if(ok) L.q[i]=1; });
    L.ans=L.q.filter(Boolean).length; L.quiz=null;
    openDoors();
    // 4) o fio dourado volta a ser coletável para reiniciar a luta; cachorros vivos reaparecem nas patrulhas
    L.thread=0; S.fios[4]=0; L.done=0; L.fly=0; L.yarns=[]; L.atkCool=0; L.parts=[];
    L.dogs.forEach(d=>{ if(!d.dead) Object.assign(d,{x:d.a,hp:3,cool:0,d:1}); });
    // 5) volta ao estado de jogo da fase (o Boss é recriado por startBoss() ao pegar o fio)
    B=null; devClearInput(); L.t=0; S.prevM='play'; S.m='play';
    toast('O Cachorrão te derrotou! De volta ao início do Ártico. Pegue o fio e lute de novo!');
    say('Você caiu para o Cachorrão. De volta ao início do Ártico. As perguntas já respondidas continuam concluídas.');
}
function deathB(){ // jogador zerou os corações: AGORA volta ao início da fase do Ártico (v4.1); a luta recomeça ao pegar o fio de novo
    if(S.ph==5 && L){ reiniciarArticoAposMorteNoBoss(); return; }
    const p=B.p, b=B.b; addScore(-0.5); B.deaths++;
    Object.assign(p,{x:70,y:BA.GY-28,vx:0,vy:0,hp:3,inv:120,on:1}); B.yarns=[]; B.waves=[]; b.st='rest'; b.t=0; b.rest=80;
    btoast('O Cachorrão te derrubou! Levante-se e continue lutando!'); say('Você caiu, mas voltou à luta.');
}
// --- DANO NO CHEFE (v3.6): só novelo acertado causa dano (DMG_YARN) ---
function hitBoss(d){
    const b=B.b; if(b.st=='dead') return 0;
    const dmg=Math.min(d,b.hp);
    b.hp-=dmg; b.fl=16; b.inv=28; B.hits++; B.shake=Math.max(B.shake,10);
    B.pops.push({x:b.x,y:b.y-110,s:'-'+dmg,t:60,c:'#ff9ec7'}); beep(240,.15,'sawtooth'); vib(60); dust(b.x,b.y-50);
    if(b.hp<=0){ b.hp=0; winBoss(); }
    else if(!b.rage && b.hp<=b.max/2){ b.rage=1; B.shake=Math.max(B.shake,24); beep(100,.4,'sawtooth'); btoast('O Cachorrão está FURIOSO! Mais rápido e mais agressivo!'); say('O Cachorrão ficou furioso!'); } // fúria: dificuldade extra na 2ª metade da luta
    return dmg;
}
function winBoss(){ const b=B.b; B.ph='win'; B.ws=0; B.t=0; B.yarns=[]; B.waves=[]; b.st='dead'; b.fl=24; B.shake=40; addScore(30); beep(220,.6,'sawtooth'); say('O Cachorrão foi derrotado!'); }
function bossAI(){ // máquina de estados do chefe: walk -> tele (aviso) -> charge | slam -> rest (cansado)
    const b=B.b, p=B.p, px=p.x+13; b.t++;
    if(b.st=='walk'){
        const sp=b.rage?1.5:1.05; // fúria: anda mais rápido
        b.face=px<b.x?-1:1; b.x=clamp(b.x+b.face*sp,62,578); b.ph+=sp;
        if(b.t>b.wt){ b.st='tele'; b.t=0; b.next=(Math.abs(px-b.x)>200||Math.random()<.45)?'charge':'slam'; beep(120,.2,'sawtooth'); }
    } else if(b.st=='tele'){
        b.face=px<b.x?-1:1;
        if(b.t>=(b.rage?34:42)){ b.t=0; // fúria: aviso mais curto
            if(b.next=='charge'){ b.st='charge'; b.vx=b.face*(b.rage?6.6:5.6); }
            else { b.st='slam'; b.y=BA.GY; b.vy=0; b.vx=clamp((px-b.x)/34,-4.4,4.4); if(b.vx) b.face=b.vx<0?-1:1; beep(200,.2,'square'); } // ★ TRAVA DE SOLO: a pisada não tem mais pulo; o chefe desliza no chão (Y fixo em BA.GY)
        }
    } else if(b.st=='charge'){ // investida pelo chão: pule por cima ou fique numa plataforma
        b.x+=b.vx; b.ph+=Math.abs(b.vx); if(b.t%4==0) dust(b.x-b.face*50,b.y);
        if(b.x<62||b.x>578){ b.x=clamp(b.x,62,578); B.shake=16; beep(80,.3,'sawtooth'); dust(b.x,b.y); dust(b.x,b.y-30); b.st='rest'; b.t=0; b.rest=b.rage?STUN_CANTO_FURIA:STUN_CANTO; b.stun=1; btoast('Cachorrão TONTO no canto! Ataque com os novelos!'); } // ★ STUN EXPANDIDO: tonto no canto por STUN_CANTO ticks
    } else if(b.st=='slam'){ // ★ TRAVA DE SOLO (v3.7): deslize + pisada SEM sair do chão; cria duas ondas de choque rasteiras (pule por cima delas)
        b.y=BA.GY; b.vy=0; b.x=clamp(b.x+b.vx,62,578); b.ph+=Math.abs(b.vx);
        if(b.t>=34){ B.shake=20; beep(70,.35,'sawtooth'); dust(b.x-40,b.y); dust(b.x+40,b.y); B.waves.push({x:b.x-46,vx:b.rage?-4.2:-3.4},{x:b.x+46,vx:b.rage?4.2:3.4}); b.st='rest'; b.t=0; b.rest=b.rage?REST_PISADA_FURIA:REST_PISADA; b.stun=0; }
    } else if(b.st=='rest'){ if(b.t>b.rest){ b.st='walk'; b.t=0; b.stun=0; b.wt=(55+Math.floor(Math.random()*45))*(b.rage?.65:1); } }
}
function bossStep(){
    B.t++; const b=B.b, p=B.p;
    if(B.shake>0) B.shake--; if(B.tt>0) B.tt--;
    L.parts.forEach(q=>{ q.x+=q.vx; q.y+=q.vy; q.vy*=.96; q.l--; }); L.parts=L.parts.filter(q=>q.l>0);
    if(L.pop&&L.pop.t>0) L.pop.t--;
    B.pops.forEach(o=>o.t--); B.pops=B.pops.filter(o=>o.t>0);
    B.shown+=(b.hp-B.shown)*.07; if(Math.abs(B.shown-b.hp)<.05) B.shown=b.hp;
    if(b.fl>0) b.fl--; if(b.inv>0) b.inv--;
    if(B.ph!='enter'){ b.y=BA.GY; b.vy=0; } // ★ TRAVA DE SOLO (v3.7): fora da queda inicial, o Y do chefe fica RIGIDAMENTE em BA.GY em todos os quadros
    if(B.ph=='enter'){ // o chefe despenca do teto
        bPlayer(0); b.vy+=.8; b.y+=b.vy;
        if(b.y>=BA.GY){ b.y=BA.GY; b.vy=0; B.shake=28; beep(90,.4,'sawtooth'); dust(b.x-40,b.y); dust(b.x+40,b.y); B.ph='intro'; B.dt=0; B.di=0; b.st='idle'; say(BD_INTRO[0].t); }
    } else if(B.ph=='intro'){ B.dt++; bPlayer(0); }
    else if(B.ph=='fight'){
        bPlayer(1);
        if(B.atkCool>0) B.atkCool--;
        // ★ MUNIÇÃO: o novelo só sai com 1+ moeda-pata; dispararNovelo() instancia e subtrai exatamente 1 (trava em 0)
        if(Entrada.ataque()&&B.atkCool<=0){
            if(dispararNovelo(B.yarns,{x:p.x+13,y:p.y+12,vx:p.face*7,life:70})){ B.atkCool=30; somAtaque(); } // lança o novelo
            else { B.atkCool=25; beep(110,.12,'sawtooth'); btoast('Sem moedas-patas! Pegue as patas que caem na arena.'); }
        }
        // ★ MOEDAS NA ARENA: sem elas a luta travaria (precisa de ~40 acertos). Uma pata nova a cada ~2 s, no máximo 4 no chão.
        B.coinT=(B.coinT||0)-1; B.coins=B.coins||[];
        if(B.coinT<=0 && B.coins.length<4){ B.coinT=120; B.coins.push({x:40+Math.floor(Math.random()*(W-80)),y:BA.GY-14}); }
        B.coins=B.coins.filter(c=>{ if(Math.abs(p.x+13-c.x)<20 && Math.abs(p.y+14-c.y)<24){ ganharMunicao(1); beep(1100,.06); vib(30); return false; } return true; });
        bossAI();
        B.yarns.forEach(y=>{ y.x+=y.vx; y.life--;
            if(y.life>0&&b.inv<=0&&y.x>b.x-50&&y.x<b.x+50&&y.y>BA.GY-90&&y.y<BA.GY+6){ /* ★ hitbox do chefe ancorado no solo */ y.life=0; hitBoss(DMG_YARN); } }); // novelo acertou = DMG_YARN de dano
        B.yarns=B.yarns.filter(y=>y.life>0&&y.x>-10&&y.x<W+10);
        if(B.ph!='fight') return;
        const lutaAtual=B;
        for(const w of lutaAtual.waves){
            w.x+=w.vx;
            if(p.inv<=0&&ov(p,{x:w.x-12,y:BA.GY-22,w:24,h:22})) hurtB(w.vx>0?-1:1);
            if(B!==lutaAtual||S.m!=='boss') return; // perder a última vida encerra a arena neste mesmo passo
        }
        B.waves=B.waves.filter(w=>w.x>-30&&w.x<W+30);
        if((b.st=='walk'||b.st=='charge'||b.st=='slam')&&p.inv<=0&&ov(p,{x:b.x-44,y:BA.GY-84,w:88,h:84})) hurtB(p.x+13<b.x?-1:1); // contato = dano; ★ TRAVA DE SOLO: área de dano ancorada em BA.GY, só a silhueta visível do corpo
    } else if(B.ph=='win'){
        bPlayer(0);
        if(B.ws==0){ if(B.t%8==0) dust(b.x+(Math.random()-.5)*80,b.y-Math.random()*60); if(B.t>110){ B.ws=1; B.dl=BD_WIN; B.di=0; B.dt=0; say(BD_WIN[0].t); } }
        else if(B.ws==1) B.dt++;
        else if(B.ws==2){ b.face=1; b.x+=5.2; b.ph+=5.2; if(B.t%5==0) dust(b.x-50,b.y); if(b.x>820){ B.ws=3; B.t=0; } } // o chefe foge correndo (ciclo de corrida)
        else if(B.ws==3&&B.t>50){ B=null; startFinal(); }
    }
}
function radarBoss(){ // v3.6: radar sem perguntas
    sayF(`Radar. Chefe Cachorrão: vida ${B.b.hp} de ${B.b.max}. Suas vidas: ${B.p.hp}. Novelos acertados: ${B.hits} de ${Math.ceil(B.b.max/DMG_YARN)}. Pontos: ${fmtScore()}.`);
    btoast(`Radar · Cachorrão ${B.b.hp}/${B.b.max} · Vidas ${B.p.hp} · Novelos ${B.hits}/${Math.ceil(B.b.max/DMG_YARN)}`); beep(900,.08);
}

// --- desenho da arena ---
function drawArena(){
    const gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'#0f0820'); gr.addColorStop(1,'#2a1448'); g.fillStyle=gr; g.fillRect(-20,-20,W+40,H+40);
    const gl=g.createRadialGradient(W/2,120,10,W/2,120,260); gl.addColorStop(0,'rgba(168,90,248,.35)'); gl.addColorStop(1,'rgba(168,90,248,0)'); g.fillStyle=gl; g.fillRect(0,0,W,H);
    for(let i=0;i<6;i++){ const x=14+i*118; g.fillStyle='#3a3248'; g.fillRect(x,40,26,260); g.fillStyle='#4a4260'; g.fillRect(x+4,50,4,240); g.fillStyle='#6b5420'; g.fillRect(x-6,40,38,10); g.fillRect(x-6,290,38,10); }
    [1,4].forEach(i=>{ const x=14+i*118+13, fy=130, fk=Math.sin(FXFR()/5+i)*2; // tochas
        g.fillStyle='#6b5420'; g.fillRect(x-3,fy,6,14); g.fillStyle='#ff8a2b'; g.beginPath(); g.ellipse(x,fy-5,5,9+fk,0,0,7); g.fill(); g.fillStyle='#ffd36b'; g.beginPath(); g.ellipse(x,fy-3,2.5,5,0,0,7); g.fill();
        const ga=g.createRadialGradient(x,fy-5,2,x,fy-5,60); ga.addColorStop(0,'rgba(255,160,60,.25)'); ga.addColorStop(1,'rgba(255,160,60,0)'); g.fillStyle=ga; g.fillRect(x-60,fy-65,120,120); });
    g.fillStyle='#1b1626'; g.fillRect(-20,BA.GY,W+40,H-BA.GY+20); g.fillStyle='#6b5420'; g.fillRect(-20,BA.GY,W+40,3); g.fillStyle='#2b2238'; for(let x=0;x<W;x+=64) g.fillRect(x,BA.GY+3,2,H);
    BA.plats.forEach(([x,y,w])=>{ g.fillStyle='#4a4260'; g.fillRect(x,y,w,14); g.fillStyle='#8a74b0'; g.fillRect(x,y,w,4); g.fillStyle='#6b5420'; g.fillRect(x,y+14,w,2); });
    // o Fio Dourado paira no centro: é o que o Cachorrão quer
    const by=Math.sin(FXFR()/15)*4, gg=g.createRadialGradient(W/2,70+by,4,W/2,70+by,46); gg.addColorStop(0,'rgba(255,224,138,.5)'); gg.addColorStop(1,'rgba(255,224,138,0)'); g.fillStyle=gg; g.fillRect(W/2-50,20+by,100,100);
    drawFio(W/2,70+by,1.8);
}
function drawBossHUD(){
    const b=B.b, bw=360, bx=(W-bw)/2, by=28;
    faixaArcade(bx-5,by-22,bw+10,40,'#ff6f8f');
    faixaArcade(5,6,127,44);
    faixaArcade(W-131,6,126,44);
    tx('CACHORRÃO',bx,by-7,13,'#ff9ec7'); tx(`HP ${b.hp}/${b.max}`,bx+bw,by-7,13,'#fff','right');
    g.fillStyle='#3a0a1c'; g.fillRect(bx,by,bw,12);
    g.fillStyle='#ffb347'; g.fillRect(bx,by,bw*Math.max(0,B.shown)/b.max,12);   // barra "fantasma" (dano recente)
    g.fillStyle='#e0245e'; g.fillRect(bx,by,bw*b.hp/b.max,12);
    g.fillStyle='#0008'; for(let i=1;i<b.max/DMG_YARN;i++) g.fillRect(bx+bw*i*DMG_YARN/b.max-.5,by,1,12); // marca a cada novelo (DMG_YARN de vida)
    tx(`Novelos acertados ${B.hits}/${Math.ceil(b.max/DMG_YARN)}`+(b.rage?' · FÚRIA!':''),W/2,by+32,11,b.rage?'#ff9ec7':'#e8b8f8','center');
    tx('♥'.repeat(B.p.hp)+'♡'.repeat(3-B.p.hp),10,24,20,'#ff6fae');
    tx('Pontos: '+fmtScore(),W-10,24,16,'#e8b8f8','right');
    tx('Munição (patas): '+exibirMunicao(),12,43,S.big?9:11,(devMunicaoInfinita()||getMunicao()>0)?'#ffd36b':'#ff8fc0'); // v5.0: moedas-patas em estoque
    if(L.pop&&L.pop.t>0) tx(L.pop.s,W-10,44,15,L.pop.s[0]=='-'?'#ff8fc0':'#e0b0ff','right');
    if(B.tt>0){ g.fillStyle='#000b'; g.fillRect(W/2-290,H-40,580,28); tx(B.ts,W/2,H-21,13,'#fff','center'); }
}
function drawBDlg(){
    const s=B.dl[B.di], isB=s.w=='d';
    faixaArcade(20,H-98,600,84,isB?'#ff6f8f':ARCADE_UI.edge);
    voice(bdChars(),s.t.length,isB?.45:1); tx(isB?'Cachorrão':SKIN_NAME[S.catSkin],32,H-80,13,isB?'#ff9ec7':'#f0a8f0');
    wrap(s.t.slice(0,bdChars()),570,14).forEach((l,i)=>tx(l,32,H-58+i*(S.big?24:18),14));
    if(bdChars()>=s.t.length&&FXBLINK(60,40)) tx('× Avançar',580,H-24,11,'#fff','center');
}
function drawBossPause(){
    g.fillStyle='#0c051ce6'; g.fillRect(0,0,W,H);
    faixaArcade(142,30,356,256);
    tx('PAUSADO · Batalha Final',W/2,60,22,ARCADE_UI.light,'center');
    fioDecorativo(W/2,76,146);
    btn(W/2-150,100,300,34,'Retomar',()=>S.m='boss','#8a2be2','Retomar');
    btn(W/2-150,146,300,32,`Trocar Skin (${nomeSkinMaiusculo()})`,()=>{ const ul=SKINS.filter(isUnlocked); S.catSkin=ul[(ul.indexOf(S.catSkin)+1)%ul.length]; beep(700,.1); },null,'Trocar skin');
    btn(W/2-150,190,300,32,'Configurações / Acessibilidade',()=>{ S.prevM='bpause'; S.m='set'; },null,'Configurações');
    btn(W/2-150,234,300,32,'Sair para o Menu Principal',voltarMenuLimpo,'#3a2f4a','Sair'); // v3.5: reset limpo
}
function drawCatP(p,t,skin=S.catSkin){ // gato do jogador: parado (respiração), correndo (ciclo de quadros) ou pulando
    if(p.inv>0&&!S.calm&&t%8<4) return; if(S.calm&&p.inv>0) g.globalAlpha=.5; /* ACESSIBILIDADE: sem piscar, só translúcido */
    const pose=!p.on?'jump':p.ax?'run':'sit', f=pose=='run'?catRunFrame(p.ph):Math.floor(t/30)%2; // quadro do spritesheet pela distância andada
    const dx=Math.round(p.x+13-32), dy=Math.round(p.y+28-56);
    if(p.face<0){ g.save(); g.translate(dx+64,dy); g.scale(-1,1); spr(cat(skin,pose,f),0,0,64,64); g.restore(); } else spr(cat(skin,pose,f),dx,dy,64,64);
    g.globalAlpha=1;
}
function drawBoss(){
    const b=B.b, p=B.p;
    g.save(); if(B.shake>0&&!S.calm) g.translate((Math.random()-.5)*B.shake*.6,(Math.random()-.5)*B.shake*.6);
    drawArena();
    if(b.st=='tele'&&b.next=='charge'){ const x0=b.face>0?b.x:0, x1=b.face>0?W:b.x; g.fillStyle=`rgba(255,40,80,${.12+(S.calm?.03:.1*Math.sin(B.t/3))})`; g.fillRect(x0,BA.GY-84,x1-x0,84); } // faixa da investida
    B.waves.forEach(w=>{ g.fillStyle='rgba(255,90,140,.85)'; g.beginPath(); g.moveTo(w.x-14,BA.GY); g.lineTo(w.x,BA.GY-22); g.lineTo(w.x+14,BA.GY); g.fill(); g.fillStyle='#fff'; g.fillRect(w.x-2,BA.GY-14,4,8); });
    drawBossSpr(b);
    if(b.st=='tele') tx('!',b.x,b.y-132,30,'#ff3355','center');
    if(b.st=='rest'&&B.ph=='fight'){ // ★ STUN: estrelinhas girando sobre a cabeça enquanto o chefe está tonto no canto; 'z z' no descanso comum
        if(b.stun){ for(let k=0;k<3;k++){ const a=FXFR()/9+k*2.09; tx('★',b.x+Math.cos(a)*34,b.y-142+Math.sin(a)*8,14,'#ffd36b','center'); } }
        else tx('z z',b.x,b.y-132,14,'#cfe3ff','center');
    }
    drawCatP(p,B.t);
    (B.coins||[]).forEach((c,i)=>{ const bb=S.calm?0:Math.sin(B.t/12+i)*3; g.fillStyle='#ffd36b'; g.fillRect(c.x-6,c.y-6+bb,12,12); g.fillStyle='#b8860b'; g.fillRect(c.x-2,c.y-2+bb,4,4); }); // moedas-patas caídas na arena
    B.yarns.forEach(y=>{ g.fillStyle='#ffe08a'; g.beginPath(); g.arc(y.x,y.y,5,0,7); g.fill(); g.fillStyle='#ffc83d'; g.beginPath(); g.arc(y.x-1,y.y-1,2,0,7); g.fill(); });
    L.parts.forEach(q=>{ g.globalAlpha=q.l/q.m; g.fillStyle='#eadfc4'; const s=2+Math.floor((1-q.l/q.m)*5); g.fillRect(Math.round(q.x),Math.round(q.y)-s,s,s); }); g.globalAlpha=1;
    B.pops.forEach(o=>{ g.globalAlpha=Math.min(1,o.t/20); tx(o.s,o.x,o.y-(60-o.t)*.6,o.s[0]=='R'?15:22,o.c,'center'); }); g.globalAlpha=1;
    g.restore();
    if(B.ph!='enter') drawBossHUD();
    if(B.ph=='enter'&&B.t>20) tx('BATALHA FINAL!',W/2,H/2-20,30+Math.round(Math.sin(FXFR()/5)*2),'#ff6f8f','center');
    if(B.ph=='intro'||(B.ph=='win'&&B.ws==1)) drawBDlg();
    if(S.m=='bpause') drawBossPause();
    if(B.t<30&&B.ph=='enter'){ g.fillStyle=`rgba(0,0,0,${1-B.t/30})`; g.fillRect(0,0,W,H); }
    if(B.ph=='win'&&B.ws==3){ g.fillStyle=`rgba(0,0,0,${Math.min(1,B.t/50)})`; g.fillRect(0,0,W,H); }
}
```

### `js/game.js`

```javascript
/* Is Fives Cats — js/game.js
 * Núcleo do jogo: controle de fases (setPh/initLevel), spawn dinâmico das caixas de pergunta, física e colisões AABB (upd),
 * respawn, cenários/desenho das fases e reset limpo de partida.
 * Carregado POR ÚLTIMO: ao final inicia o jogo.
 */

// Transição padronizada de avião (pouso no início de TODAS as fases): mesma trajetória, sombra e título
function arrive(t,title){ const e=Math.min(1,t), x=-90+e*560, y=Math.min(80+e*286,282);
    g.fillStyle='rgba(0,0,0,.22)'; g.fillRect(x-20,322,100,4); drawPlane(x+30,y+18); tx(title, W/2,50, 22, '#fff', 'center'); }

// ★ CORREÇÃO DA TRANSIÇÃO PARA O ÁRTICO (v5.0): a fase anterior é descartada ANTES de montar a nova (inimigos, novelos, partículas, boss e
// caches de sprites dos cães de outras fases), o que libera memória em aparelhos fracos. Antes, uma exceção em setPh/initLevel ficava
// repetindo a cada quadro (a tela escurecia pelo fade da cutscene e o jogo parecia travado, sem erro visível).
function limparFaseAnterior(novaFase){
    try{
        if(L){ L.dogs=[]; L.yarns=[]; L.parts=[]; L.quiz=null; L.pop=null; }
        B=null; TU=null;                                        // chefe/tutorial de partidas anteriores
        for(const k of Object.keys(cache)){ if(/^d[1-5]\d{2,3}$/.test(k) && k[1]!=String(novaFase)) delete cache[k]; } // sprites de cães de OUTRAS fases
    }catch(e){ console.warn('limparFaseAnterior:',e); }
}
let entradaTent=0;                                              // tentativas de entrada na fase (anti-loop infinito)
function entrarFaseSegura(n){
    n=Math.min(5,Math.max(1,Math.floor(Number(n))||1));         // índice da fase sempre dentro de 1..5 (sem out of bounds)
    try{
        limparFaseAnterior(n);
        setPh(n); initLevel();
        entradaTent=0; S.prevM='play'; S.m='play';
    }catch(e){
        console.error('Falha ao carregar a fase '+n+' (tentativa '+(entradaTent+1)+'):',e);
        if(++entradaTent<2){ try{ for(const k of Object.keys(cache)) delete cache[k]; }catch(_){} return; } // 1 nova tentativa no próximo quadro, com os caches limpos
        entradaTent=0; try{ voltarMenuLimpo(); }catch(_){ S.m='title'; } // saída segura: volta ao menu em vez de ficar preso na tela escura
    }
}
function setPh(n){
    n=Math.min(5,Math.max(1,Math.floor(Number(n))||1)); // v5.0: trava o índice da fase
    S.ph = n;
    if(n==5) ({Q,CN,plats,ST,DG,WW,WH,GY,TH,PL,CK,LK,PS,AK,DR,NP=[]} = P5); // Fase 5 Ártico
    else if(n==4) ({Q,CN,plats,ST,DG,WW,WH,GY,TH,PL,CK,LK,PS,AK,DR,NP=[]} = P4); // Fase Japão
    else if(n==3) ({Q,CN,plats,ST,DG,WW,WH,GY,TH,PL,CK,LK,PS,AK,DR,NP=[]} = P3);
    else if(n==2) ({Q,CN,plats,ST,DG,WW,WH,GY,TH,PL,CK,LK,PS,AK,DR,NP=[]} = P2);
    else ({Q,CN,plats,ST,DG,WW,WH,GY,TH,PL,CK,LK,PS,AK,DR,NP=[]} = P1);

    const atkBtn = document.getElementById('atk-btn');
    // v3.5 · UI LIMPA: não existe mais o texto fixo de teclas no rodapé; só o botão ATACAR (toque) continua alternando por fase
    if(atkBtn) atkBtn.style.display = (n >= 2) ? 'block' : 'none';
}

// ===== v4.1 · REMOÇÃO DO SISTEMA DE CRÉDITOS: insertCoin(), goLock(), tela de bloqueio e Attract Mode foram eliminados =====
// ===== Reinício isolado da partida =====
// Reinício da partida: zera APENAS o estado da partida. Persistem: RANK (ranking), skins (unlocked*, catSkin) e configurações
function resetMatch(){ S.sc2=0; S.ammo=0; S.fios=[0,0,0,0,0]; S.unlockedPh=1; S.ph=1; cur=null; nm=[0,0,0]; nmI=0; fin={t:0,i:0,ph:'dlg'}; }

// =====================================================================================================
// ===== v3.5 · STATE MANAGEMENT: RESET LIMPO SEM REFRESH (sem location.reload) =====
// Chamado no FIM DA PARTIDA (tela final: "Jogar novamente", "Menu principal", "Continuar"), ao SAIR para o menu no meio da partida
// e ao INICIAR uma nova partida. Zera: inventário de skins (fica só a padrão), pontos, fios, fase, vida/posição (L e B são descartados
// e recriados por initLevel/startBoss), cutscenes, tutorial e entradas. PERSISTEM: ranking Top 10 (localStorage intocado), configurações e Banco de Perguntas.
let FADE=0; // fade-in em canvas (quadros restantes) para a transição ser fluida, sem recarregar a página
const nomeSkinMaiusculo=()=>(SKIN_NAME[S.catSkin]||S.catSkin).toUpperCase(); // v3.5 · MENU DE PAUSA: "SÍRIA" (antes saía "BRANCO")
function resetJogoLimpo(){
    qbNovaPartida();
    resetMatch();                                              // pontos, fios, fase 1, cursor do ranking, estado da cutscene final
    S.unlockedWhite=0; S.unlockedLuke=0; S.unlockedPoseidon=0; // inventário de skins: some tudo...
    S.catSkin='banguela';                                      // ...e só a skin padrão permanece
    S.sc2=0; S.ammo=0; S.fios=[0,0,0,0,0]; S.unlockedPh=1; S.ph=1; S.prevM=null; // v5.0: a munição também zera no reset limpo
    L=null; B=null; TU=null;                                   // vida e posições: o nível/arena são recriados do zero (initLevel/startBoss)
    cut={i:0,t:0}; bt=0; vc=0; cur=null;
    devClearInput(); try{ speechSynthesis.cancel(); }catch(e){}
    setPh(1);                                                  // volta os dados da Fase 1 (e esconde o botão ATACAR)
    FADE=40;                                                   // transição suave via Canvas
}
function voltarMenuLimpo(){ resetJogoLimpo(); S.m='title'; }  // sair para o menu = partida encerrada


function startGame() {
    if(!navigator.userActivation||navigator.userActivation.isActive) fsAutoTentar(); // v4.7: no pointerdown de TOQUE ainda não há ativação; quem tenta é o pointerup/touchend (ouvinte em ui.js)
    // ★ v4.8 · TELA CHEIA AUTOMÁTICA ACOPLADA AO CLIQUE/TECLA DE INÍCIO (Jogar / Enter): a chamada acima entra em Fullscreen sem pedir confirmação
    // ★ FULLSCREEN AUTOMÁTICO: ao iniciar a partida (gesto do jogador) tenta entrar em tela cheia, se ainda não entrou
    // ★ v4.1 · CRÉDITOS REMOVIDOS: a partida inicia direto (sem checar nem consumir crédito)
    // v3.5 · STATE MANAGEMENT: cada partida nova começa do zero (skins, vida, posições) sem recarregar a página; no Modo DEV a skin escolhida é mantida
    const skinDev=S.catSkin; resetJogoLimpo(); if(devAuth && CATIMG[skinDev] && skinDev!='sabio') S.catSkin=skinDev;
    setPh(1);
    S.m = 'cut';
    cut = {i: 0, t: 0};
}


// =====================================================================================================
// ===== v4.0 · SPAWN DINÂMICO DAS CAIXAS DE PERGUNTAS (Level Design procedural) =====
// O nº de caixas NÃO é mais fixo: a cada início de fase o jogo lê o array de perguntas ATIVAS (Q, já filtrado pela dificuldade
// escolhida no Menu e sincronizado com o Banco de Perguntas/CRUD) e instancia UMA caixa numerada por pergunta.
//   - Banco com 5 perguntas -> 5 caixas. Adicionou uma -> 6 caixas na próxima jogada. Removeu uma -> a caixa some.
//   - Fases 1-4: as caixas são distribuídas por igual ao longo do percurso, sobre o topo das plataformas, evitando bandeiras,
//     NPCs, fio dourado, avião, patrulhas de cachorros e moedas (se faltar espaço, relaxa moedas e depois patrulhas).
//   - Fase 5 (Ártico): as caixas ficam em pares no chão da caverna, com uma porta secreta a cada 2 perguntas; a caverna, o
//     templo, o Anakim e o fio dourado se deslocam conforme o nº de perguntas (14 perguntas = layout original).
// =====================================================================================================
const Q_ESPACO=60;     // distância mínima entre caixas (o gatilho de cada caixa tem raio de 30 px)
const Q_X_MIN=150;     // zona segura do início da fase (o gato nasce em x=60)
const Q5_MAX=30;       // máx. de caixas na Fase 5 (15 portas) para a fase não ficar longa demais
let TEMPLO_X=3800;     // x do início do Templo Sagrado (Fase 5); muda com o nº de perguntas

function qConflito(P,sx,sy,nivel){ // nivel 0: evita tudo | 1: ignora moedas | 2: ignora moedas e patrulhas
    const hit=(b,m)=>ov({x:sx-12-m,y:sy-30-m,w:24+2*m,h:30+2*m},b);   // caixa da pergunta + folga
    if((P.CK||[]).some(c=>hit({x:c[0],y:c[1]-44,w:21,h:44},16))) return true;
    if((P.NP||[]).some(c=>hit({x:c[3]-32,y:c[4]-56,w:64,h:64},16))) return true;
    if(P.AK && hit({x:P.AK[0]-32,y:P.AK[1]-56,w:64,h:64},16)) return true;
    if(P.TH && hit({x:P.TH[0]-24,y:P.TH[1]-30,w:48,h:60},16)) return true;
    if(P.PL && hit({x:P.PL[0]-70,y:P.PL[1]-100,w:140,h:130},8)) return true;
    if(nivel<2 && (P.DG||[]).some(d=>hit({x:d[0],y:d[2]-DH,w:d[1]-d[0],h:DH},16))) return true;
    if(nivel<1 && (P.CN||[]).some(c=>hit({x:c[0]-6,y:c[1]-6,w:12,h:12},4))) return true;
    return false;
}
function qCandidatos(P,nivel){ // posições possíveis sobre o topo das plataformas, na ordem do percurso (esquerda -> direita, baixo -> cima)
    const c=[];
    P.plats.forEach(([px,py,pw],pi)=>{
        // ★ v4.1 · REPOSICIONAMENTO DAS PERGUNTAS EM PORTUGAL (Lisboa): o chão inferior (plataforma 0, y=720) gerava dezenas de slots e
        // 2 perguntas "caíam" no chão. Agora, na Fase 3, o chão é ignorado: X e Y de TODAS as caixas vêm apenas das plataformas de parkour.
        if(P===P3 && pi===0) return;
        const k=Math.floor((pw-60)/Q_ESPACO)+1; if(k<1) return;
        const x0=px+(pw-(k-1)*Q_ESPACO)/2;                         // slots centralizados na plataforma
        for(let i=0;i<k;i++){ const sx=Math.round(x0+i*Q_ESPACO); if(sx>=Q_X_MIN && !qConflito(P,sx,py,nivel)) c.push([sx,py]); }
    });
    return c.sort((a,b)=>(a[0]+(P.GY-a[1]))-(b[0]+(P.GY-b[1])));
}
function qPosicoes(P,n){ // devolve n posições [x,y] espaçadas por igual ao longo do percurso (calcularEspacamento)
    let c=[];
    for(let nivel=0;nivel<=2;nivel++){ c=qCandidatos(P,nivel); if(c.length>=n) break; }
    const m=c.length; if(n>=m) return c;
    return Array.from({length:n},(_,i)=>c[Math.floor((i+.5)*m/n)]);
}
function qCapFase(ph){ // máximo de caixas que a fase comporta
    if(ph==5) return Q5_MAX;
    return qCandidatos([P1,P2,P3,P4][ph-1],2).length;
}
function montaFaseDinamica(n){ // chamado por initLevel(), depois de qbApplyPhase(): instancia as caixas a partir do array Q
    const P=[P1,P2,P3,P4,P5][n-1];
    if(n<5){ ST=qPosicoes(P,Q.length); if(ST.length<Q.length) Q.splice(ST.length); return; }
    // Fase 5: pares de caixas no chão da caverna, porta a cada 2 perguntas
    const N=Q.length, pares=Math.ceil(N/2), ref=1900+300*(pares-1);
    ST=Q.map((_,i)=>[1700+300*Math.floor(i/2)+(i%2)*90, GY]);
    DR=Array.from({length:Math.floor(N/2)},(_,k)=>1900+300*k);
    TH=[ref+440,P.TH[1]]; AK=[ref+560,P.AK[1]]; WW=ref+700; TEMPLO_X=TH[0]-340;
    plats=P.plats.map((p,i)=>i==0?[p[0],p[1],WW]:p);                // chão acompanha o novo comprimento
    CK=P.CK.filter(c=>c[0]<TEMPLO_X-100);                            // checkpoints que ficariam fora da fase saem
    CN=P.CN.filter(c=>c[0]<TH[0]-60);
}
// =====================================================================================================

function initLevel(usarHistorico=true){
    // v3.3 · LOCALSTORAGE: lê o Banco de Perguntas compartilhado a cada início de fase.
    // Q1..Q5 são atualizados no lugar; as posições (ST) e as portas do Ártico (DR) são recalculadas a partir da fase para casar com o nº de perguntas.
    S.ph=Math.min(5,Math.max(1,Math.floor(Number(S.ph))||1)); entradaTent=entradaTent|0;
    if(!Array.isArray(Q)) Q=[];
    if(!Q.length){ const bk=QB_BANKS[S.ph-1]; if(bk) Q.splice(0,0,...QB_DEFAULT[bk.k].map(clonaQ)); } // v5.0: nunca entra numa fase sem perguntas
    qbApplyPhase(S.ph,usarHistorico); montaFaseDinamica(S.ph); // v4.0: perguntas filtradas pela dificuldade -> caixas geradas na fase (SPAWN DINÂMICO)
    CK=Array.isArray(CK)?CK:[]; CN=Array.isArray(CN)?CN:[]; NP=Array.isArray(NP)?NP:[]; DG=Array.isArray(DG)?DG:[]; DR=Array.isArray(DR)?DR:[]; ST=Array.isArray(ST)?ST:[]; // v5.0: cenário do Ártico nunca fica indefinido
    L = {
        p: {x:60, y:GY-28, vx:0, vy:0, w:26, h:28, face:1, on:1, hp:3, inv:0, ax:0, ph:0, lf:0},
        dogs: DG.map(mkDog),
        yarns: [], atkCool: 0, ammoBase: getMunicao(),
        q: Q.map(_=>0), log: Q.map(_=>0), cg: [], coins: 0, ans: 0, thread: 0, parts: [],
        cam: {x:0, y:clamp(GY-216,0,WH-H)},
        quiz: null, ck: null, cka: [], ckI: -1, npm: [], base: S.sc2, pop: null, dopen: [], done: 0, t: 0, ts: '', tt: 0, unlockedWhiteAlert: 0
    };
    const msg = S.ph==1 ? 'Suba até o Cristo Redentor.' : (S.ph==2 ? 'Suba os andares da Pirâmide!' : (S.ph==3 ? 'Explore Lisboa e descubra a rota do Brasil!' : (S.ph==4 ? 'Suba o Monte Fuji resolvendo matemática!' : 'Entre na caverna secreta e abra as portas com o quiz!')));
    toast(msg); say(msg);
}

function toast(s){ L.ts=s; L.tt=170; }

// ===== v4.0 · auto-verificação do SPAWN DINÂMICO: informa no console a capacidade de caixas de cada fase =====
function checkLevelOverlaps(){
    [[1,P1],[2,P2],[3,P3],[4,P4]].forEach(([n,P])=>console.info('Fase '+n+': '+qCandidatos(P,0).length+' posições livres de conflito · máximo '+qCapFase(n)+' caixas.'));
}

function dust(x,y){ for(let i=0;i<(S.calm?0:8);i++) L.parts.push({x:x+(Math.random()-.5)*14, y, vx:(i%2?1:-1)*(.4+Math.random()*1.4), vy:-Math.random()*.9, l:26, m:26}); }

function respawn(){
    addScore(-0.5); // morte do jogador: -0,5 ponto
    const p=L.p; p.x=L.ck?L.ck[0]-13:60; p.y=L.ck?L.ck[1]-28:GY-28; p.vy=0; // Respawn no último checkpoint
    p.hp=3; p.inv=60;
    // Prevenção de respawn no nível atual: apenas recria cachorros que ainda não estão mortos
    L.dogs.forEach((d,i)=>{ if(!d.dead) Object.assign(d,{x:d.a, hp:3, cool:0, d:1}) }); 
    toast('Voltou ao checkpoint!'); say(L.ck?'Voltou ao checkpoint.':'Voltou ao início da fase.');
}

function hurt(){
    if(devImortalAtivo()) return;
    const p=L.p; p.hp--; p.inv=90; p.vy=-6; p.x=clamp(p.x-p.face*26,0,WW-p.w);
    beep(150,.2,'sawtooth'); vib(100);
    if(p.hp<=0) respawn();
}

function openQ(i){
    L.quiz={i, w:{}, ok:0}; const q=Q[i];
    KN.on=true; KN.key=''; // Mostra a opção A assim que a pergunta abrir; o joystick já muda a seleção.
    say(`Pergunta ${i+1}. ${q.s}. ${q.q}. Opções: ${q.o.join(', ou, ')}`);
}

function pick(o){
    const z=L.quiz; if(!z||z.ok||z.w[o]) return;
    if(o==Q[z.i].a){
        z.ok=1; addScore(Object.keys(z.w).length?5:10); beep(700,.15); vib(60); /* +10 de primeira, +5 após erro */ say('Correto! '+Q[z.i].e);
    }else{
        z.w[o]=1; beep(180,.2,'sawtooth'); vib([80,40,80]); say('Incorreto. Tente de novo.');
    }
}
function closeQ(){
    const z=L.quiz; L.q[z.i]=1; L.log[z.i]=Object.keys(z.w).length; L.ans++; L.quiz=null;
    if(L.ans<Q.length) {
        toast(`Resposta registrada! Faltam ${Q.length-L.ans}.`);
        say(`Resposta registrada! Faltam ${Q.length-L.ans} perguntas.`);
    }
    else {
        L.perfect = 1; // Ajuste do fio dourado: liberado ao concluir as perguntas (sem exigir 100%)
        toast('Perguntas concluídas! O Fio Dourado foi liberado!'); say('Perguntas concluídas! O fio dourado foi liberado!');
        if(S.ph >= S.unlockedPh) S.unlockedPh = Math.min(5, S.ph + 1);
    }
    if(S.ph==5) openDoors(); // Fase 5: portas abrem ao acertar as perguntas
}

function openDoors(){ DR.forEach((dx,k)=>{ if(!L.dopen[k] && L.q[2*k] && L.q[2*k+1]){ L.dopen[k]=1; toast('Uma porta secreta se abriu!'); beep(520,.3,'triangle'); } }); }

function upd(){
    L.t++; const p=L.p; if(L.quiz||L.done) return;
    
    const ax = Entrada.horizontal();
    p.ax=ax; p.vx=ax*FISICA_JOGADOR.passo; if(ax) p.face=ax;
    if(ax && p.on){ p.ph+=3; const fi=Math.floor(p.ph/8)%RUN_N; if(fi!==p.lf && fi%4==0) dust(p.x+13-ax*8, p.y+28); p.lf=fi; } // distância percorrida troca o quadro da corrida; poeira a cada passada
    if(Entrada.pulo() && p.on){
        p.vy=-FISICA_JOGADOR.salto; p.on=0; dust(p.x+13, p.y+28); somPulo();
    }
    
    if(S.ph >= 2){
        if(L.atkCool > 0) L.atkCool--;
        if(Entrada.ataque() && L.atkCool <= 0){
            // ★ MUNIÇÃO: só ataca com 1+ moeda-pata; dispararNovelo() instancia o novelo e subtrai exatamente 1 (trava em 0)
            if(dispararNovelo(L.yarns, {x: p.x+13, y: p.y+10, vx: p.face*6, life: 60})){
                L.atkCool = 35;
                somAtaque();
            } else {
                L.atkCool = 25; beep(110,.12,'sawtooth'); // som de falha: sem munição, nada é gasto
                toast('Sem moedas-patas! Colete patas para atacar.');
            }
        }
    }

    p.vy = Math.min(p.vy+FISICA_JOGADOR.gravidade, FISICA_JOGADOR.quedaMaxima); const caindo = p.vy>0; /* guarda se o gato estava caindo ANTES do chão zerar vy */ p.x = clamp(p.x+p.vx, 0, WW-p.w);
    if(S.ph==5) DR.forEach((dx,k)=>{ if(!L.dopen[k] && p.x+p.w>dx && p.x<dx+14) p.x = p.vx>0 ? dx-p.w : dx+14; }); // Fase 5: portas fechadas bloqueiam
    const pb = p.y+p.h; p.y += p.vy; let land = 0;
    
    for(const [x,y,w] of plats){
        if(p.x+p.w>x && p.x<x+w && p.vy>=0 && pb<=y+1 && p.y+p.h>=y){
            p.y = y-p.h; p.vy = 0; land = 1;
        }
    }
    if(land){ if(!p.on) dust(p.x+13, p.y+28); p.on=1; } else p.on=0;
    if(p.inv>0) p.inv--;
    if(p.y>WH+80){
        if(devImortalAtivo()){
            // Volta ao mesmo checkpoint sem descontar pontos ou recriar inimigos.
            Object.assign(p,{x:L.ck?L.ck[0]-13:60,y:L.ck?L.ck[1]-28:GY-28,vx:0,vy:0,on:1,inv:60});
            toast('Imortalidade · voltou ao checkpoint!');
            return;
        }
        respawn();
    }

    CN.forEach((c,i)=>{
        if(!L.cg[i] && Math.abs(p.x+13-c[0])<18 && Math.abs(p.y+14-c[1])<22){
            L.cg[i]=1; L.coins++; ganharMunicao(1); /* v5.0: cada moeda-pata coletada = +1 de munição */ addScore(0.5); /* +0,5 por moeda de pata */ beep(1100,.06); vib(30);
        }
    });

    for(const d of L.dogs){
        if(d.dead) continue;
        // ★ v4.6 · GATILHO DO LATIDO NO LOOP DO INIMIGO: late sempre que o gato entrar no raio (180 px, mesmo nível) ou o cão estiver em investida, com COOLDOWN (d.bk, 110 quadros ≈ 1,8 s)
        // em vez da flag permanente latidoTocado (que só deixava latir uma vez). Latidos não se sobrepõem e voltam a tocar a cada novo ataque/aproximação.

        const dcx=d.x+DW/2, pcx=p.x+13, perto=Math.abs(dcx-pcx)<150 && Math.abs(d.gy-(p.y+p.h))<70, raioLatido=Math.abs(dcx-pcx)<180 && Math.abs(d.gy-(p.y+p.h))<90;
        if(d.bk>0) d.bk--; if(d.lt>0) d.lt--;
        d.atk = (perto && pcx>d.a+10 && pcx<d.b-10) ? 1 : 0;
        if(d.atk && Math.abs(pcx-dcx)>10) d.d=pcx>dcx?1:-1; /* zona morta de 10 px: não vira de lado a cada quadro quando o gato passa por cima */
        if((d.atk||raioLatido) && !(d.bk>0)){ tocarSFXLatido(); d.bk=110; d.lt=40; } /* ← chamada do gatilho: late de novo quando o cooldown zera */

        const sp=d.atk?1.1:.8; // velocidade da investida (leve aumento); a animação das pernas acompanha (d.ph)
        d.y=d.gy-DH; d.x += d.d*sp; d.ph=(d.ph||0)+sp; d.af=(d.af||0)+sp/(d.atk?CARAM_PASSO_ATK:CARAM_PASSO); /* ★ v4.4: acumulador contínuo de quadros do Caramelo (não dá salto ao entrar/sair da investida) */ /* cachorro: anda => pernas animadas */ /* trava no chão: sem flutuar */ if(d.x<d.a){d.x=d.a; d.d=1;} if(d.x+DW>d.b){d.x=d.b-DW; d.d=-1;}
        if(d.cool>0) d.cool--;
        if(ov(p, {x:d.x, y:d.y, w:DW, h:DH})){
            const fundo = p.y+p.h-d.y; // profundidade vertical: quanto os pés do gato já entraram no cão
            if(caindo && (pb<=d.y+4 || fundo<=DH*.6)){ // colisão de topo: base do gato cruzou o topo do cão enquanto caía
                if(d.cool<=0){
                    d.hp--; d.cool=24; beep(300,.1);
                    if(d.hp<=0){ d.dead=1; addScore(1); dust(d.x+DW/2, d.y+DH); } // +1 inimigo
                }
                p.y=d.y-p.h; // reposiciona o gato sobre o cão: sai da sobreposição e não toma dano no quadro seguinte
                p.vy=-8.5; p.on=0;
            } else if(p.inv<=0){ if(!(d.bk>0)){ tocarSFXLatido(); d.bk=110; d.lt=40; } /* latido também na mordida (mesmo cooldown) */ hurt(); } // colisão lateral (ou por baixo): único caso com dano
        }
    }

    if(S.ph >= 2){
        L.yarns.forEach(y => {
            y.x += y.vx; y.life--;
            L.dogs.forEach(d => {
                if(!d.dead && y.life > 0 && Math.abs(y.x - (d.x+DW/2)) < 28 && Math.abs(y.y - (d.y+DH/2)) < 22) {
                    d.hp -= 2;
                    y.life = 0; beep(300, 0.1); dust(d.x+DW/2, d.y+DH/2);
                    if(d.hp <= 0){ d.dead = 1; addScore(1); } // +1 inimigo
                }
            });
        });
        L.yarns = L.yarns.filter(y => y.life > 0);
    }

    ST.forEach(([sx,sy],i)=>{
        if(!L.quiz && !L.q[i] && Math.abs(p.x+13-sx)<30 && Math.abs(p.y+28-sy)<16) openQ(i); // v4.0: só uma pergunta abre por vez
    });

    const cx=p.x+13, cy=p.y+14;
    // Checkpoint extra: ativa ao passar pela bandeira
    CK.forEach((c,i)=>{ if(i>L.ckI && Math.abs(cx-c[0])<30 && Math.abs(cy-(c[1]-14))<60){ L.ckI=i; L.cka[i]=1; L.ck=[c[0],c[1]]; beep(660,.15); toast('Checkpoint '+(i+1)+'/'+CK.length+' ativado!'); say('Checkpoint ativado.'); } }); // vários checkpoints
    // NPCs (Síria, Poseidon, Luke): a skin é desbloqueada ao passar perto
    NP.forEach(([n,nm2,key,x,y],i)=>{ if(!L.npm[i] && Math.abs(cx-x)<70 && Math.abs(cy-(y-14))<70){
        L.npm[i]=1; const novo=!S[key]; S[key]=1; meow(1.25,.6,.12); beep(1200,.25);
        toast(novo?`${nm2}: Miau! Skin ${nm2} desbloqueada no menu!`:`${nm2}: Miau!`); say(novo?`Você encontrou ${nm2}! Nova aparência liberada no menu.`:`${nm2} diz miau.`); } });

    if(!L.thread && Math.abs(cx-TH[0])<26 && Math.abs(cy-TH[1])<44){
        if(L.perfect){ L.thread=1; S.fios[S.ph-1]=1; beep(880,.3); toast('Pegou o Fio Dourado! Vá para o portal.'); if(S.ph==5) startBoss(); }  // Último fio: inicia a luta final contra o Cachorrão (depois dela vem a cutscene final) // Fio dourado da fase
        else if(L.tt<30) toast(L.ans>=Q.length ? 'Sem fio dourado: houve erros nas perguntas.' : `Responda as ${Q.length} perguntas primeiro (${L.ans}/${Q.length}).`);
    }
    if(Math.abs(cx-PL[0])<40 && Math.abs(cy-PL[1])<40){
        if(L.thread || (L.ans>=Q.length && !L.perfect)){ L.done=1; addScore(20); beep(990,.4); } // +20 fase concluída
        else if(L.tt<30) toast(L.ans>=Q.length ? 'Pegue o Fio Dourado primeiro!' : 'Responda todas as perguntas primeiro!');
    }

    L.parts.forEach(q=>{q.x+=q.vx; q.y+=q.vy; q.vy*=.96; q.l--;});
    L.parts = L.parts.filter(q=>q.l>0);

    L.cam.x += (clamp(cx-W/2, 0, WW-W) - L.cam.x) * .12;
    L.cam.y += (clamp(p.y-H*.6, 0, WH-H) - L.cam.y) * .12;
    if(L.tt>0) L.tt--;
}

function bg3(cam){
    const cx=cam.x, dy=(440-cam.y)*.1, B=H-72+dy;
    const gr=g.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#69b0ea'); gr.addColorStop(.7,'#cfe6f7'); gr.addColorStop(1,'#f6e9d0');
    g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle='#fff6c8'; g.beginPath(); g.arc(80,60,24,0,7); g.fill();
    let o=-cx*.04;
    g.fillStyle='#4f93c9'; g.fillRect(0,B-92,W,40);
    g.fillStyle='#c0392b'; [o+430,o+560].forEach(x=>g.fillRect(x,B-190,5,100));
    g.strokeStyle='#c0392b'; g.lineWidth=2; g.beginPath(); g.moveTo(o+380,B-100);
    g.quadraticCurveTo(o+432,B-190,o+492,B-130); g.quadraticCurveTo(o+562,B-190,o+620,B-100); g.stroke(); g.lineWidth=1;
    g.fillStyle='#8a9aa8'; g.fillRect(o+380,B-100,240,4);
    o=-cx*.1;
    for(let i=0;i<30;i++){
        const x=o+i*34, h=34+(i*37)%30, y=B-20-h;
        g.fillStyle=['#f3e6c8','#ecd2a8','#f2dcd3','#d3e2ea'][i%4]; g.fillRect(x,y,32,h+30);
        g.fillStyle='#c8553d'; g.beginPath(); g.moveTo(x-2,y); g.lineTo(x+16,y-10); g.lineTo(x+34,y); g.fill();
        g.fillStyle='#7a8a99'; g.fillRect(x+7,y+9,5,7); g.fillRect(x+19,y+9,5,7);
    }
    g.fillStyle='#f4f1ea'; g.fillRect(o+290,B-110,50,92); g.beginPath(); g.arc(o+315,B-110,22,Math.PI,0); g.fill(); g.fillRect(o+313,B-146,4,10);
    o=-cx*.2; const u=o+500;
    g.fillStyle='#ece3cd'; g.fillRect(u-340,B-70,680,70);
    g.fillStyle='#6b7c8c';
    for(let x=u-330;x<u+330;x+=26){ if(Math.abs(x-u)<120) continue; g.fillRect(x,B-58,10,16); g.fillRect(x,B-30,10,14); }
    g.fillStyle='#d5c9aa'; g.fillRect(u-340,B-74,680,5);
    g.fillStyle='#f7f0df'; g.fillRect(u-110,B-124,220,124);
    g.fillStyle='#cbbd9a'; g.fillRect(u-116,B-132,232,10);
    g.fillStyle='#463f4e'; g.fillRect(u-96,B-112,192,112);
    g.fillStyle='#d9ccaa'; g.fillRect(u-96,B-120,192,8);
    g.fillStyle='#fffaf0'; for(let i=0;i<7;i++) g.fillRect(u-100+i*32,B-112,14,112);
    g.fillStyle='#e6dcc3'; for(let i=0;i<4;i++) g.fillRect(u-100-i*10,B-16+i*4,200+i*20,4);
    g.fillStyle='#1d3f73'; g.fillRect(u-90,B-152,180,16);
    tx('REITORIA · UNIVERSIDADE DE LISBOA', u,B-140, 8, '#fff', 'center');
    g.fillStyle='#555'; g.fillRect(u-132,B-142,2,68);
    g.fillStyle='#006600'; g.fillRect(u-130,B-142,7,10); g.fillStyle='#ff0000'; g.fillRect(u-123,B-142,12,10);
    [u-175,u+175].forEach(x=>{
        g.fillStyle='#6b4a2f'; g.fillRect(x-3,B-34,6,34);
        g.fillStyle='#9a6ccb'; g.beginPath(); g.arc(x,B-50,24,0,7); g.fill();
        g.fillStyle='#b58be0'; g.beginPath(); g.arc(x-8,B-56,12,0,7); g.fill();
    });
    g.fillStyle='#e8e1d0'; g.fillRect(0,B,W,H+80-B); g.fillStyle='#2b2b30';
    for(let r=0;r<8;r++) for(let x=-10;x<W+10;x+=10) g.fillRect(x+(r%2)*5-((cx*.5)%10), B+4+r*10, 5, 5);
    const tx0=((FXFR()*.7)%900)-200, ty=B-26;
    g.fillStyle='#333'; g.fillRect(0,B-2,W,2);
    g.fillStyle='#f2c418'; g.fillRect(tx0,ty,80,24); g.fillStyle='#fffbe0'; g.fillRect(tx0,ty+14,80,3);
    g.fillStyle='#bfe3f2'; for(let i=0;i<4;i++) g.fillRect(tx0+6+i*18,ty+4,12,9);
    g.fillStyle='#b88a00'; g.fillRect(tx0-2,ty-3,84,4); g.fillStyle='#222'; g.fillRect(tx0+36,ty-12,2,9); g.fillRect(tx0+8,ty+24,10,4); g.fillRect(tx0+62,ty+24,10,4);
    scat(cam.x, 'cloud',.03,110,260,100,0,.85); scat(cam.x, 'tree',.45,B+10,200,100,30); // cenário 128px
}

function bg2(cam){
    const gr=g.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#f08a4b'); gr.addColorStop(1,'#ffe6a8');
    g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle='#fff3c4'; g.beginPath(); g.arc(520,90,34,0,7); g.fill();
    const o=-cam.x*.1; g.fillStyle='#d9a566';
    [[100,120],[300,80],[480,150]].forEach(([x,s])=>{
        g.beginPath(); g.moveTo(o+x-s, H-40); g.lineTo(o+x, H-40-s*.8); g.lineTo(o+x+s, H-40); g.fill();
    });
    g.fillStyle='#e8bd7a'; g.fillRect(0,H-40,W,40);
    scat(cam.x, 'cloud',.02,120,300,100,60,.7); scat(cam.x, 'pyr',.12,H-36,260,128,0); scat(cam.x, 'palm',.35,H-30,330,90,100); // cenário 128px
}

// Monte Fuji desenhado com picos nevados
function drawFuji(cx,by,w,h){
    g.fillStyle='#6b7fa8'; g.beginPath(); g.moveTo(cx-w/2,by); g.lineTo(cx-w*.08,by-h); g.lineTo(cx+w*.08,by-h); g.lineTo(cx+w/2,by); g.fill();
    const e=(w/2-w*.08)*.72; g.fillStyle='#fff'; g.beginPath(); g.moveTo(cx-w/2+e,by-h*.72); g.lineTo(cx-w*.08,by-h); g.lineTo(cx+w*.08,by-h); g.lineTo(cx+w/2-e,by-h*.72);
    g.lineTo(cx+w*.2,by-h*.8); g.lineTo(cx+w*.1,by-h*.7); g.lineTo(cx,by-h*.8); g.lineTo(cx-w*.12,by-h*.68); g.lineTo(cx-w*.2,by-h*.78); g.closePath(); g.fill();
}

// Fundo contínuo do Monte Fuji (Japão) com parallax: Fuji, sol, pagode, torii e cerejeiras
function bg4(cam, alturaMapa){
    const cx=cam.x, dy=(alturaMapa-H-cam.y)*.1, B=H-70+dy, wr=(v,m)=>((v%m)+m)%m;
    const gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'#7fb8ee'); gr.addColorStop(.6,'#fbd7e0'); gr.addColorStop(1,'#fff1d6');
    g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle='#e0302f'; g.beginPath(); g.arc(520,70,26,0,7); g.fill();
    g.fillStyle='rgba(255,255,255,.8)'; [[80,60],[300,40],[430,100]].forEach(([x,y])=>{ g.fillRect(x-cx*.02,y,70,10); g.fillRect(x+12-cx*.02,y-8,40,10); });
    drawFuji(-cx*.03+380,B,560,260);
    g.fillStyle='#8aa6b8'; for(let i=0;i<6;i++){ const x=wr(i*150-cx*.06,900)-120; g.beginPath(); g.moveTo(x,B); g.lineTo(x+70,B-50-(i%3)*14); g.lineTo(x+140,B); g.fill(); }
    const px=wr(300-cx*.15,1400)-100;  // pagode
    for(let i=0;i<4;i++){ const w=60-i*10, y=B-30-i*26; g.fillStyle='#f2e6c9'; g.fillRect(px-w/2+6,y,w-12,22); g.fillStyle='#b0382e'; g.fillRect(px-w/2,y-6,w,8); }
    g.fillStyle='#b0382e'; g.fillRect(px-1,B-146,2,16);
    const tx0=wr(900-cx*.22,1400)-100; // torii
    g.fillStyle='#d22'; g.fillRect(tx0,B-70,8,70); g.fillRect(tx0+52,B-70,8,70); g.fillRect(tx0-10,B-78,80,8); g.fillRect(tx0-4,B-62,68,5);
    for(let i=0;i<10;i++){ const x=wr(i*130-cx*.2,1300)-80; // cerejeiras
        g.fillStyle='#6b4a2f'; g.fillRect(x-3,B-40,6,40); g.fillStyle='#f6b3c8'; g.beginPath(); g.arc(x,B-52,22,0,7); g.fill();
        g.fillStyle='#ffd0df'; g.beginPath(); g.arc(x-8,B-58,11,0,7); g.fill(); }
    g.fillStyle='#cfd8e3'; g.fillRect(0,B,W,H+80-B);
    scat(cam.x, 'cloud',.04,100,240,100,20,.85); scat(cam.x, 'sakura',.4,B+8,190,108,60); // cenário 128px
}

// Fase 5: Ártico (aurora e montanhas), caverna secreta (x 1580-3800) e Templo Sagrado da Sabedoria (x 3800+)
function bg5(cam, chao, templo){
    const cx=cam.x, cy=cam.y;
    const gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'#0d1b3a'); gr.addColorStop(.55,'#2a7c8c'); gr.addColorStop(1,'#cfeaf5');
    g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle='#fff'; for(let i=0;i<30;i++) g.fillRect((i*97)%W,(i*53)%140,2,2);
    for(let i=0;i<3;i++){ g.fillStyle=`rgba(80,255,170,${.10+i*.03})`; for(let x=0;x<W;x+=8) g.fillRect(x,50+i*22+Math.sin(x*.02+FXFR()*.02+i)*14,8,40); } // aurora
    const o=-cx*.08; g.fillStyle='#9fc3da';
    for(let i=0;i<6;i++){ const x=o+i*200-40; g.beginPath(); g.moveTo(x,H); g.lineTo(x+100,150+(i%3)*30); g.lineTo(x+200,H); g.fill(); g.fillStyle='#fff'; g.beginPath(); g.moveTo(x+100,150+(i%3)*30); g.lineTo(x+82,180+(i%3)*30); g.lineTo(x+118,180+(i%3)*30); g.fill(); g.fillStyle='#9fc3da'; }
    scat(cam.x, 'pine',.2,H+4,150,100,10,.9); scat(cam.x, 'crystal',.3,H-4,420,70,0,.9); // cenário 128px
    // Caverna secreta
    const sx=1580-cx, roof=620-cy, CW=templo-1580; // v4.0: a caverna acompanha o nº de caixas
    if(sx<W && sx+CW>0){
        g.fillStyle='#2b3646'; g.fillRect(sx,0,CW,roof); g.fillStyle='#141c2c'; g.fillRect(sx,roof,CW,chao-620+120);
        g.fillStyle='#3b4a5c'; for(let x=Math.max(0,Math.floor((-sx-44)/44))*44; x<CW && sx+x<W+44; x+=44){ g.beginPath(); g.moveTo(sx+x,roof); g.lineTo(sx+x+22,roof+28+(x%3)*10); g.lineTo(sx+x+44,roof); g.fill(); } // v5.0: só estalactites visíveis
        g.fillStyle='#7fe0ff'; for(let i=0;i<12 && 80+i*180<CW-40;i++){ const x=sx+80+i*180, by=chao-cy; g.beginPath(); g.moveTo(x,by); g.lineTo(x+8,by-30-(i%3)*10); g.lineTo(x+16,by); g.fill(); }
    }
    // Templo Sagrado da Sabedoria
    const tx0=templo-cx, ty=560-cy;
    if(tx0<W && tx0+600>0){
        g.fillStyle='#1b1626'; g.fillRect(tx0,ty,600,chao-560+120); // templo sombrio
        const gl=g.createRadialGradient(templo+340-cx,chao-60-cy,10,templo+340-cx,chao-60-cy,200); gl.addColorStop(0,'rgba(140,90,200,.28)'); gl.addColorStop(1,'rgba(140,90,200,0)'); g.fillStyle=gl; g.fillRect(tx0,ty,600,chao-560+120);
        for(let i=0;i<5;i++){ const x=tx0+30+i*120; g.fillStyle='#3a3248'; g.fillRect(x,ty,22,280); g.fillStyle='#6b5420'; g.fillRect(x-6,ty,34,10); g.fillRect(x-6,ty+270,34,10); }
        g.fillStyle='#2a2236'; g.beginPath(); g.moveTo(tx0-20,ty); g.lineTo(tx0+300,ty-90); g.lineTo(tx0+620,ty); g.fill();
        tx('Templo Sagrado da Sabedoria', tx0+300, ty-30, 13, '#b89a5a', 'center');
    }
}

function bg(fase=S.ph, cam=L.cam, alturaMapa=WH, chao=GY, templo=TEMPLO_X){
    if(fase==5) return bg5(cam, chao, templo);
    if(fase==4) return bg4(cam, alturaMapa);
    if(fase==3) return bg3(cam);
    if(fase==2) return bg2(cam);
    const gr=g.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#5cb8ec'); gr.addColorStop(1,'#ffe0a8');
    g.fillStyle=gr; g.fillRect(0,0,W,H);
    const o=-cam.x*.1, y=cam.y*.12;
    g.fillStyle='#7d93a8'; g.beginPath(); g.moveTo(o+300,H); g.lineTo(o+330,175); g.lineTo(o+385,150); g.lineTo(o+430,H); g.fill();
    g.fillStyle='#6a8f6e'; g.beginPath(); g.moveTo(o,H); g.lineTo(o+90,190); g.lineTo(o+200,230); g.lineTo(o+300,H); g.fill();
    g.fillStyle='#3f93c9'; g.fillRect(0,H-60+y,W,80);
    g.fillStyle='#5f8a6a'; g.beginPath(); g.moveTo(o+470,H-60+y); g.lineTo(o+520,150+y); g.lineTo(o+545,175+y); g.lineTo(o+575,138+y); g.lineTo(o+640,H-60+y); g.fill();
    g.fillStyle='#f1d9a0'; g.fillRect(0,H-62+y,W,8);
    for(let i=0;i<22;i++){
        const sx=((i*34-cam.x*.3)%748+748)%748-40, h=40+(i*53)%70;
        g.fillStyle='#4e6f8f'; g.fillRect(sx,H-h-14+y,28,h+30);
        g.fillStyle='#8fb0cf';
        for(let j=0;j<h;j+=14) { g.fillRect(sx+6,H-h-8+y+j,5,5); g.fillRect(sx+17,H-h-8+y+j,5,5); }
    }
    scat(cam.x, 'cloud',.03,130,250,112,30,.9); scat(cam.x, 'palm',.5,H-6+y,220,100,40); // cenário 128px
}

// ===== Cenário 128px: props (nuvem, palmeira, árvores, pinheiro, pirâmide, cristal) e textura de chão =====
function prop(n){
    const k='p'+n; if(cache[k]) return cache[k];
    const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'); x.lineCap='round';
    const E=(a,b,rx,ry,o,r=0)=>{x.fillStyle=o; x.beginPath(); x.ellipse(a,b,rx,ry,r,0,7); x.fill()};
    const Ln=(o,w,pts)=>{x.strokeStyle=o; x.lineWidth=w; x.beginPath(); pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b)); x.stroke()};
    const Tri=(o,a,b,cc)=>{x.fillStyle=o; x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.lineTo(...cc); x.closePath(); x.fill()};
    if(n=='cloud'){ [[40,82,26],[66,68,32],[94,84,24],[70,90,30]].forEach(([a,b,r])=>E(a,b,r,r*.8,'rgba(255,255,255,.92)')); }
    else if(n=='palm'){ Ln('#7a5a2f',9,[[60,126],[66,82],[62,42]]); [[-24,6,-.5],[24,6,.5],[-14,-6,-.9],[14,-6,.9],[0,-12,0]].forEach(([a,b,r])=>E(62+a,42+b,24,7,'#2f8f4a',r)); E(58,50,4,4,'#6b4a2f'); E(67,50,4,4,'#6b4a2f'); }
    else if(n=='tree'){ Ln('#6b4a2f',10,[[64,126],[64,72]]); E(64,56,34,28,'#9a6ccb'); E(46,64,20,15,'#b58be0'); E(84,62,20,15,'#9a6ccb'); }
    else if(n=='sakura'){ Ln('#6b4a2f',10,[[64,126],[64,72]]); E(64,56,36,28,'#f6b3c8'); E(44,64,20,16,'#ffd0df'); E(84,62,20,16,'#f6b3c8'); [[50,48],[78,44],[64,70],[90,66]].forEach(([a,b])=>E(a,b,3,3,'#fff')); }
    else if(n=='pine'){ Ln('#5a4030',8,[[64,126],[64,100]]); Tri('#2c6b57',[64,56],[30,106],[98,106]); Tri('#2c6b57',[64,30],[36,76],[92,76]); Tri('#2c6b57',[64,8],[42,48],[86,48]); Tri('#fff',[64,8],[54,26],[74,26]); Tri('#fff',[64,30],[52,50],[76,50]); }
    else if(n=='pyr'){ Tri('#d9a566',[64,14],[4,122],[124,122]); Tri('#c08a48',[64,14],[124,122],[64,122]); for(let i=1;i<5;i++) Ln('rgba(90,50,10,.25)',2,[[64-i*12,14+i*22],[64+i*12+8,14+i*22]]); }
    else if(n=='crystal'){ Tri('#7fe0ff',[40,126],[52,52],[64,126]); Tri('#a8ecff',[60,126],[78,24],[96,126]); Tri('#5cc4ea',[84,126],[96,70],[108,126]); }
    return cache[k]=c;
}
function scat(cx,n,par,by,gap,sz,off=0,al=1){ // repete o prop com parallax
    const im=prop(n), tot=Math.ceil((W+sz)/gap)+2, T=tot*gap; g.globalAlpha=al;
    for(let i=0;i<tot;i++){ const x=((i*gap-cx*par+off)%T+T)%T-gap; g.drawImage(im,x,by-sz,sz,sz); }
    g.globalAlpha=1;
}
const tcache={};
function tilePat(A){ // textura de chão em tile 128x128 (pedrinhas macias, repetição contínua)
    const k=A[0]; if(tcache[k]) return tcache[k];
    const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d');
    x.fillStyle=A[0]; x.fillRect(0,0,128,128);
    for(let i=0;i<24;i++){ const a=(i*53)%128, b=(i*97)%128, r=5+(i%4)*2;
        for(const dx of [-128,0,128]) for(const dy of [-128,0,128]){
            x.fillStyle=A[1]; x.beginPath(); x.ellipse(a+dx,b+dy,r+3,r,0,0,7); x.fill();
            x.fillStyle='rgba(255,255,255,.13)'; x.beginPath(); x.ellipse(a+dx-1,b+dy-2,r,r*.5,0,0,7); x.fill(); } }
    return tcache[k]=g.createPattern(c,'repeat');
}
function egPlat(x,y,w,hh){
    g.save(); g.beginPath(); g.rect(x,y,w,hh); g.clip();
    g.fillStyle='#d2a456'; g.fillRect(x,y,w,hh);
    const bw=40, bh=20;
    for(let r=0, by=y+18; by<y+hh; r++, by+=bh){
        for(let bx=Math.floor(x/bw)*bw-(r%2)*bw/2; bx<x+w; bx+=bw){
            g.fillStyle=(Math.floor(bx/bw)+r)%2?'#c99a4a':'#d8ad60'; g.fillRect(bx+1,by+1,bw-2,bh-2);
            g.fillStyle='#e6c37c'; g.fillRect(bx+1,by+1,bw-2,2);
            g.strokeStyle='#8f6428'; g.strokeRect(bx+.5,by+.5,bw-1,bh-1);
        }
    }
    const sh=g.createLinearGradient(0,y,0,y+hh); sh.addColorStop(0,'rgba(60,30,0,0)'); sh.addColorStop(1,'rgba(60,30,0,.45)');
    g.fillStyle=sh; g.fillRect(x,y,w,hh);
    g.fillStyle='#efcf85'; g.fillRect(x,y,w,8); g.fillStyle='#fbe6b0'; g.fillRect(x,y,w,2);
    g.fillStyle='#7a5320'; g.fillRect(x,y+8,w,2);
    g.fillStyle='#1f5f7a'; g.fillRect(x,y+10,w,8);
    for(let i=x+(12-x%12)%12; i<x+w; i+=12) g.fillRect(i+2,y+12,4,4);
    g.fillStyle='rgba(255,255,255,.18)'; g.fillRect(x,y,2,hh); g.fillStyle='rgba(0,0,0,.25)'; g.fillRect(x+w-3,y,3,hh);
    g.restore();
    if(y<GY){ g.fillStyle='rgba(0,0,0,.18)'; g.fillRect(x+4,y+hh,w-8,5); }
}

// ===== IMAGE MAPPING · AVIÃO: sprite com resolução cravada em 128x128 px (sem redimensionar) =====
const PLANE_PX=128, PLANE_FEET=112; // PLANE_FEET = linha das rodas dentro do sprite
function drawPlane(cx,by){ // cx = centro horizontal, by = linha do chão (rodas)
    const im=IMG.plane; if(!im) return;
    g.save(); g.imageSmoothingEnabled=false; g.drawImage(im,Math.round(cx-PLANE_PX/2),Math.round(by-PLANE_FEET),PLANE_PX,PLANE_PX); g.restore();
}


function drawLevel(){
    const p=L.p, cx=Math.round(L.cam.x), cy=Math.round(L.cam.y);
    bg(); g.save(); g.translate(-cx,-cy);
    
    const A = S.ph==5 ? ['#6fa0c8','#4d7fa8','#eaf6ff','#ffffff'] : S.ph==4 ? ['#5b6270','#474d59','#e8eef5','#ffffff'] : S.ph==3 ? ['#7a7468','#5a554b','#ece6d6','#ffffff'] : (S.ph==2 ? ['#b5873a','#946927','#d1a559','#f5d289'] : ['#6b4f3a','#57402e','#3c9a45','#57c15f']);
    for(const [x,y,w] of plats){
        const hh = (y>=GY||S.ph==1) ? Math.max(WH-y, 46) : 36;
        if(S.ph==2){ egPlat(x,y,w,hh); continue; }
        // ★ v5.0 · DESEMPENHO (Ártico): só desenha a parte da plataforma que aparece na tela (o chão do Ártico chega a ~6800 px = ~1100 arcos por quadro)
        const vx0=Math.max(x,cx-24), vx1=Math.min(x+w,cx+W+24); if(vx1<=vx0) continue;
        g.fillStyle=tilePat(A); g.fillRect(vx0, y+6, vx1-vx0, hh-6); // textura 128px
        g.fillStyle=A[2]; g.fillRect(vx0, y+2, vx1-vx0, 7); for(let i=6+Math.max(0,Math.floor((vx0-x-6)/12))*12;i<w && x+i<vx1;i+=12){ g.beginPath(); g.arc(x+i,y+4,7,0,7); g.fill(); } // topo arredondado
        g.fillStyle=A[3]; for(let i=4+Math.max(0,Math.floor((vx0-x-4)/12))*12;i<w && x+i<vx1;i+=12){ g.beginPath(); g.arc(x+i,y+2,3,0,7); g.fill(); }
    }

    if(S.ph==5){ g.fillStyle='rgba(12,8,24,.78)'; g.fillRect(TEMPLO_X,GY,WW-TEMPLO_X,WH-GY); } // chão do templo escuro
    if(S.ph == 1){
        // ★ v4.2 · NOVO MONUMENTO: Cristo Redentor em pixel art (imagem anexada) renderizado sobre a plataforma final, centrado em x=3402, base em y≈172
        if(IMG.cristo){ const ch=150, cw=ch*IMG.cristo.width/IMG.cristo.height; g.drawImage(IMG.cristo,Math.round(3402-cw/2),172-ch,cw,ch); }
        else { g.fillStyle='#b8b8c4'; g.fillRect(3380,140,44,30); g.fillStyle='#dfe7e2'; g.fillRect(3395,60,14,80); g.fillRect(3355,66,94,12); g.fillRect(3395,46,14,14); } // reserva caso a imagem não carregue
        g.fillStyle='#fff'; g.fillRect(30,620,3,40); g.fillStyle='#e33'; g.fillRect(33,620,16,10);
        tx('Ipanema · Rio de Janeiro', 70,640, 12, '#fff');
    } else if(S.ph == 2){
        g.fillStyle='#fff'; g.fillRect(30,960,3,40); g.fillStyle='#e33'; g.fillRect(33,960,16,10);
        tx('Pirâmide de Gizé', 70,980, 12, '#fff');
    } else if(S.ph == 3){
        g.fillStyle='#fff'; g.fillRect(30,680,3,40); g.fillStyle='#e33'; g.fillRect(33,680,16,10);
        tx('Lisboa · Alameda da Universidade', 70,700, 12, '#fff');
    } else if(S.ph == 4){
        g.fillStyle='#fff'; g.fillRect(30,800,3,40); g.fillStyle='#d22'; g.fillRect(33,800,16,10);
        tx('Monte Fuji · Japão', 70,820, 12, '#fff');
    } else {
        g.fillStyle='#fff'; g.fillRect(30,800,3,40); g.fillStyle='#3a78c2'; g.fillRect(33,800,16,10);
        tx('Ártico · Caverna Secreta', 70,820, 12, '#fff');
        // Fase 5: portas secretas (fecham a caverna até o quiz ser acertado)
        DR.forEach((dx,k)=>{
            if(L.dopen[k]) return;
            g.fillStyle='#7d8aa0'; g.fillRect(dx,GY-170,14,170); g.fillStyle='#e8b830'; g.fillRect(dx+4,GY-100,6,6); g.fillRect(dx+5,GY-94,4,10);
            tx('?', dx+7,GY-120, 14, '#e8b8f8', 'center');
        });
    }

    // Checkpoint extra: bandeira
    CK.forEach((c,i)=>{ g.fillStyle='#c9b6e8'; g.fillRect(c[0],c[1]-44,3,44); g.fillStyle=L.cka[i]?'#3ddc84':'#888'; g.fillRect(c[0]+3,c[1]-44,18,12); }); // bandeiras

    ST.forEach(([sx,sy],i)=>{
        g.fillStyle=L.q[i]?'#8a2be2':'#4a1380'; g.fillRect(sx-12,sy-30,24,30);
        g.fillStyle='#ffd36b'; g.fillRect(sx-12,sy-30,24,3);
        tx(L.q[i]?'✓':(i+1), sx,sy-9, 16, '#fff', 'center');
    });

    if(!L.thread && L.perfect){ // Fio dourado só é instanciado se acertou tudo
        const b = S.calm?0:Math.sin(L.t/15)*4; g.globalAlpha = L.ans>=Q.length?1:.45;
        drawFio(TH[0],TH[1]+b); g.globalAlpha=1; // Ajuste visual do fio dourado (fio torto)
    }

    NP.forEach(([n,nm2,key,x,y])=>drawNpc(n,[x,y],nm2+(S[key]?' ✓':''))); // NPCs sempre visíveis (não são colecionáveis)
    if(AK) drawNpc('siames',AK,'Anakim'); // Anakim, guardião do Templo

    const f=L.fly||0;
    drawPlane(PL[0]+f*f*.1, PL[1]+20-f*.8); // avião 128px apoiado na plataforma
    if(!f) tx('PORTAL', PL[0],PL[1]-96, 11, '#fff', 'center');

    

    CN.forEach((c,i)=>{
        if(!L.cg[i]){
            const b=S.calm?0:Math.sin(L.t/12+i)*3; g.fillStyle='#ffd36b'; g.fillRect(c[0]-6, c[1]-6+b, 12,12);
            g.fillStyle='#b8860b'; g.fillRect(c[0]-2, c[1]-2+b, 4,4);
        }
    });

    L.dogs.forEach(d=>{
        if(d.dead) return;
        const r=d.d>0, car=(S.ph==1&&IMG.caramelo), spr=dogSpr(S.ph, car?Math.floor(d.af||0)%CARAM_N:Math.floor((d.ph||0)/4)%RUN_N, (!S.calm&&d.cool>10)?1:0, d.atk?1:0); /* quadro: Caramelo = acumulador d.af; demais cães = distância andada */
        // ★ v4.4 · ESPELHAMENTO BI-DIRECIONAL DO CACHORRO CARAMELO (aqui!): save/translate/scale(-1,1)/restore. Direita = sprite original; esquerda = eixo X invertido
        // em torno do centro do cão (d.x+DW/2), então cabeça e patas sempre apontam para onde ele anda e os pés não saem do chão.
        g.save(); g.translate(d.x+DW/2,d.gy+1); /* <- origem no centro do cão, pés no chão */ if(!r) g.scale(-1,1); /* <- ESPELHAMENTO HORIZONTAL (esquerda): inverte o eixo X; direita = sprite original */ g.imageSmoothingEnabled=false; g.drawImage(spr,-35,-60,71,64);  g.restore(); /* <- fim do espelhamento */ // IMAGE MAPPING: sprite do pitbull, pés no chão
        g.fillStyle='#ff4d9a'; for(let i=0;i<d.hp;i++){ g.beginPath(); g.arc(d.x+DW/2-(d.hp-1)*4.5+i*9,d.gy-64,3.2,0,7); g.fill(); } // vidas do cão
        if(d.lt>0) tx('AU! AU!', d.x+DW/2, d.gy-72, 11, '#fff', 'center'); // ★ v4.2: balão do latido (acompanha o SFX)
    });

    if(S.ph >= 2){
        L.yarns.forEach(y => {
            g.fillStyle='#ffe08a'; g.beginPath(); g.arc(y.x, y.y, 5, 0, 7); g.fill();
            g.fillStyle='#ffc83d'; g.beginPath(); g.arc(y.x-1, y.y-1, 2, 0, 7); g.fill();
        });
    }

    if(!L.done && !(p.inv>0 && !S.calm && L.t%8<4)){ if(S.calm&&p.inv>0) g.globalAlpha=.5; /* ACESSIBILIDADE: sem piscar, só translúcido */
        const pose = p.sentado?'sit':(!p.on?'jump':p.ax?'run':'sit') /* v3.5: p.sentado força a pose sentada (diálogo com Anakim) */, f = pose=='run'?catRunFrame(p.ph):Math.floor(L.t/30)%2; // corrida: quadro do spritesheet pela distância andada (frameX/staggerFrames)
        const dx=Math.round(p.x+13-32), dy=Math.round(p.y+28-56);
        if(p.face<0){ // espelha só a imagem (save/translate/scale(-1,1)/restore): hitbox e proporção intactos
            g.save(); g.translate(dx+64,dy); g.scale(-1,1); spr(cat(S.catSkin,pose,f),0,0,64,64); g.restore();
        }else spr(cat(S.catSkin,pose,f),dx,dy,64,64);
        g.globalAlpha=1;
    }
    
    L.parts.forEach(q=>{
        g.globalAlpha=q.l/q.m; g.fillStyle='#eadfc4'; const s=2+Math.floor((1-q.l/q.m)*5);
        g.fillRect(Math.round(q.x), Math.round(q.y)-s, s, s);
    }); g.globalAlpha=1; g.restore();

    faixaArcade(5,5,95,24);
    faixaArcade(W-157,5,152,24);
    const statusFase=`Perguntas ${L.ans}/${Q.length} · Fios ${S.fios.filter(Boolean).length}/5 · Patas ${L.coins}/${CN.length} · Munição ${exibirMunicao()}`;
    g.font='bold '+(S.big?16:12)+'px monospace';
    faixaArcade(5,30,Math.ceil(g.measureText(statusFase).width)+16,22);
    faixaArcade(W/2-17,5,34,24);
    drawImg('five',W/2,16,22); // IMAGE MAPPING: "5" com patinhas no HUD
    tx('♥'.repeat(p.hp)+'♡'.repeat(3-p.hp), 10,24, 20, '#ff6fae');
    tx('Pontos: '+fmtScore(), W-10,24, 16, '#e8b8f8', 'right'); // pontuação total
    if(L.pop&&L.pop.t>0){ tx(L.pop.s, W-10,44, 15, L.pop.s[0]=='-'?'#ff8fc0':'#e0b0ff', 'right'); L.pop.t--; } // +/- pontos
    tx(statusFase,12,45,12);
    
    if(L.tt>0){ faixaArcade(W/2-250,H-40,500,28); tx(L.ts, W/2,H-21, 13, '#fff', 'center'); }

    if(L.quiz&&S.m!='pause') drawQuiz();

    if(L.done && L.fly>=80){
        g.fillStyle='#0c051cde'; g.fillRect(0,0,W,H);
        faixaArcade(12,14,616,340);
        tx('Fase '+S.ph+' concluída!', W/2,50, 28, '#e8b8f8', 'center');
        if(L.rev){
            Q.forEach((q,i)=>{
                tx(q.s+': '+q.o[q.a], 24,65+i*45, 12, '#e0b0ff');
                wrap(q.e,590,11).forEach((l,j)=>tx(l, 24,78+i*45+j*12, 11, '#d898f8'));
            });
            btn(W/2-90, 325, 180, 28, 'Voltar ao resumo', ()=>L.rev=0, null, 'Botão: Voltar');
        } else {
            if(S.ph==4) tx('Japão concluído! Falta o Ártico!', W/2,76, 14, '#e0b0ff', 'center');
            if(S.ph==4 && S.fios.every(Boolean)){ // Todos os fios completos: formam o novelo dourado gigante
                tx('Os fios se uniram: Novelo Dourado Gigante!', W/2,95, 15, '#e8b8f8', 'center');
                drawGiantBall(Math.max(0,(L.fly||0)-80));
            } else {
                tx(L.thread?'Fio Dourado desta fase conquistado!':'Fio Dourado não liberado (houve erros)', W/2,95, 15, L.thread?'#e8b8f8':'#fff', 'center');
                if(L.thread) drawFio(W/2,128,1.8); // fio torto (não bola)
                tx('Fios reunidos: '+S.fios.filter(Boolean).length+'/5', W/2,148, 12, '#d898f8', 'center');
            }
            tx('Moedas-pata: '+L.coins+'/'+CN.length+'  ·  Pontos: '+fmtScore(), W/2,165, 14, '#e8b8f8', 'center'); // pontos
            Q.forEach((q,i)=>tx(q.s+': '+(L.log[i]?'acertou após '+L.log[i]+' erro(s)':'acertou de primeira!'), W/2,184+i*17, 13, '#fff', 'center'));
            
            btn(20,290, 190,38, 'Rever respostas', ()=>L.rev=1, null, 'Botão: Rever');
            if(S.ph < 5) btn(225,290, 190,38, 'Próxima fase ✈', ()=>{
                const nextN = Math.min(5, S.ph + 1);
                limparFaseAnterior(nextN); // v5.0: libera inimigos/novelos/caches da fase que acabou
                setPh(nextN);
                S.m='cut'+nextN; cut.t=0; // transição padronizada 
            }, null, 'Botão: Próxima fase');
            btn(430,290, 190,38, 'Voltar ao início', voltarMenuLimpo, null, 'Botão: Voltar ao menu'); // v3.5: reset limpo
        }
    }
    if(S.m==='pause'){ UI.length=0; drawPauseMenu(); }
    if(L.t<40){ g.fillStyle=`rgba(0,0,0,${1-L.t/40})`; g.fillRect(0,0,W,H); }
}
```

### `js/input.js`

```javascript
/* Mapeamento da botoeira e compatibilidade de entradas. Configure os índices
 * de acordo com a placa USB quando os números diferirem dos do Gamepad padrão.
 */
const CONTROLES = {
    teclado: {
        esquerda:['ArrowLeft','KeyA'], direita:['ArrowRight','KeyD'],
        cima:['ArrowUp','KeyW'], baixo:['ArrowDown','KeyS'],
        pular:['Space'], atacar:['KeyX','ShiftLeft','ShiftRight'],
        confirmar:['Enter','NumpadEnter'], voltar:['Escape'], pausar:['KeyP'],
        radar:['KeyC'], telaCheia:['KeyF'], desenvolvedor:['F2'], foco:['Tab'],
        resposta1:['Digit1'], resposta2:['Digit2'], resposta3:['Digit3'], resposta4:['Digit4']
    },
    gamepad: {
        eixoHorizontal:0, eixoVertical:1, zonaMorta:.35,
        botoes:{
            esquerda:[14], direita:[15], cima:[12], baixo:[13],
            // X (cruz): pula na partida; confirma quando há um menu, quiz ou diálogo.
            pular:[0],
            atacar:[2],  // □ (quadrado)
            radar:[3],   // △ (triângulo)
            pausar:[9],  // ★ (estrela): ligada ao índice padrão de Options/Start.
            // Se a placa reportar a estrela em outro índice, ajuste pausar acima.
            voltar:[], confirmar:[]
        }
    }
};

const Entrada = (() => {
    const teclas = new Set();
    const toque = new Set();
    const portas = new Map();
    const bloqueados = new Set();
    const direcoes = ['esquerda','direita','cima','baixo'];
    const ordemAcoes = [...direcoes, 'pular','atacar','radar','pausar','confirmar','voltar'];
    // Essas teclas são reservadas ao movimento/direcional mesmo se listadas em pular.
    const teclasDirecionais = new Set([
        'ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyW',
        ...direcoes.flatMap(acao => CONTROLES.teclado[acao])
    ]);
    const botoesDirecionais = new Set(direcoes.flatMap(acao => CONTROLES.gamepad.botoes[acao]));
    const porTecla = new Map(Object.entries(CONTROLES.teclado).flatMap(([acao, codigos]) =>
        codigos.filter(codigo => acao !== 'pular' || !teclasDirecionais.has(codigo)).map(codigo => [codigo, acao])
    ));
    const acoesDaTecla = codigo => (typeof Fliperama==='undefined'?undefined:Fliperama.lerTecla(codigo)) ??
        (porTecla.has(codigo)?[porTecla.get(codigo)]:[]);
    let perfilPadAnterior = '';
    let aguardandoRepouso = new Set();
    let apertouPulo = false;
    let puloSegurado = false;
    let puloBloqueadoAteSoltar = false;
    let ataqueBloqueadoAteSoltar = false;
    let ultimaAtividade = performance.now();
    let aoInteragir = () => false;

    function registrar(){
        ultimaAtividade = performance.now();
        return aoInteragir();
    }

    function pressionado(acao){
        if (toque.has(acao)) return true;
        for (const codigo of teclas) if (acoesDaTecla(codigo).includes(acao)) return true;
        for (const [indice, porta] of portas){
            if (!bloqueados.has(indice) && porta.acoes.has(acao)) return true;
        }
        return false;
    }

    function atualizarPulo(){
        if(!pressionado('atacar'))ataqueBloqueadoAteSoltar=false;
        const segurado = pressionado('pular');
        if (!segurado) puloBloqueadoAteSoltar = false;
        if (segurado && !puloSegurado && !puloBloqueadoAteSoltar) apertouPulo = true;
        puloSegurado = segurado;
    }

    function tecla(codigo, ativa, repetida = false){
        if (!ativa) teclas.delete(codigo);
        else if (!repetida && acoesDaTecla(codigo).length) teclas.add(codigo);
        atualizarPulo();
    }

    function definirToque(acoes){
        toque.clear();
        for (const acao of acoes) toque.add(acao);
        atualizarPulo();
    }

    function limpar(){
        teclas.clear();
        toque.clear();
        for (const [indice, porta] of portas) if (porta.acoes.size) bloqueados.add(indice);
        puloSegurado = apertouPulo = puloBloqueadoAteSoltar = ataqueBloqueadoAteSoltar = false;
    }

    function lerControle(pad){
        const {botoes, eixoHorizontal, eixoVertical, zonaMorta} = CONTROLES.gamepad;
        const pressionados = Array.from(pad.buttons, botao => !!botao && (botao.pressed || botao.value > .5));
        const eixos = Array.from(pad.axes, eixo => Number.isFinite(eixo) && Math.abs(eixo) <= 1 ? eixo : 0);
        const acoes = new Set();
        for (const [acao, indices] of Object.entries(botoes)){
            if (indices.some(indice => pressionados[indice] && !window.WePlayVoltar?.bloquearBotao(pad,indice) &&
                (acao !== 'pular' || (!botoesDirecionais.has(indice) && !(pad.mapping === 'standard' && indice >= 12 && indice <= 15))))){
                acoes.add(acao);
            }
        }
        const horizontal = eixos[eixoHorizontal] || 0;
        const vertical = eixos[eixoVertical] || 0;
        if (horizontal < -zonaMorta) acoes.add('esquerda');
        if (horizontal > zonaMorta) acoes.add('direita');
        if (vertical < -zonaMorta) acoes.add('cima');
        if (vertical > zonaMorta) acoes.add('baixo');
        return {pressionados, eixos, acoes};
    }

    function consultarGamepads(ignorarAcoes){
        const novasAcoes = new Set();
        let pads;
        try { pads = navigator.getGamepads?.() || []; }
        catch { pads = []; }
        const pareados = typeof Fliperama==='undefined'?[]:Fliperama.parear(Array.from(pads));
        const perfilPad = pareados.map(p=>p.index+'|'+p.id).join(';');
        let atividade = false;
        const presentes = new Set();

        for (const pad of pads){
            if (!pad?.connected) continue;
            const indice = pad.index;
            presentes.add(indice);
            const anterior = portas.get(indice);
            const atual = lerControle(pad);
            if(pareados.length){
                atual.acoes=pareados.length===1&&pareados[0].index===indice?
                    Fliperama.ler(pad,perfilPad===perfilPadAnterior?anterior:null):new Set();
                if(perfilPad!==perfilPadAnterior) aguardandoRepouso.add(indice);
            }else if(perfilPadAnterior) aguardandoRepouso.add(indice);
            if(aguardandoRepouso.has(indice)){
                if(!atual.acoes.size) aguardandoRepouso.delete(indice);
                else atual.acoes.clear();
            }
            portas.set(indice, atual);
            const {zonaMorta} = CONTROLES.gamepad;
            // Botões sem mapeamento e outros eixos também podem encerrar a demonstração.
            atividade ||= atual.pressionados.some(Boolean) ||
                atual.acoes.size > 0 ||
                !!anterior && atual.eixos.some((eixo, i) =>
                    Math.abs(eixo) >= zonaMorta && Math.abs(eixo - anterior.eixos[i]) >= zonaMorta);
            if (!atual.acoes.size) bloqueados.delete(indice);
            else if (ignorarAcoes) bloqueados.add(indice);
            if (bloqueados.has(indice)) continue;
            for (const acao of atual.acoes) if (!anterior?.acoes.has(acao)) novasAcoes.add(acao);
        }
        for (const indice of portas.keys()){
            if (!presentes.has(indice)){
                portas.delete(indice);
                bloqueados.delete(indice);
                aguardandoRepouso.delete(indice);
            }
        }
        perfilPadAnterior=perfilPad;
        const acordou = (atividade || teclas.size > 0 || toque.size > 0) && registrar();
        // A ação que acordou a demo não entra na partida, nem no frame seguinte
        // se o jogador continuar segurando o botão ou o joystick.
        if (acordou) limpar();
        atualizarPulo();
        // Se o joystick e X chegam juntos, mova o foco antes de confirmar.
        return acordou || ignorarAcoes ? [] : ordemAcoes.filter(acao => novasAcoes.has(acao));
    }

    function consumirPulo(){
        // O contato com o chão é verificado pela física; segurar não cria pulo no ar.
        const acionado = !puloBloqueadoAteSoltar && (apertouPulo || puloSegurado);
        apertouPulo = false;
        return acionado;
    }

    return {
        acao: codigo => acoesDaTecla(codigo)[0],
        acoes: acoesDaTecla,
        horizontal: () => Number(pressionado('direita')) - Number(pressionado('esquerda')),
        ataque: () => !ataqueBloqueadoAteSoltar&&pressionado('atacar'),
        descartarAtaque: () => {if(pressionado('atacar'))ataqueBloqueadoAteSoltar=true;},
        pulo: consumirPulo,
        descartarPulo: () => {
            apertouPulo = false;
            if (puloSegurado) puloBloqueadoAteSoltar = true; // X usado para confirmar é só confirmação.
        },
        fimDoPasso: () => { apertouPulo = false; },
        ocioso: agora => agora - ultimaAtividade >= OCIOSIDADE_MS,
        aoInteragir: callback => { aoInteragir = callback; },
        teclaSegurada: codigo=>teclas.has(codigo),
        registrar, tecla, definirToque, limpar, consultarGamepads
    };
})();
```

### `js/main.js`

```javascript
/* Entrada do jogo, relógio de simulação, inatividade e desenho de cada tela. */
const PASSO_MS = 1000 / 60;
let ultimoQuadro = null;
let acumulado = 0;
let erroAnterior = '';

function desenharJogo(){
    if(S.m=='rankview') drawRank(()=>{ S.m=S.rkBack; },'Voltar');
    else if(S.m=='credits') drawCredits();
    else if(S.m=='tutpause'&&TU) drawTutorialPause();
    else if(S.m=='title') drawTitle();
    else if(S.m=='set') drawSet();
    else if(S.m=='cut') drawCut();
    else if(S.m=='cut2') drawCut2();
    else if(S.m=='cut1') drawCut1();
    else if(S.m=='cut3') drawCut3();
    else if(S.m=='cut4') drawCut4();
    else if(S.m=='cut5') drawCut5();
    else if(S.m=='final') drawFinal();
    else if(S.m=='tut'&&TU) drawTut();
    else if(S.m=='boss'||S.m=='bpause') drawBoss();
    else if(S.m=='play'||S.m=='pause') drawLevel();
    else { g.fillStyle='#000'; g.fillRect(0,0,W,H); }
    if(/^cut[1-5]$/.test(S.m)){
        const a=Math.max(1-cut.t/25,(cut.t-235)/25,0);
        if(a>0){ g.fillStyle=`rgba(0,0,0,${a})`; g.fillRect(0,0,W,H); }
    }
    if(FADE>0){ g.fillStyle=`rgba(0,0,0,${FADE/40})`; g.fillRect(0,0,W,H); FADE--; }
    kbValida();
}

function simular(){
    fr++;
    if(S.m=='cut'){ cut.t++; if(cut.i==1&&cut.t==TORN) say(C[1].t); }
    if(/^cut[1-5]$/.test(S.m)&&++cut.t>260) entrarFaseSegura(+S.m[3]);
    if(S.m=='final') finStep();
    if(S.m=='boss') bossStep();
    if(S.m=='tut'&&TU) tutStep();
    if(S.m=='play'){ upd(); if(L.done) L.fly=(L.fly||0)+1; }
    if(S.m=='black'&&++bt>70) startTutorial();
    Entrada.fimDoPasso();
}

function loop(agora){
    requestAnimationFrame(loop);
    const dt = ultimoQuadro === null ? 0 : Math.min(agora-ultimoQuadro, 100);
    ultimoQuadro = agora;
    try{
        devFlush();
        const bloqueado = document.hidden || qbOpen || devOpen || retratoAtivo() || (typeof Calibracao!=='undefined'&&Calibracao.aberta);
        const estavaNaDemo = Cutscene.ativa();
        const acoes = Entrada.consultarGamepads(bloqueado);
        if(acoes.length&&S.snd&&AC?.state!=='running') checarEAtivarAudio()?.catch(()=>{});
        if(!devOpen&&!qbOpen)dispararAcoes(acoes,false,true);
        if(bloqueado) Entrada.registrar();
        const telaOciosa = ['title','tut','tutpause','play','pause','bpause','rankview','set'].includes(S.m) ||
            S.m==='boss'&&B?.ph==='fight';
        if(!telaOciosa) Entrada.registrar();
        const emDemo = !bloqueado && telaOciosa && Cutscene.atualizar(agora);

        if(qbOpen||document.hidden){ acumulado=0; return; }
        if(emDemo||estavaNaDemo||bloqueado) acumulado=0;
        else acumulado+=dt;
        while(acumulado>=PASSO_MS){
            acumulado-=PASSO_MS;
            simular();
        }

        UI=[];
        g.imageSmoothingEnabled=false;
        if(emDemo) Cutscene.desenhar(agora);
        else desenharJogo();
        atualizaBotaoPausa();
        bgmUpdate();
    } catch(erro){
        if(erroAnterior!==String(erro)){
            console.error('[Is Five Cats] Erro no loop:', erro);
            erroAnterior=String(erro);
        }
        g.setTransform(1,0,0,1,0,0);
        g.globalAlpha=1;
        Entrada.fimDoPasso();
    }
}

async function iniciar(){
    if(inicioJogo.falhou) return;
    try{
        qbSeed();
        QB_BANKS.slice(0,5).forEach((_, i) => qbApplyPhase(i+1,false));
        qbApplyBoss();
        await loadAssets();
        if(inicioJogo.falhou) return;
        checkLevelOverlaps();
        Entrada.aoInteragir(Cutscene.sair);
        for(const tipo of ['pointermove','pointerdown','touchstart','wheel','click']){
            addEventListener(tipo, Entrada.registrar, {capture:true, passive:true});
        }
        const interromper = () => { devClearInput(); Entrada.registrar(); };
        addEventListener('blur', interromper);
        document.addEventListener('visibilitychange', interromper);
        Entrada.registrar();
        desenharJogo();
        inicioJogo.pronto();
        requestAnimationFrame(loop);
    } catch(erro){
        console.error(erro);
        inicioJogo.erro('Erro ao iniciar o jogo: ' + erro.message);
    }
}

iniciar();
```

### `js/perguntas.js`

```javascript
/* Expansão de perguntas originais do Is Five Cats. A primeira opção de cada linha é a correta. O jogo embaralha as opções ao montar a partida. */

// Questões autorais, com explicações, para o banco Fácil (6º/7º ano).
const NOVAS_FACEIS = (() => {
    // A integração embaralha as alternativas; a primeira de cada linha é a correta.
    const linhas = (mat, dados) => dados.trim().split('\n').map(l => {
        const [pergunta, certa, a, b, c, explicacao] = l.split('|');
        return [mat, pergunta, [certa, a, b, c], explicacao];
    });
    return {
        p1: [
            ...linhas('Língua Portuguesa', `
Em “O gato curioso espiou a rua”, qual palavra é um adjetivo?|curioso|gato|espiou|rua|“Curioso” dá uma característica ao gato.
Qual frase indica um acontecimento futuro?|Amanhã iremos à praia.|Ontem fomos à praia.|Agora estamos na praia.|Quase sempre vamos à praia.|“Amanhã” e “iremos” apontam para o futuro.
Em “Luísa e Ana chegaram. Elas trouxeram o mapa”, quem são “elas”?|Luísa e Ana|As ruas|As praias|As trilhas|“Elas” retoma os nomes Luísa e Ana.
Para que servem as vírgulas em “Levei água, fruta, pão e queijo”?|Para separar itens da lista.|Para fazer uma pergunta.|Para encerrar a frase.|Para marcar uma fala.|As vírgulas separam os itens da enumeração.
Qual palavra tem sentido contrário ao de “perto”?|longe|próximo|vizinho|junto|“Longe” é antônimo de “perto”.
Qual é o plural de “papel”?|papéis|papels|papéus|papeis|O plural de “papel” é “papéis”, com acento.
`),
            ...linhas('Inglês', `
Complete: “___ is your name?”|What|Who|When|Where|“What is your name?” pergunta o nome.
Complete: “I ___ a student.”|am|is|are|be|Com “I”, usamos “am”.
Como se diz “embaixo da mesa” em inglês?|under the table|on the table|next to the table|behind the table|“Under” indica que algo está embaixo.
Complete: “There ___ two cats in the garden.”|are|is|am|be|Usamos “there are” para indicar existência no plural.
Qual palavra em inglês significa “quarta-feira”?|Wednesday|Tuesday|Thursday|Friday|“Wednesday” é quarta-feira.
Qual é a forma negativa de “They play football”?|They don't play football.|They doesn't play football.|They isn't play football.|They not plays football.|Com “they”, usamos “don't” e o verbo na forma simples.
`)
        ],
        p2: [
            ...linhas('História', `
Como se chamava o governante do Egito Antigo?|faraó|cônsul|senador|samurai|O faraó era o governante do Egito Antigo.
Qual material feito de uma planta era usado para escrever no Egito Antigo?|papiro|vidro|cimento|algodão|O papiro era produzido com a planta de mesmo nome.
Quem registrava impostos, estoques e textos no Egito Antigo?|escribas|pescadores|escultores|pastores|Os escribas dominavam a escrita e faziam registros.
O que significa dizer que a religião egípcia antiga era politeísta?|Cultuava vários deuses.|Não fazia rituais.|Adorava um só deus.|Proibia templos.|“Poli” quer dizer “muitos”.
Qual alimento os egípcios podiam preparar com o trigo cultivado?|pão|queijo|azeite|mel|O trigo podia ser moído para fazer farinha e pão.
Por que os egípcios construíam canais de irrigação?|Para levar água às plantações.|Para impedir o cultivo.|Para aumentar a salinidade.|Para guardar ferramentas.|A irrigação conduz água até as áreas de plantio.
A Grande Esfinge de Gizé combina traços de quais seres?|Um leão e um humano.|Um cão e um peixe.|Uma águia e um cavalo.|Um gato e um crocodilo.|A Esfinge tem corpo de leão e cabeça humana.
Como chamamos objetos antigos encontrados e estudados por arqueólogos?|artefatos|biomas|planetas|meteoritos|Artefatos são objetos produzidos ou modificados por pessoas.
`),
            ...linhas('Geografia', `
Qual cidade egípcia fica perto das pirâmides de Gizé?|Cairo|Túnis|Cartum|Nairóbi|Gizé, onde ficam as pirâmides, faz parte da região metropolitana do Cairo.
Qual mar banha a costa norte do Egito?|Mar Mediterrâneo|Mar do Caribe|Mar Báltico|Mar do Japão|A costa norte do Egito fica no Mediterrâneo.
Onde há maior concentração de população no Egito?|No vale e no delta do Nilo.|No interior do Saara.|Nas dunas sem água.|Em todo o território por igual.|O Nilo favorece a agricultura e o abastecimento.
O que é um delta de rio?|Trecho na foz com depósito de sedimentos.|A nascente no alto de uma montanha.|Uma represa feita de concreto.|Uma corrente no fundo do mar.|O delta se forma pela deposição de sedimentos perto da foz.
O Egito está ao norte ou ao sul da linha do Equador?|Ao norte.|Ao sul.|Parte ao norte e parte ao sul.|Na própria linha.|O território fica no Hemisfério Norte.
Qual característica é típica de um clima árido?|Poucas chuvas.|Chuva todos os dias.|Neve o ano inteiro.|Umidade sempre alta.|A baixa quantidade de chuva caracteriza o clima árido.
O que é um oásis?|Uma área com água e vegetação no deserto.|Uma duna sem plantas.|Uma ilha vulcânica.|Um largo campo de neve.|Onde há água no deserto, pode haver um oásis.
Em um mapa do Egito, o que indica que 1 cm representa 50 km?|A escala.|A legenda.|O título.|A rosa dos ventos.|A escala relaciona a medida no mapa à distância real.
`),
            ...linhas('Ciências', `
Como se chama a perda de água líquida na superfície ao virar vapor?|evaporação|condensação|fusão|solidificação|A evaporação transforma água líquida em vapor.
O vento transporta areia pelo deserto e a deposita. O que pode se formar?|dunas|geleiras|recifes|lagos glaciais|O acúmulo de areia transportada pelo vento forma dunas.
Em um vaso com a mesma terra, o que deve variar para testar o efeito da luz?|A quantidade de luz.|A espécie da planta.|A quantidade de terra.|O tipo de vaso.|Mude só a luz para comparar o efeito dela.
Qual parte da planta costuma absorver do solo a maior parte da água?|raiz|flor|fruto|folha|As raízes absorvem água e sais minerais.
`)
        ],
        p3: [
            ...linhas('Geografia', `
Qual oceano banha a costa de Portugal continental?|Atlântico|Índico|Pacífico|Ártico|A costa portuguesa se abre para o Atlântico.
Com que país Portugal continental faz fronteira terrestre?|Espanha|França|Itália|Alemanha|A Espanha é o único vizinho terrestre de Portugal.
Em qual península ficam Portugal e Espanha?|Península Ibérica|Península Itálica|Península Balcânica|Península Arábica|Portugal e Espanha ocupam a maior parte da Península Ibérica.
Em qual continente fica Portugal continental?|Europa|Ásia|África|América do Sul|Portugal continental fica no sudoeste da Europa.
Se um navio sai de Lisboa rumo ao litoral do Brasil, em que direção geral ele segue?|sudoeste|nordeste|sudeste|norte|O litoral brasileiro fica a oeste e mais ao sul de Lisboa.
Qual destes arquipélagos pertence a Portugal?|Açores|Havaí|Galápagos|Ilhas Canárias|Os Açores formam uma região autônoma portuguesa.
O que é um arquipélago?|Um conjunto de ilhas.|Um conjunto de desertos.|Uma cadeia de rios.|Uma divisão entre países.|Um arquipélago é um grupo de ilhas.
Em qual cidade portuguesa fica a Torre de Belém?|Lisboa|Braga|Coimbra|Aveiro|A Torre de Belém fica às margens do Tejo, em Lisboa.
`),
            ...linhas('História', `
Qual navegador comandou a esquadra que chegou à Índia por mar em 1498?|Vasco da Gama|Pedro Álvares Cabral|Cristóvão Colombo|Bartolomeu Dias|A esquadra de Vasco da Gama chegou a Calicute em 1498.
Qual embarcação a vela ficou associada às navegações portuguesas?|caravela|locomotiva|submarino|balsa a motor|As caravelas eram embarcações a vela.
Qual instrumento de navegação indica o norte magnético?|bússola|relógio de areia|barômetro|termômetro|Uma bússola indica a direção do norte magnético.
Que mercadoria os europeus buscavam em rotas marítimas para a Ásia?|especiarias|plástico|gasolina|motores elétricos|Especiarias como pimenta tinham grande valor comercial.
Antes da chegada portuguesa, quem já vivia no território do atual Brasil?|Diversos povos indígenas.|Apenas povos europeus.|Somente africanos portugueses.|Ninguém vivia ali.|Vários povos indígenas ocupavam o território.
Que árvore fornecia madeira com corante vermelho no início da colonização?|pau-brasil|seringueira|araucária|coqueiro|O pau-brasil era explorado pela madeira e pelo corante.
O que eram as capitanias hereditárias?|Faixas de terra administradas por donatários.|Escolas para navegar.|Mercados portugueses de especiarias.|Fortes sem área administrativa.|A Coroa concedia faixas de terra a donatários.
Onde se fabricava açúcar a partir da cana no Brasil colonial?|engenhos|bibliotecas|estaleiros|quilombos|Os engenhos produziam açúcar a partir da cana.
Por que Portugal mantinha fortes no litoral da colônia?|Para defender pontos da costa.|Para bloquear rios do interior.|Para extrair ouro de praias.|Para cultivar em alto-mar.|Fortificações ajudavam a defender portos e áreas estratégicas.
O que um diário de bordo podia registrar durante uma viagem?|Rota e acontecimentos da viagem.|Apenas receitas de cozinha.|Apenas letras de músicas.|Fotos tiradas por satélites.|Diários de bordo registram eventos e dados da navegação.
O que era um quilombo no Brasil colonial?|Comunidade de resistência à escravidão.|Conjunto de navios de guerra.|Capitania sem população.|Mercado colonial itinerante.|Quilombos eram comunidades de resistência formadas por pessoas negras.
Qual atividade atraiu pessoas à região das Minas no século XVIII?|A mineração de ouro.|A fabricação de automóveis.|A indústria de aviões.|A exploração de petróleo.|A descoberta de ouro atraiu colonos e trabalhadores às Minas.
`)
        ],
        p4: linhas('Matemática', `
No Japão, um trem parte às 9h35 e leva 45 min. A que horas chega?|10h20|9h50|10h10|10h35|Faltam 25 min até 10h; somando os 20 restantes, dá 10h20.
Num jardim japonês, 3/4 de 20 lanternas estão acesas. Quantas são?|15|10|13|16|20 ÷ 4 = 5; 5 × 3 = 15.
Um mapa de Tóquio usa 1 cm para 300 m. Quanto valem 3 cm?|900 m|600 m|1.200 m|100 m|Cada centímetro vale 300 m; 3 × 300 = 900 m.
Uma trilha no Fuji tem 2,5 km. Quantos metros são?|2.500 m|250 m|25.000 m|205 m|Para transformar km em m, multiplicamos por 1.000.
Qual é o perímetro de um canteiro quadrado com lados de 6 m?|24 m|12 m|36 m|18 m|O quadrado tem quatro lados iguais: 4 × 6 = 24.
De 24 leques, 25% são azuis. Quantos são azuis?|6|4|8|12|25% é um quarto: 24 ÷ 4 = 6.
Uma caixa de origamis pesa 1,2 kg. A outra pesa 0,85 kg. Qual é o total?|2,05 kg|1,95 kg|2,15 kg|2,85 kg|1,20 + 0,85 = 2,05 kg.
Na subida do Fuji, a temperatura caiu de 3 °C para −4 °C. Caiu quanto?|7 °C|1 °C|4 °C|3 °C|São 3 graus até zero e mais 4 graus abaixo de zero.
Cada equipe precisa de 6 folhas de origami. Quantas equipes usam 48 folhas?|8|6|7|9|48 ÷ 6 = 8.
Qual fração é equivalente a 2/3?|6/9|3/5|5/6|2/6|Multiplicando numerador e denominador por 3, temos 6/9.
Um reservatório de 3 L enche quantas garrafas de 500 mL?|6|3|5|15|3 L = 3.000 mL; 3.000 ÷ 500 = 6.
Um grupo recolheu 4, 6 e 8 origamis. Qual é a média dos três valores?|6|4|8|18|Some 4 + 6 + 8 = 18 e divida por 3.
Uma fita foi cortada em partes de 30, 45 e 25 cm. Quanto media inteira?|100 cm|95 cm|110 cm|90 cm|30 + 45 + 25 = 100 cm.
Em uma rotação de meia-volta, o origami gira quantos graus?|180°|90°|270°|360°|A volta completa é de 360°; a metade é 180°.
Um trem percorre 120 km em 2 horas. Qual é sua velocidade média?|60 km/h|40 km/h|80 km/h|240 km/h|Velocidade média = distância ÷ tempo = 120 ÷ 2.
Quantos múltiplos positivos de 5 há até 30, incluindo 30?|6|5|4|7|São 5, 10, 15, 20, 25 e 30.
`),
        p5: [
            ...linhas('Matemática', `
Há 36 caixas para 4 prateleiras iguais. Quantas caixas vão em cada uma?|9|8|12|32|Divida 36 por 4: cabem 9 caixas por prateleira.
Qual é o menor múltiplo positivo comum de 4 e 6?|12|10|18|24|12 é o primeiro múltiplo positivo que aparece nas duas listas.
Que fração representa 0,75?|3/4|1/4|7/5|2/3|0,75 = 75/100, que se simplifica para 3/4.
Qual número é divisível por 3?|42|31|22|47|A soma 4 + 2 = 6 é múltipla de 3.
Quanto é 2³ + 1?|9|7|5|17|2³ = 2 × 2 × 2 = 8; 8 + 1 = 9.
Uma régua marca 17 cm de gelo. Se 4 cm derretem, quanto resta?|13 cm|21 cm|12 cm|14 cm|Subtraia 4 de 17: restam 13 cm.
No gráfico de barras, azul vale 8 e roxo vale 12. Qual é a diferença?|4|20|3|6|A diferença é 12 − 8 = 4.
Ao lançar um dado comum, qual a chance de sair 6?|1/6|1/3|1/2|5/6|Apenas uma entre as seis faces tem o número 6.
`),
            ...linhas('Ciências', `
Que estado físico tem a água de um cubo de gelo?|sólido|líquido|gasoso|plasma|O gelo é água no estado sólido.
Como se chama a passagem do gelo para água líquida?|fusão|ebulição|condensação|solidificação|Na fusão, um sólido passa para o estado líquido.
Qual órgão bombeia sangue pelo corpo humano?|coração|pulmão|estômago|rim|O coração contrai e impulsiona o sangue.
O que produz seu próprio alimento em uma cadeia alimentar?|Alga que faz fotossíntese.|Peixe que come algas.|Ave que come peixes.|Foca que come peixes.|A alga produz seu alimento por fotossíntese.
Qual sentido percebe a intensidade da luz?|visão|audição|olfato|paladar|Os olhos detectam a luz.
Qual destes materiais costuma ser atraído por um ímã?|ferro|madeira|vidro|borracha|O ferro é um material ferromagnético.
Que processo separa areia e água usando um filtro?|filtração|fusão|congelamento|diluição|O filtro retém a areia enquanto a água passa.
Qual destes objetos aproveita energia solar para gerar eletricidade?|painel fotovoltaico|termômetro|lanterna com pilhas|bússola|As células fotovoltaicas convertem luz em eletricidade.
`),
            ...linhas('Geografia', `
Qual oceano fica na região em torno do Polo Norte?|Oceano Ártico|Oceano Índico|Oceano Antártico|Oceano Pacífico|O Polo Norte geográfico fica no Oceano Ártico.
Qual é o ponto cardeal oposto ao oeste?|leste|sul|norte|noroeste|Leste e oeste são direções opostas.
Que linha de um mapa marca 0° de longitude?|Meridiano de Greenwich|Trópico de Câncer|Círculo Polar Ártico|Linha do Equador|Greenwich é a referência para medir longitudes.
O que a legenda de um mapa explica?|O significado dos símbolos.|A idade do papel.|A população de todo o planeta.|A data de cada viagem.|A legenda mostra o que representam cores e símbolos.
Em qual continente fica o Brasil?|América do Sul|Ásia|África|Europa|O território brasileiro está na América do Sul.
Qual é a capital do Rio de Janeiro, estado onde fica Ipanema?|Rio de Janeiro|Petrópolis|Niterói|Campos dos Goytacazes|A capital é a cidade do Rio de Janeiro.
Qual exemplo descreve o tempo atmosférico, e não o clima?|Está chovendo agora.|O verão costuma ser quente.|O inverno costuma ser seco.|A região tem clima tropical.|O tempo descreve condições de um momento.
Como se chama o lugar onde um rio termina e deságua?|foz|nascente|margem|serra|A foz é o ponto em que o rio deságua.
`),
            ...linhas('História', `
Qual destes materiais pode ser uma fonte histórica?|Uma carta escrita na época estudada.|Apenas uma opinião sem fonte.|Somente uma data inventada.|Apenas a capa vazia de um caderno novo.|Cartas podem registrar experiências e fatos do passado.
Qual técnica permitiu a muitas comunidades antigas produzir alimentos vegetais?|agricultura|metalurgia|navegação a vapor|escultura|O cultivo de plantas é uma forma de produzir alimentos.
Qual povo da Antiguidade construiu o Coliseu?|romanos|persas|egípcios|fenícios|O Coliseu é um anfiteatro romano.
Em qual cidade grega antiga surgiu a forma clássica de democracia direta?|Atenas|Esparta|Tebas|Corinto|Atenas desenvolveu uma democracia direta para seus cidadãos.
O que era um feudo na Europa medieval?|Uma unidade territorial senhorial.|Um navio mercante.|Uma escola de arqueologia.|Uma cidade industrial.|Um feudo era ligado ao poder de um senhor sobre terras.
Entre quais rios se desenvolveu a antiga Mesopotâmia?|Tigre e Eufrates|Nilo e Congo|Tejo e Douro|Reno e Danúbio|O nome Mesopotâmia significa “terra entre rios”: o Tigre e o Eufrates.
Qual documento extinguiu legalmente a escravidão no Brasil em 1888?|Lei Áurea|Tratado de Tordesilhas|Constituição de 1824|Lei de Terras|A Lei Áurea aboliu legalmente a escravidão em 1888.
Para que serve uma linha do tempo?|Para organizar eventos em ordem cronológica.|Para medir a altura de prédios.|Para marcar temperaturas.|Para estimar a distância entre cidades.|Ela coloca acontecimentos em ordem de tempo.
`),
            ...linhas('Língua Portuguesa', `
Qual o gênero de um texto que ensina a preparar um bolo?|receita|notícia|poema|biografia|Uma receita lista ingredientes e ensina etapas.
Qual verbo indica uma ordem em “Feche a porta, por favor”?|feche|porta|favor|por|“Feche” orienta uma ação e está no imperativo.
Em “Que frio!”, para que serve o ponto de exclamação?|Para marcar emoção ou intensidade.|Para mostrar dúvida.|Para separar itens.|Para indicar uma citação.|O sinal pode expressar surpresa ou intensidade.
Qual palavra tem o mesmo sentido de “rápido” em “Um animal rápido”?|veloz|lento|frio|alto|“Veloz” é sinônimo de “rápido” nesse contexto.
Qual palavra é o substantivo em “A neve caiu devagar”?|neve|caiu|devagar|a|“Neve” nomeia algo e é um substantivo.
Qual destas palavras está separada em sílabas corretamente?|ja-ne-la|jan-e-la|ja-nel-a|j-a-ne-la|“Janela” tem três sílabas: ja, ne e la.
Em “o fio dourado”, qual é o artigo definido?|o|fio|dourado|nenhum|“O” é artigo definido masculino singular.
Qual é o melhor título para um texto que explica como funciona uma bússola?|Como a bússola indica o norte|Animais da floresta|Receita de bolo|A origem dos vulcões|O título deve anunciar o assunto do texto.
`),
            ...linhas('Inglês', `
Como se diz “neve” em inglês?|snow|rain|wind|cloud|“Snow” significa neve.
Qual é a forma plural de “child”?|children|childs|childes|childrens|“Children” é o plural irregular de “child”.
Complete: “This is ___ apple.”|an|a|two|many|Usamos “an” antes de som inicial de vogal.
Como se traduz “The cat is sleeping”?|O gato está dormindo.|O gato está correndo.|O gato quer dormir.|O gato dormiu ontem.|“Is sleeping” indica uma ação em andamento.
Qual palavra em inglês significa a cor “verde”?|green|gray|brown|yellow|“Green” significa verde.
Qual pergunta significa “Onde você mora”?|Where do you live?|What is your name?|Who are you?|When do you study?|“Where” pergunta o lugar.
Complete: “My brother ___ swim.”|can|is|have|are|“Can” indica habilidade: “Meu irmão sabe nadar”.
Qual palavra em inglês significa “onze”?|eleven|twelve|ten|thirteen|“Eleven” corresponde ao número 11.
`),
            ...linhas('Artes', `
Em música, como chamamos a organização das durações e pausas dos sons?|ritmo|timbre|volume|altura|O ritmo organiza sons e silêncios no tempo.
Qual destas artes conta histórias com atores em cena?|teatro|escultura|fotografia|cartografia|No teatro, atores representam diante do público.
Qual técnica monta uma imagem com pedaços de papel colados?|colagem|modelagem|gravura|aquarela|A colagem combina materiais fixados a uma superfície.
Qual destas obras é feita principalmente para ser vista em três dimensões?|escultura|desenho em papel|fotografia plana|poema escrito|A escultura ocupa espaço em três dimensões.
`),
            ...linhas('Astronomia', `
Qual movimento da Terra explica a alternância entre o dia e a noite?|rotação|translação|eclipse|maré|Na rotação, a Terra gira em torno de seu eixo.
Qual é o satélite natural da Terra?|Lua|Sol|Marte|Vênus|A Lua gira ao redor da Terra.
O Sol pertence a qual grupo de astros?|estrelas|planetas|satélites naturais|asteroides|O Sol é uma estrela e emite luz própria.
Por que vemos brilho na Lua?|Ela reflete a luz do Sol.|Ela emite luz própria como o Sol.|Ela tem lanternas naturais.|Ela reflete só a luz da Terra.|O brilho visível vem principalmente da luz solar refletida.
`)
        ]
    };
})();

// Perguntas inéditas, nível Médio (8º e 9º anos). A alternativa correta é a primeira da matriz.
const NOVAS_MEDIAS = {
  p1: [
    ['Português', 'Em “Marina, feche a porta”, que função tem “Marina”?', ['Vocativo', 'Sujeito', 'Objeto direto', 'Predicativo'], 'Marina é a pessoa chamada pelo falante.'],
    ['Português', 'Em “O gato parecia cansado”, o que é “cansado”?', ['Predicativo do sujeito', 'Objeto indireto', 'Adjunto adverbial', 'Sujeito oculto'], 'A palavra atribui um estado ao sujeito.'],
    ['Português', 'Em “Não saí porque chovia”, “porque” introduz uma ideia de:', ['Causa', 'Oposição', 'Comparação', 'Finalidade'], 'A chuva é o motivo para não sair.'],
    ['Português', 'Em “A biblioteca é um oceano de ideias”, aparece uma:', ['Metáfora', 'Onomatopeia', 'Antítese', 'Enumeração'], 'A imagem de oceano sugere abundância.'],
    ['Português', 'Em “Viajei com meus primos ontem”, “ontem” indica:', ['Tempo', 'Lugar', 'Modo', 'Intensidade'], 'Ontem informa quando ocorreu a viagem.'],
    ['Português', 'Qual frase contém um verbo na voz passiva?', ['O mapa foi desenhado por Lia.', 'Lia desenhou o mapa.', 'Lia precisa do mapa.', 'Lia chegou cedo.'], 'Na voz passiva, o mapa recebe a ação.'],
    ['Português', 'Em “Li o bilhete”, a expressão “o bilhete” é:', ['Objeto direto', 'Objeto indireto', 'Sujeito', 'Aposto'], 'Ler pede complemento sem preposição.'],
    ['Português', 'Complete: “Ninguém explicou ___ o jogo parou.”', ['por que', 'porque', 'porquê', 'por quê'], 'A pergunta indireta usa “por que”.'],
    ['Inglês', 'Complete: “This trail is ___ than the other one.”', ['shorter', 'shortest', 'as short', 'most short'], 'Shorter than significa “mais curta que”.'],
    ['Inglês', 'Complete: “We ___ the museum yesterday.”', ['visited', 'visit', 'will visit', 'visiting'], 'Yesterday indica passado: visited.'],
    ['Inglês', 'Complete: “There isn’t ___ water in the bottle.”', ['any', 'many', 'few', 'several'], 'Any funciona com substantivo incontável na negativa.'],
    ['Inglês', 'In “You must wear a helmet”, what does “must” express?', ['Obrigação', 'Comparação', 'Possibilidade remota', 'Preferência'], 'Must indica que usar capacete é obrigatório.']
  ],
  p2: [
    ['Geografia', 'O que os sedimentos depositados pelo Nilo favoreciam na várzea?', ['Fertilidade do solo', 'Formação de geleiras', 'Erosão das dunas pelo vento', 'Salinização por água do mar'], 'O material trazido pelo rio enriquecia as terras de cultivo.'],
    ['Geografia', 'Uma viagem do Cairo a Aswan, seguindo o Nilo, vai contra ou a favor da corrente?', ['Contra a corrente', 'A favor da corrente', 'A corrente não tem sentido', 'O Nilo não passa por Aswan'], 'O Nilo corre de sul para norte; Aswan fica ao sul do Cairo.'],
    ['Geografia', 'A península egípcia do Sinai fica em qual continente?', ['Ásia', 'África', 'Europa', 'Oceania'], 'O Sinai é a porção asiática do Egito.'],
    ['Geografia', 'Qual conceito relaciona o número de habitantes à área de um território?', ['Densidade demográfica', 'Crescimento vegetativo', 'Êxodo rural', 'Expectativa de vida'], 'Densidade é a população dividida pela área.'],
    ['História', 'Por que governantes do Egito Antigo mantinham registros de colheitas?', ['Para calcular impostos e estoques.', 'Para prever eclipses com precisão.', 'Para evitar todo comércio.', 'Para substituir a irrigação.'], 'As contas permitiam administrar tributos e reservas.'],
    ['História', 'Por que os egípcios antigos usavam calendários na agricultura?', ['Para organizar épocas de plantio.', 'Para causar as cheias do rio.', 'Para alterar o clima do deserto.', 'Para eliminar a necessidade de água.'], 'Observar ciclos ajudava no planejamento agrícola.'],
    ['História', 'Qual recurso mineral dava o tom amarelado ou vermelho aos pigmentos de ocre?', ['Óxidos de ferro', 'Cloreto de sódio', 'Carbonato de cálcio puro', 'Quartzo transparente'], 'Óxidos de ferro dão os tons típicos do ocre.'],
    ['História', 'Na Antiguidade, Alexandria foi fundada durante a expansão comandada por quem?', ['Alexandre, o Grande', 'Júlio César', 'Carlos Magno', 'Aníbal'], 'Alexandre fundou a cidade egípcia no século IV a.C.'],
    ['História', 'Que cidade egípcia ficou famosa por sua biblioteca na Antiguidade?', ['Alexandria', 'Esparta', 'Cartago', 'Babilônia'], 'A Biblioteca de Alexandria reuniu muitos textos antigos.'],
    ['Ciências', 'Que forma de transferência de calor traz energia do Sol ao deserto?', ['Radiação', 'Condução', 'Convecção', 'Filtração'], 'A radiação pode atravessar o vácuo.'],
    ['Ciências', 'Para separar areia insolúvel da água, podemos usar:', ['Filtração', 'Fusão', 'Condensação', 'Sublimação'], 'O filtro retém a areia e deixa passar a água.'],
    ['Ciências', 'Que processo explica gotículas de água em uma tampa fria sobre água morna?', ['Condensação', 'Solidificação', 'Fusão', 'Sublimação'], 'O vapor esfria na tampa e volta ao estado líquido.']
  ],
  p3: [
    ['História', 'Qual costa africana os portugueses percorreram primeiro no século XV?', ['Ocidental', 'Oriental', 'Apenas a austral', 'A costa do mar Vermelho'], 'Vindo de Portugal pelo Atlântico, alcançava-se a costa oeste africana.'],
    ['História', 'Qual medida um astrolábio permitia fazer para orientar a navegação?', ['Altura de um astro acima do horizonte', 'Profundidade do oceano', 'Temperatura da água', 'Salinidade do mar'], 'A posição do Sol ou de estrelas ajudava a determinar a latitude.'],
    ['História', 'Em 1750, que tratado redefiniu fronteiras coloniais entre Portugal e Espanha?', ['Tratado de Madri', 'Tratado de Roma', 'Tratado de Versalhes', 'Tratado de Utrecht'], 'O Tratado de Madri buscou ajustar as fronteiras à ocupação do território.'],
    ['História', 'Que objetivo econômico levou Portugal a buscar caminhos marítimos para a Ásia?', ['Ter acesso direto aos mercados asiáticos.', 'Fechar seus portos no Atlântico.', 'Eliminar o transporte por navios.', 'Trocar comércio por produção industrial.'], 'O acesso direto reduzia a dependência de intermediários.'],
    ['História', 'Qual foi um papel das feitorias portuguesas na costa africana?', ['Servir de entrepostos comerciais.', 'Substituir a corte de Lisboa.', 'Delimitar bairros brasileiros.', 'Eliminar as rotas marítimas.'], 'As feitorias apoiavam o comércio ultramarino.'],
    ['História', 'Quem escreveu a carta à Coroa portuguesa sobre a chegada de 1500?', ['Pero Vaz de Caminha', 'Luís de Camões', 'Tomé de Sousa', 'Padre Antônio Vieira'], 'Caminha registrou as primeiras impressões da viagem.'],
    ['História', 'O açúcar produzido em grandes propriedades coloniais atendia sobretudo a qual mercado?', ['Europeu', 'Antártico', 'Somente de subsistência', 'Apenas do interior da colônia'], 'A produção açucareira colonial era voltada à exportação.'],
    ['História', 'Qual era uma função do Governo-Geral criado em 1548?', ['Coordenar a administração colonial.', 'Tornar o Brasil independente.', 'Implantar eleições republicanas.', 'Extinguir o comércio marítimo.'], 'O Governo-Geral buscou centralizar a administração colonial.'],
    ['História', 'Qual era a função de uma carta de alforria?', ['Formalizar a liberdade de pessoa escravizada.', 'Distribuir terras aos donatários.', 'Cobrar impostos de navegadores.', 'Declarar guerra a outro reino.'], 'A alforria registrava a libertação da pessoa.'],
    ['Geografia', 'Que fenômeno causa o avanço e o recuo regular da água nas margens de um estuário costeiro?', ['Marés', 'Eclipses', 'Vulcanismo', 'Avalanches'], 'A atração da Lua e do Sol gera as marés.'],
    ['Geografia', 'Em que hemisfério está Portugal em relação ao meridiano de Greenwich?', ['Ocidental', 'Oriental', 'Somente no Hemisfério Sul', 'Exatamente sobre o meridiano'], 'Portugal fica a oeste do meridiano de referência.'],
    ['Geografia', 'Que nome recebe a área costeira onde um rio encontra a água do mar?', ['Estuário', 'Divisor de águas', 'Aquífero', 'Nascente'], 'No estuário, água doce e salgada se misturam.']
  ],
  p4: [
    ['Matemática', 'Um bilhete custa ¥800 e recebe 15% de desconto. Qual o novo preço?', ['¥680', '¥120', '¥720', '¥650'], '15% de 800 é 120; 800 − 120 = 680.'],
    ['Matemática', 'Um mapa usa escala 1:50.000. Quanto são 4 cm no mundo real?', ['2 km', '200 m', '20 km', '500 m'], '4 × 50.000 cm = 200.000 cm = 2 km.'],
    ['Matemática', 'Qual é a média de 12, 15, 18 e 19?', ['16', '15', '17', '18'], 'A soma é 64. Dividida por 4, dá 16.'],
    ['Matemática', 'Qual é a mediana de 2, 5, 6, 9 e 13?', ['6', '5', '7', '9'], 'O valor central da lista ordenada é 6.'],
    ['Matemática', 'De 10 fichas, 3 são roxas. Qual a chance de tirar uma roxa?', ['30%', '3%', '33%', '70%'], 'São 3 resultados possíveis em 10: 30%.'],
    ['Matemática', 'Quais valores resolvem x + y = 9 e x − y = 3?', ['x = 6 e y = 3', 'x = 3 e y = 6', 'x = 9 e y = 3', 'x = 5 e y = 4'], 'Some as equações: 2x = 12; y = 3.'],
    ['Matemática', 'Uma caixa mede 5 cm × 4 cm × 3 cm. Qual é seu volume?', ['60 cm³', '12 cm³', '47 cm³', '20 cm³'], 'Volume = 5 × 4 × 3 = 60 cm³.'],
    ['Matemática', 'Qual é a área de um trapézio com bases 12 e 8 e altura 5?', ['50', '100', '20', '40'], 'Área = (12 + 8) × 5 ÷ 2 = 50.'],
    ['Matemática', 'Num triângulo, dois ângulos medem 38° e 67°. Quanto mede o terceiro?', ['75°', '105°', '85°', '72°'], 'A soma interna é 180°; 180° − 105° = 75°.'],
    ['Matemática', 'Qual fração corresponde ao decimal 0,125?', ['1/8', '1/4', '1/5', '1/10'], '0,125 = 125/1000 = 1/8.'],
    ['Matemática', 'Como escrever 0,00042 em notação científica?', ['4,2 × 10⁻⁴', '4,2 × 10⁻³', '4,2 × 10⁴', '42 × 10⁻⁴'], 'A vírgula desloca quatro casas até 4,2.'],
    ['Matemática', 'Qual é o valor de √144 − √49?', ['5', '7', '12', '19'], 'As raízes são 12 e 7; 12 − 7 = 5.']
  ],
  p5: [
    ['Ciências', 'Qual elemento químico é representado por O na tabela periódica?', ['Oxigênio', 'Ouro', 'Ósmio', 'Hidrogênio'], 'O é o símbolo do oxigênio.'],
    ['Ciências', 'Em uma cadeia alimentar ártica, algas realizam qual papel?', ['Produtores', 'Consumidores primários', 'Consumidores secundários', 'Decompositores'], 'As algas produzem matéria orgânica com a luz.'],
    ['Ciências', 'O gelo seco vira gás sem passar pelo líquido. Que processo é esse?', ['Sublimação', 'Fusão', 'Evaporação', 'Condensação'], 'Sublimação é a passagem direta de sólido para gás.'],
    ['Ciências', 'Qual órgão bombeia sangue pelo corpo humano?', ['Coração', 'Pulmão', 'Fígado', 'Rim'], 'O coração impulsiona o sangue pelos vasos.'],
    ['Ciências', 'Em que estrutura do pulmão ocorrem as trocas gasosas?', ['Alvéolos', 'Artérias do coração', 'Cordas vocais', 'Traqueia'], 'Os alvéolos trocam gases com os capilares.'],
    ['Ciências', 'Qual situação representa reprodução assexuada?', ['Uma bactéria se divide em duas.', 'Um óvulo é fecundado.', 'Dois animais cruzam.', 'Gametas diferentes se unem.'], 'A divisão ocorre sem união de gametas.'],
    ['Ciências', 'Que tipo de energia aumenta quando um trenó ganha velocidade?', ['Cinética', 'Química', 'Nuclear', 'Potencial gravitacional'], 'A energia cinética depende do movimento.'],
    ['Ciências', 'O que explica as estações do ano na Terra?', ['Inclinação do eixo e translação', 'Somente a rotação da Terra', 'Distância entre Terra e Lua', 'Mudanças no tamanho do Sol'], 'A inclinação muda a incidência solar ao longo da órbita.'],
    ['Geografia', 'Qual forma de gelo se origina do congelamento da água do oceano?', ['Gelo marinho', 'Geleira de montanha', 'Manto de gelo continental', 'Geada'], 'O gelo marinho se forma na superfície do mar.'],
    ['Geografia', 'Que nome recebe o solo que permanece congelado por anos?', ['Permafrost', 'Turfa tropical', 'Manguezal', 'Terra roxa'], 'Permafrost fica congelado por pelo menos dois anos.'],
    ['Geografia', 'O que é a tundra ártica?', ['Vegetação baixa adaptada ao frio.', 'Floresta tropical úmida.', 'Savana de clima quente.', 'Bosque de árvores muito altas.'], 'O frio favorece vegetação rasteira.'],
    ['Geografia', 'Comparada à água escura, a neve clara reflete a luz solar:', ['Em maior proporção', 'Em menor proporção', 'Na mesma proporção', 'Apenas durante a noite'], 'A neve tem alto poder de reflexão, ou albedo.'],
    ['Geografia', 'Que nome se dá ao período em que o Sol não nasce nas regiões polares?', ['Noite polar', 'Sol da meia-noite', 'Eclipse lunar', 'Equinócio'], 'Na noite polar o Sol fica abaixo do horizonte.'],
    ['História', 'Qual Constituição brasileira instituiu o federalismo após a Proclamação da República?', ['1891', '1824', '1888', '1988'], 'A Constituição de 1891 instituiu a federação republicana.'],
    ['História', 'Qual lei aboliu legalmente a escravidão no Brasil em 1888?', ['Lei Áurea', 'Lei do Ventre Livre', 'Lei de Terras', 'Lei dos Sexagenários'], 'A Lei Áurea extinguiu juridicamente a escravidão.'],
    ['História', 'Que setor impulsionou a primeira Revolução Industrial na Inglaterra?', ['Indústria têxtil', 'Indústria espacial', 'Fabricação de aviões', 'Produção de computadores'], 'Fiação e tecelagem foram mecanizadas cedo.'],
    ['História', 'Qual lema é associado à Revolução Francesa?', ['Liberdade, igualdade e fraternidade', 'Paz, ordem e progresso', 'Pão, terra e paz', 'Tudo para o Estado'], 'O lema expressa ideais revolucionários franceses.'],
    ['Português', 'Em “A expedição ficou em silêncio”, o verbo está no:', ['Pretérito perfeito', 'Presente', 'Futuro do presente', 'Pretérito imperfeito'], 'Ficou é uma forma do pretérito perfeito do verbo ficar.'],
    ['Português', 'Qual palavra tem sentido contrário a “escasso”?', ['Abundante', 'Pequeno', 'Raro', 'Insuficiente'], 'Abundante indica grande quantidade.'],
    ['Português', 'Em “O vento sussurrava”, qual figura de linguagem aparece?', ['Personificação', 'Eufemismo', 'Antítese', 'Pleonasmo'], 'Sussurrar é ação humana atribuída ao vento.'],
    ['Inglês', 'Complete: “My gloves are warm, but ___ are warmer.”', ['yours', 'your', 'you', 'yourself'], 'Yours substitui “your gloves”.'],
    ['Inglês', 'In “It might snow tomorrow”, “might” indicates:', ['Possibilidade', 'Obrigação', 'Certeza', 'Proibição'], 'Might significa “talvez” nesse contexto.'],
    ['Matemática', 'A temperatura caiu de −4 °C para −13 °C. Qual foi a queda?', ['9 °C', '17 °C', '4 °C', '13 °C'], 'De −4 até −13 há uma diferença de 9 graus.'],
    ['Matemática', 'Cinco mapas custam R$ 30. Quanto custam oito ao mesmo preço?', ['R$ 48', 'R$ 38', 'R$ 40', 'R$ 60'], 'Cada mapa custa R$ 6. Oito custam R$ 48.']
  ]
};

// Questões originais para o Ensino Médio, na ordem matéria, enunciado, alternativas e comentário.
// O gabarito de cada linha é a primeira alternativa; o jogo embaralha as opções ao formar a rodada.
const NOVAS_DIFICEIS = {
  p1: [
    ['Português','Em “Li o artigo a que você se referiu”, por que há a preposição “a”?',['A regência de “referir-se” exige “a”.','O verbo “ler” exige a preposição “a”.','O substantivo “artigo” exige “a”.','O pronome “você” exige “a”.'],'Quem se refere, refere-se a algo.'],
    ['Português','Em “Ainda que chova, sairemos”, a primeira oração indica:',['concessão','causa','finalidade','proporção'],'A chuva é um obstáculo que não impede a saída.'],
    ['Português','Em “Dirigiu-se à escola”, por que ocorre crase?',['Preposição “a” mais artigo “a”.','Dois artigos femininos juntos.','Preposição “de” mais artigo “a”.','Apenas pela presença de um verbo.'],'“Dirigir-se” pede “a”, e “escola” admite o artigo “a”.'],
    ['Português','Em “O livro foi lido pelo grupo”, qual é o agente da passiva?',['pelo grupo','O livro','foi','lido'],'O grupo pratica a ação de ler.'],
    ['Português','Em “A plateia aplaudia enquanto eu lia Machado de Assis”, que figura há em “lia Machado de Assis”?',['Metonímia','Hipérbole','Eufemismo','Paradoxo'],'O nome do autor substitui o nome de sua obra.'],
    ['Literatura','Que característica é recorrente na poesia do Arcadismo?',['Idealização da vida no campo','Experimentação com colagens urbanas','Descrição de fábricas e máquinas','Rejeição dos modelos clássicos'],'A vida pastoril é idealizada em muitos poemas árcades.'],
    ['Literatura','Qual associação entre obra e movimento está correta?',['Iracema — Romantismo','O Cortiço — Arcadismo','Os Lusíadas — Naturalismo','Macunaíma — Barroco'],'Iracema pertence à prosa indianista do Romantismo brasileiro.'],
    ['Literatura','Que recurso reforça a musicalidade na poesia simbolista?',['Aliteração','Enumeração de datas','Descrição científica','Linguagem jurídica'],'Repetir sons consonantais ajuda a criar ritmo e efeitos sonoros.'],
    ['English','Complete: “By the time we arrived, the film ___.”',['had started','will start','has started','starts'],'O past perfect indica ação anterior a outro momento no passado.'],
    ['English','Complete: “If I had studied, I ___ the test.”',['would have passed','will pass','would has passed','had passed'],'Third conditional: if + past perfect; would have + particípio.'],
    ['English','In “Despite the delay, we arrived on time”, “despite” introduces:',['a contrast','a cause','a sequence','a purpose'],'Apesar do atraso, a chegada foi pontual: há contraste.'],
    ['English','Choose the passive form of “They built the bridge in 1980.”',['The bridge was built in 1980.','The bridge has built in 1980.','The bridge builds in 1980.','The bridge was building in 1980.'],'A voz passiva no passado usa was/were + particípio.']
  ],
  p2: [
    ['História','O excedente agrícola no Egito Antigo favorecia a existência de:',['artesãos e escribas especializados','aldeias sem divisão de trabalho','grupos sem estoques coletivos','uma economia só de caça e coleta'],'Com sobras de alimentos, parte da população podia exercer outros ofícios.'],
    ['História','Que função dos escribas ajudava a administração egípcia?',['Registrar tributos e colheitas','Comandar campanhas militares','Nomear os faraós','Julgar todas as disputas religiosas'],'A escrita registrava impostos, estoques e decisões administrativas.'],
    ['História','Na sociedade egípcia antiga, a mumificação expressava a crença:',['na vida após a morte','na abolição dos ritos fúnebres','no culto a um único faraó vivo','na rejeição da vida espiritual'],'Preservar o corpo fazia parte dos ritos ligados à vida após a morte.'],
    ['História','O Egito conquistado por Alexandre passou depois ao controle de qual dinastia?',['Ptolemaica','Abássida','Capetíngia','Bourbon'],'Os Ptolomeus governaram o Egito após a fragmentação do império de Alexandre.'],
    ['História','O calendário solar egípcio ajudava sobretudo a:',['organizar ciclos agrícolas','determinar a longitude exata','acompanhar apenas as fases da Lua','prever erupções vulcânicas'],'Marcar o ano facilitava planejar o plantio e a colheita.'],
    ['Geografia','Por que o delta do Nilo se alarga junto ao Mediterrâneo?',['O rio perde velocidade e deposita sedimentos.','O vento remove toda a areia da foz.','A maré escava um cânion.','O rio ganha declividade perto da foz.'],'A deposição dos sedimentos forma planícies e braços na foz.'],
    ['Geografia','O Canal de Suez liga quais corpos d’água?',['Mediterrâneo e Mar Vermelho','Mar Negro e Mar Cáspio','Golfo Pérsico e Mar Cáspio','Mar Vermelho e Mar Negro'],'A ligação encurta a navegação entre a Europa e a Ásia.'],
    ['Geografia','No Egito, por que a população se concentra no vale e no delta do Nilo?',['Oferta de água e solos agrícolas','Ocorrência de geleiras','Predomínio de solo vulcânico','Ausência de áreas desérticas'],'O rio sustenta a agricultura e o abastecimento nas áreas mais povoadas.'],
    ['Geografia','Em áreas áridas irrigadas com pouca drenagem, qual problema pode aumentar?',['Salinização do solo','Degelo do permafrost','Expansão de turfeiras','Formação de fiordes'],'Ao evaporar, a água de irrigação deixa sais acumulados no solo.'],
    ['Ciências','Por que a água perdida por evaporação não carrega a maior parte dos sais dissolvidos?',['Os sais dissolvidos não evaporam como a água.','A água se transforma em sais.','Os sais evaporam antes da água.','O sal impede qualquer mudança de estado.'],'A evaporação leva água ao ar; a maior parte dos sais fica no solo.'],
    ['Física','Uma pedra de 600 kg pressiona uma base de 2 m². Com g = 10 m/s², qual a pressão?',['3.000 Pa','300 Pa','6.000 Pa','12.000 Pa'],'Pressão = peso/área = (600 × 10)/2 = 3.000 Pa.'],
    ['Matemática','Uma pirâmide tem área da base de 300 m² e altura de 18 m. Qual é seu volume?',['1.800 m³','5.400 m³','900 m³','318 m³'],'V = área da base × altura ÷ 3 = 300 × 18 ÷ 3.']
  ],
  p3: [
    ['História','O Tratado de Tordesilhas organizava a disputa territorial entre:',['Portugal e Castela','França e Inglaterra','Veneza e Gênova','Portugal e Países Baixos'],'O tratado fixava uma linha para dividir áreas de expansão no Atlântico.'],
    ['História','A circulação marítima portuguesa rumo à Índia em 1498 contornou qual região?',['O sul da África','O norte do Canadá','O sul da América','O norte da Sibéria'],'A rota ao Índico contornou a África pelo Cabo da Boa Esperança.'],
    ['História','Na expansão portuguesa, uma feitoria era principalmente:',['um posto de comércio','uma universidade náutica','uma propriedade agrícola familiar','um parlamento local'],'Feitorias apoiavam as trocas e o armazenamento de mercadorias.'],
    ['História','Que relação ligava o açúcar colonial ao comércio atlântico?',['Plantations escravistas produziam para exportar.','A produção era apenas de subsistência.','Os engenhos usavam só trabalho assalariado.','A cana era cultivada só para o mercado local.'],'Os engenhos integravam produção escravista e exportação.'],
    ['História','Por que a corte portuguesa se transferiu para o Brasil em 1807–1808?',['Para escapar da invasão napoleônica.','Para iniciar a Revolução dos Cravos.','Para proclamar a República do Brasil.','Para combater a Guerra do Paraguai.'],'A invasão francesa levou a corte portuguesa a partir para o Rio de Janeiro.'],
    ['História','Em 1815, qual foi a mudança de status político do Brasil dentro da monarquia portuguesa?',['Foi elevado a reino.','Tornou-se uma república.','Foi reconhecido como império independente.','Passou ao controle da Espanha.'],'Em 1815 foi criado o Reino Unido de Portugal, Brasil e Algarves.'],
    ['História','A Revolução Liberal do Porto de 1820 pressionou D. João VI a:',['voltar a Portugal','instalar a corte em Angola','abdicar em favor de D. Pedro II','restaurar as capitanias hereditárias'],'O movimento exigia uma Constituição e o retorno do rei a Portugal.'],
    ['História','Durante a União Ibérica (1580–1640), Portugal e Espanha:',['tiveram o mesmo monarca','aboliram as duas coroas','romperam todo comércio colonial','unificaram todas as leis locais'],'Os dois reinos mantinham instituições próprias, mesmo com um monarca em comum.'],
    ['História','O mercantilismo valorizava uma balança comercial com:',['mais exportações do que importações','mais importações do que exportações','proibição de toda exportação','fim de todos os impostos aduaneiros'],'O saldo comercial favorável era visto como fonte de riqueza.'],
    ['Geografia','No clima mediterrâneo, como costuma ser o verão em Lisboa?',['Quente e seco','Frio e úmido','Chuvoso todo dia','Seco com neve intensa'],'O clima mediterrâneo tem verões secos e invernos mais chuvosos.'],
    ['Geografia','O estuário do Tejo em Lisboa se caracteriza pelo encontro entre:',['água fluvial e água do mar','dois rios no interior','uma geleira e o mar','um lago e um manto de lava'],'Num estuário, a água do rio se mistura à água salgada sob influência das marés.'],
    ['Geografia','Um mapa na escala 1:250.000 mostra 4 cm entre dois locais. Qual a distância real?',['10 km','1 km','25 km','100 km'],'Cada centímetro representa 2,5 km. Quatro centímetros representam 10 km.']
  ],
  p4: [
    ['Matemática','Qual é a raiz positiva de x² − 3x − 10 = 0?',['5','2','3','10'],'A fatoração (x − 5)(x + 2) dá raízes 5 e −2.'],
    ['Matemática','Qual é o valor mínimo de f(x) = x² − 6x + 11?',['2','3','−2','11'],'f(x) = (x − 3)² + 2; o mínimo é 2, em x = 3.'],
    ['Matemática','Uma função afim passa por (0, 3) e (2, 7). Qual é a sua lei?',['f(x) = 2x + 3','f(x) = 3x + 2','f(x) = 4x + 3','f(x) = 2x + 7'],'O coeficiente angular é (7 − 3)/(2 − 0) = 2; f(0) = 3.'],
    ['Matemática','Na P.G. (3, 6, 12, ...), qual é o quinto termo?',['48','24','36','96'],'Cada termo é o anterior vezes 2; 3 × 2⁴ = 48.'],
    ['Matemática','Se 3^(x + 1) = 81, quanto vale x?',['3','4','2','5'],'Como 81 = 3⁴, temos x + 1 = 4.'],
    ['Matemática','Duas moedas justas são lançadas. Qual a chance de sair exatamente uma cara?',['1/2','1/4','3/4','1'],'Cara-coroa e coroa-cara são 2 dos 4 casos equiprováveis.'],
    ['Matemática','De 6 estudantes, de quantas maneiras se escolhe uma dupla sem cargos?',['15','12','30','36'],'6 × 5 ÷ 2 = 15, pois a ordem da dupla não importa.'],
    ['Matemática','Qual é a distância entre os pontos (1, 2) e (4, 6)?',['5','7','6','25'],'A distância é √(3² + 4²) = 5.'],
    ['Matemática','Qual é o comprimento de um arco de 60° em um círculo de raio 6 cm?',['2π cm','π cm','6π cm','12π cm'],'O arco é 1/6 da circunferência de comprimento 12π cm.'],
    ['Matemática','Um cone tem raio 3 cm e altura 8 cm. Qual é seu volume?',['24π cm³','72π cm³','12π cm³','36π cm³'],'V = πr²h/3 = π × 9 × 8/3.'],
    ['Matemática','Se x + y = 11 e x − y = 3, qual é o produto xy?',['28','21','32','40'],'Somando as equações, x = 7. Logo y = 4 e xy = 28.'],
    ['Matemática','Em uma pirâmide, todas as medidas dobram. O volume passa a ser:',['8 vezes o original','4 vezes o original','2 vezes o original','16 vezes o original'],'O volume varia com o cubo do fator linear: 2³ = 8.']
  ],
  p5: [
    ['Física','Qual a energia cinética de um corpo de 2 kg a 6 m/s?',['36 J','12 J','18 J','72 J'],'E = mv²/2 = 2 × 36/2.'],
    ['Física','Um resistor de 4 Ω é ligado a 12 V. Qual é a corrente?',['3 A','48 A','0,33 A','8 A'],'Pela lei de Ohm, i = U/R = 12/4.'],
    ['Física','Uma onda de 5 Hz tem comprimento de 4 m. Qual a velocidade?',['20 m/s','1,25 m/s','9 m/s','0,8 m/s'],'A velocidade da onda é v = f × λ = 5 × 4.'],
    ['Física','Um bloco flutua em repouso sobre a água. Como o empuxo se compara ao peso?',['É igual ao peso.','É maior que o peso.','É menor que o peso.','É sempre nulo.'],'Em equilíbrio, as duas forças têm módulos iguais e sentidos opostos.'],
    ['Química','O isótopo carbono-14 tem número atômico 6. Quantos nêutrons possui?',['8','6','14','20'],'Número de nêutrons = número de massa menos número atômico: 14 − 6.'],
    ['Química','Uma solução tem 0,5 mol de soluto em 2 L. Qual é a concentração em mol/L?',['0,25 mol/L','1 mol/L','2,5 mol/L','4 mol/L'],'A concentração molar é n/V = 0,5/2.'],
    ['Química','Em uma ligação iônica típica, o que mantém os íons unidos?',['Atração eletrostática','Partilha de pares eletrônicos','Repulsão entre cargas iguais','Interação entre núcleos neutros'],'Íons de cargas opostas se atraem.'],
    ['Química','Qual é o número de oxidação do enxofre em SO₄²⁻?',['+6','+4','−2','+8'],'Os quatro oxigênios somam −8; para chegar a −2, o enxofre vale +6.'],
    ['Biologia','Em qual etapa da meiose normalmente ocorre o crossing-over?',['Prófase I','Metáfase II','Anáfase II','Telófase I'],'Cromossomos homólogos emparelhados trocam trechos durante a prófase I.'],
    ['Biologia','Em Aa × Aa, com dominância completa, qual a chance de nascer um aa?',['25%','0%','50%','75%'],'As combinações são AA, Aa, Aa e aa; só uma delas é aa.'],
    ['Biologia','Na seleção natural, o que muda ao longo das gerações?',['A frequência de características herdáveis','A necessidade de todos os indivíduos mudarem','A existência de mutações dirigidas pelo ambiente','A herança garantida de caracteres adquiridos'],'A reprodução diferencial altera a frequência de características herdáveis.'],
    ['Biologia','Uma cadeia alimentar começa com algas → crustáceos → peixes. Quem é consumidor primário?',['Os crustáceos','As algas','Os peixes','Todos os três grupos'],'Os crustáceos se alimentam dos produtores, que são as algas.'],
    ['Geografia','Se a cobertura de gelo diminui, o que acontece com o albedo na área oceânica exposta?',['Diminui','Aumenta','Passa a ser 100%','Não se altera'],'A água escura reflete menos radiação solar do que o gelo claro.'],
    ['Geografia','No verão do hemisfério norte, o que explica o Sol da meia-noite nas altas latitudes?',['Inclinação do eixo terrestre','Maior distância entre Lua e Terra','Rotação mais rápida da Terra','Aumento da atividade solar'],'A inclinação mantém a região polar voltada para o Sol nesse período.'],
    ['Geografia','Qual tipo de limite de placas costuma formar dorsais oceânicas?',['Divergente','Convergente continental','Transformante','Nenhum: as dorsais só surgem por erosão'],'Placas se afastam e nova crosta se forma a partir de magma.'],
    ['História','Qual mudança da Revolução Industrial está ligada ao sistema fabril?',['Concentração do trabalho e das máquinas','Fim da produção mecanizada','Retorno geral às oficinas domésticas','Substituição do trabalho assalariado pela servidão'],'O sistema fabril reuniu máquinas e trabalhadores num mesmo espaço.'],
    ['História','Qual evento de 1989 marcou a crise da divisão da Europa na Guerra Fria?',['Queda do Muro de Berlim','Criação da OTAN','Fundação da ONU','Início do Plano Marshall'],'A abertura do muro foi um marco da reunificação alemã.'],
    ['História','No Brasil, o AI-5 de 1968 é associado a:',['Endurecimento da ditadura militar','Primeira eleição presidencial direta','Fim imediato da censura','Anistia irrestrita no mesmo ano'],'O ato ampliou os poderes do Executivo e a repressão política.'],
    ['Filosofia','Na Alegoria da Caverna de Platão, as sombras representam principalmente:',['Aparências tomadas como realidade','O conhecimento científico completo','A justiça da cidade ideal','As ideias já conhecidas pelos prisioneiros'],'A alegoria distingue conhecer as aparências e investigar sua origem.'],
    ['Filosofia','Qual formulação é associada à ética de Kant?',['Agir por princípios que possam valer para todos.','Agir apenas pelo prazer imediato.','Julgar só pelo lucro obtido.','Obedecer a qualquer costume local.'],'A moral kantiana testa se a máxima pode ser universalizada.'],
    ['Sociologia','Para Durkheim, um fato social se caracteriza por ser:',['Exterior ao indivíduo e coercitivo','Apenas uma escolha biológica','Sempre contrário à lei escrita','Necessariamente uma ação isolada'],'Normas são coletivas, anteriores ao indivíduo e exercem pressão sobre ele.'],
    ['Literatura','Qual evento é um marco do Modernismo no Brasil?',['Semana de Arte Moderna de 1922','Proclamação da República','Publicação de Os Lusíadas','Chegada da corte portuguesa em 1808'],'A semana de 1922 reuniu experimentações e contestou padrões artísticos.'],
    ['Matemática','Uma peça de R$ 200 sobe 20% e depois cai 20%. Qual é o preço final?',['R$ 192','R$ 200','R$ 196','R$ 208'],'200 × 1,20 × 0,80 = 192. As porcentagens usam bases diferentes.'],
    ['Matemática','Três valores são 2, três são 5 e quatro são 8. Qual é a mediana dos dez valores?',['5','5,4','3','8'],'A mediana é a média do 5º e 6º valores: os dois são 5.']
  ]
};

const QB_EXPANSAO={};
for(const fase of ['p1','p2','p3','p4','p5']){
    QB_EXPANSAO[fase]=[
        ['facil',NOVAS_FACEIS],['medio',NOVAS_MEDIAS],['dificil',NOVAS_DIFICEIS]
    ].flatMap(([d,pack])=>pack[fase].map(([s,q,o,e])=>({s,q,o,a:0,e,d})));
}

// Reserva adicional para não travar a ordem em conjuntos fixos.
const QB_RESERVA={
  p1:[
    {"s":"Português","q":"Qual palavra está no plural: anel, funil, papéis ou caracol?","o":["Papéis","Anel","Funil","Caracol"],"a":0,"e":"Papéis é o plural de papel.","d":"facil"},
    {"s":"Português","q":"Em «A gata curiosa abriu a caixa», qual palavra indica uma característica da gata?","o":["Curiosa","Caixa","Abriu","Gata"],"a":0,"e":"Curiosa é o adjetivo que caracteriza a gata.","d":"facil"},
    {"s":"Inglês","q":"O que «under the table» quer dizer?","o":["Debaixo da mesa","Ao lado da mesa","Em cima da mesa","Longe da mesa"],"a":0,"e":"Under indica uma posição abaixo de algo.","d":"facil"},
    {"s":"Inglês","q":"Qual palavra completa «Two cats ___ sleeping»?","o":["Are","Is","Am","Be"],"a":0,"e":"O sujeito plural, two cats, pede are.","d":"facil"},
    {"s":"Português","q":"Em «O bilhete foi encontrado pelo vizinho», qual termo exerce a função de agente da passiva?","o":["Pelo vizinho","O bilhete","Foi encontrado","Encontrado"],"a":0,"e":"O vizinho pratica a ação na construção passiva.","d":"medio"},
    {"s":"Português","q":"Em «Se você estudar, terá mais confiança», a primeira oração expressa qual ideia?","o":["Condição","Conclusão","Comparação","Consequência"],"a":0,"e":"A confiança é apresentada como resultado sob a condição de estudar.","d":"medio"},
    {"s":"Inglês","q":"Choose the correct past form: «We ___ the museum yesterday.»","o":["Visited","Visit","Visiting","Have visit"],"a":0,"e":"Yesterday situa a ação no passado; visited é o simple past.","d":"medio"},
    {"s":"Inglês","q":"Complete: «This box is ___ than that one.»","o":["Heavier","Heaviest","More heavy than","As heavy"],"a":0,"e":"Heavier é o comparativo de heavy antes de than.","d":"medio"},
    {"s":"Literatura","q":"Em um conto narrado por «eu», o leitor recebe os fatos filtrados por qual perspectiva?","o":["A do narrador-personagem","A de um narrador externo necessariamente onisciente","A do leitor em segunda pessoa","A de cada personagem por igual"],"a":0,"e":"O narrador-personagem narra a partir do próprio ponto de vista.","d":"dificil"},
    {"s":"Português","q":"Em «Os alunos de que falei chegaram», qual termo exige a preposição «de»?","o":["O verbo falar","O substantivo alunos","O verbo chegar","O artigo os"],"a":0,"e":"Na ideia de falar sobre alguém, constrói-se falar de alguém.","d":"dificil"},
    {"s":"Inglês","q":"Complete: «The report ___ by Friday if the team finishes on time.»","o":["Will be sent","Will send","Sent","Has sending"],"a":0,"e":"A voz passiva no futuro usa will be + particípio.","d":"dificil"},
    {"s":"Literatura","q":"A frase «O inverno abraçou a cidade» atribui uma ação humana ao inverno. Que recurso é esse?","o":["Personificação","Eufemismo","Onomatopeia","Pleonasmo"],"a":0,"e":"Personificação atribui traços humanos a algo não humano.","d":"dificil"}
  ],
  p2:[
    {"s":"Geografia","q":"Em um mapa convencional com o norte em cima, onde fica o oeste?","o":["À esquerda","À direita","Em cima","Embaixo"],"a":0,"e":"O oeste aparece à esquerda de quem olha o mapa.","d":"facil"},
    {"s":"História","q":"Que material era feito de uma planta e usado para escrever no Egito Antigo?","o":["Papiro","Plástico","Porcelana","Vidro"],"a":0,"e":"Os egípcios fabricavam lâminas de escrita com a planta do papiro.","d":"facil"},
    {"s":"Ciências","q":"As plantas do vale do Nilo obtêm energia para a fotossíntese principalmente de quê?","o":["Da luz do Sol","Do vento","Da argila","Da gravidade"],"a":0,"e":"A fotossíntese usa a energia da luz.","d":"facil"},
    {"s":"Geografia","q":"Como se chama uma área fértil com água cercada por deserto?","o":["Oásis","Estuário","Geleira","Arquipélago"],"a":0,"e":"O oásis tem água disponível e pode sustentar vegetação.","d":"facil"},
    {"s":"Ciências","q":"O que acontece com a água líquida de uma poça que seca ao sol?","o":["Parte passa ao estado gasoso","Parte vira sal","Parte vira gelo","Parte se transforma em areia"],"a":0,"e":"Secar é perder água pela evaporação.","d":"facil"},
    {"s":"História","q":"No Egito Antigo, quem registrava documentos e contas usando a escrita?","o":["Escribas","Remadores","Pescadores","Criadores de gado"],"a":0,"e":"Os escribas eram treinados para ler e escrever.","d":"facil"},
    {"s":"Geografia","q":"Por que cidades na margem do Nilo tendem a se concentrar numa faixa estreita?","o":["A água favorece agricultura e abastecimento","As montanhas impedem todo cultivo no país","O rio corta uma floresta tropical contínua","A costa mediterrânea não é habitada"],"a":0,"e":"A faixa irrigada contrasta com extensas áreas desérticas.","d":"medio"},
    {"s":"História","q":"Qual vantagem o registro escrito de tributos oferecia ao governo egípcio?","o":["Acompanhar estoques e pagamentos","Impedir periodicamente as cheias","Dispensar toda autoridade local","Substituir a produção agrícola"],"a":0,"e":"Registros escritos ajudam a administrar recursos e obrigações.","d":"medio"},
    {"s":"Ciências","q":"Por que objetos escuros ao sol costumam aquecer mais que objetos claros equivalentes?","o":["Absorvem mais radiação incidente","Produzem calor sem energia","Impedem toda troca de calor com o ar","Refletem toda a luz recebida"],"a":0,"e":"Corpos escuros geralmente refletem menos e absorvem mais radiação.","d":"medio"},
    {"s":"Geografia","q":"Qual termo indica a quantidade de vapor de água em relação ao máximo possível naquela temperatura?","o":["Umidade relativa","Pressão atmosférica","Altitude","Amplitude térmica"],"a":0,"e":"A umidade relativa expressa essa razão, em porcentagem.","d":"medio"},
    {"s":"História","q":"Que relação ajuda a explicar o poder do Estado no Egito antigo?","o":["Gestão de excedentes e organização do trabalho coletivo","Fim da cobrança de tributos após o surgimento da escrita","Independência política completa de cada aldeia","Abandono da agricultura em favor da caça"],"a":0,"e":"Controlar recursos e mobilizar trabalho ampliava o poder estatal.","d":"dificil"},
    {"s":"Geografia","q":"O que um mapa com escala 1:500.000 representa em 1 cm?","o":["5 km","500 m","50 km","0,5 km"],"a":0,"e":"500.000 cm = 5.000 m = 5 km.","d":"dificil"},
    {"s":"Química","q":"Qual processo explica o depósito de sais quando a água de irrigação evapora repetidamente?","o":["Os sais dissolvidos permanecem no solo e se acumulam.","Os sais evaporam antes da água.","A água vira sal em contato com o ar.","O sal se transforma em gás pelo calor comum."],"a":0,"e":"A evaporação remove a água e deixa os sais não voláteis.","d":"dificil"},
    {"s":"História","q":"Por que a Pedra de Roseta ajudou na leitura dos hieróglifos?","o":["O texto podia ser comparado com versões em grego e em demótico.","Cada símbolo representava exclusivamente um número.","Ela continha um dicionário em português.","O material da pedra revelava o som das palavras."],"a":0,"e":"A comparação de versões do mesmo decreto facilitou o trabalho.","d":"dificil"}
  ],
  p3:[
    {"s":"Geografia","q":"Qual país compartilha a Península Ibérica com Portugal?","o":["Espanha","Suécia","Irlanda","Grécia"],"a":0,"e":"Portugal e Espanha ocupam a maior parte da Península Ibérica.","d":"facil"},
    {"s":"História","q":"Que instrumento foi usado para indicar a direção nas navegações portuguesas?","o":["Bússola","Termômetro","Balança","Ampulheta"],"a":0,"e":"A agulha da bússola indica uma direção magnética de referência.","d":"facil"},
    {"s":"Geografia","q":"Quem sai de Lisboa e cruza diretamente o oceano rumo ao litoral brasileiro atravessa qual oceano?","o":["Atlântico","Pacífico","Índico","Ártico"],"a":0,"e":"O Atlântico separa a Europa ocidental da América do Sul.","d":"facil"},
    {"s":"História","q":"Qual recurso a Coroa portuguesa explorou no início da colonização para extrair corante vermelho?","o":["Pau-brasil","Carvão mineral","Borracha","Milho"],"a":0,"e":"Da madeira do pau-brasil se extraía corante avermelhado.","d":"facil"},
    {"s":"Geografia","q":"Se uma ilha é cercada de água por todos os lados, o que distingue uma península?","o":["Ela ainda se liga a uma porção de terra","Ela não tem litoral","Ela é sempre circular","Ela sempre tem um vulcão"],"a":0,"e":"A península é cercada de água em boa parte, mas permanece ligada a terra.","d":"facil"},
    {"s":"História","q":"Que fonte de energia movia as caravelas portuguesas no mar?","o":["O vento","O vapor de caldeira","A gasolina","A eletricidade"],"a":0,"e":"As velas aproveitavam a força do vento.","d":"facil"},
    {"s":"História","q":"Qual era a função de uma feitoria portuguesa no comércio marítimo?","o":["Servir de posto comercial e apoio à navegação","Transformar automaticamente a região em reino independente","Proibir toda troca de mercadorias","Substituir todos os portos europeus"],"a":0,"e":"Feitorias apoiavam armazenamento, negociação e circulação de bens.","d":"medio"},
    {"s":"Geografia","q":"Qual é uma consequência frequente de correntes oceânicas quentes sobre áreas costeiras próximas?","o":["Amenizam o frio da costa","Impedem a formação de qualquer nuvem","Eliminam as marés","Fazem o oceano subir continuamente"],"a":0,"e":"Correntes transportam calor e podem moderar temperaturas costeiras.","d":"medio"},
    {"s":"História","q":"O que significa dizer que a cana colonial se organizava para exportação?","o":["Boa parte do açúcar era produzida para mercados externos","Todo o consumo de açúcar era local","As fazendas não buscavam lucro","A produção não envolvia circulação comercial"],"a":0,"e":"A produção açucareira atendia à demanda de mercados externos.","d":"medio"},
    {"s":"Geografia","q":"Qual conceito mede quantos habitantes existem, em média, por km²?","o":["Densidade demográfica","Crescimento vegetativo","Saldo migratório","Taxa de natalidade"],"a":0,"e":"Densidade demográfica é população dividida pela área.","d":"medio"},
    {"s":"História","q":"Qual ideia econômica se associava ao pacto colonial mercantilista?","o":["Priorizar o comércio da colônia com a metrópole","Estimular livre concorrência entre todas as metrópoles","Abolir monopólios e concessões estatais","Eliminar o uso de metais preciosos"],"a":0,"e":"O monopólio colonial favorecia os interesses econômicos da metrópole.","d":"dificil"},
    {"s":"Geografia","q":"Como se chama a faixa de transição onde a água doce de um rio se mistura com a água do mar?","o":["Estuário","Aquífero","Divisor de águas","Várzea"],"a":0,"e":"A mistura produz condições salobras típicas de muitos estuários.","d":"dificil"},
    {"s":"História","q":"No sistema colonial português, por que a produção açucareira se concentrava em latifúndios?","o":["A monocultura de exportação concentrava terras e recursos.","A produção era desenhada para pequenas propriedades familiares autônomas.","As cidades proibiam o comércio de açúcar.","A cana era cultivada exclusivamente em terra pública."],"a":0,"e":"Grandes propriedades reuniam terra, mão de obra e estrutura de produção.","d":"dificil"},
    {"s":"Física","q":"Se uma caravela percorre 48 km em 6 h, qual é a velocidade média em km/h?","o":["8","6","12","24"],"a":0,"e":"Dividir a distância pelo tempo fornece 48 ÷ 6 = 8 km/h.","d":"dificil"}
  ],
  p4:[
    {"s":"Matemática","q":"Um novelo custa 18 moedas. Quanto custam quatro novelos iguais?","o":["72","62","68","82"],"a":0,"e":"Multiplicamos 18 por 4 e obtemos 72.","d":"facil"},
    {"s":"Matemática","q":"Qual fração equivale a 3/8?","o":["6/16","6/12","9/16","3/16"],"a":0,"e":"Multiplicando numerador e denominador por 2, resulta 6/16.","d":"facil"},
    {"s":"Matemática","q":"Quanto vale 4,8 + 2,75?","o":["7,55","6,55","7,35","7,75"],"a":0,"e":"Alinhe as vírgulas: 4,80 + 2,75 = 7,55.","d":"facil"},
    {"s":"Matemática","q":"Uma caixa tem 36 moedas. Quantas são 25% do total?","o":["9","6","12","27"],"a":0,"e":"25% equivale à quarta parte: 36 ÷ 4 = 9.","d":"facil"},
    {"s":"Matemática","q":"Um triângulo tem ângulos de 35° e 65°. Qual é o terceiro?","o":["80°","70°","90°","100°"],"a":0,"e":"A soma dos ângulos internos é 180°; 180 − 100 = 80.","d":"facil"},
    {"s":"Matemática","q":"Qual o valor de x em 4(x − 2) = 3x + 7?","o":["15","−15","9","1"],"a":0,"e":"4x − 8 = 3x + 7, portanto x = 15.","d":"medio"},
    {"s":"Matemática","q":"Um círculo tem raio de 5 cm. Qual é a área do círculo?","o":["25π cm²","10π cm²","5π cm²","50π cm²"],"a":0,"e":"Área = πr² = 25π cm².","d":"medio"},
    {"s":"Matemática","q":"Um dado equilibrado é lançado. Qual a chance de sair um número maior que 4?","o":["1/3","1/2","2/3","1/6"],"a":0,"e":"Há 2 resultados favoráveis entre os 6 possíveis.","d":"medio"},
    {"s":"Matemática","q":"Qual é a mediana de 4, 12, 7, 9 e 8?","o":["8","7","9","12"],"a":0,"e":"Em ordem, 4, 7, 8, 9, 12: o valor central é 8.","d":"medio"},
    {"s":"Matemática","q":"Uma função quadrática tem raízes 2 e 6. Qual é a abscissa do vértice?","o":["4","2","6","8"],"a":0,"e":"O eixo de simetria passa pelo ponto médio das raízes.","d":"dificil"},
    {"s":"Matemática","q":"Qual é a soma dos dez primeiros termos da PA 4, 7, 10, ...?","o":["175","155","180","190"],"a":0,"e":"O décimo termo é 31; a soma é (4 + 31) × 10 ÷ 2 = 175.","d":"dificil"},
    {"s":"Matemática","q":"Qual é a solução de 3^(x+1) = 81?","o":["3","4","5","2"],"a":0,"e":"Como 81 = 3⁴, temos x + 1 = 4.","d":"dificil"},
    {"s":"Matemática","q":"Qual é o coeficiente angular da reta pelos pontos (−2, 1) e (2, 9)?","o":["2","4","1/2","−2"],"a":0,"e":"A razão entre as variações é (9 − 1)/(2 − (−2)) = 2.","d":"dificil"}
  ],
  p5:[
    {"s":"Ciências","q":"Qual órgão bombeia o sangue pelo corpo?","o":["Coração","Estômago","Pulmão","Rim"],"a":0,"e":"O coração se contrai para impulsionar o sangue.","d":"facil"},
    {"s":"Geografia","q":"Em qual hemisfério fica o Polo Norte?","o":["Norte","Sul","Oriental","Ocidental"],"a":0,"e":"O Polo Norte é a extremidade norte do eixo terrestre.","d":"facil"},
    {"s":"Ciências","q":"Como se chama a passagem da água líquida para o gelo?","o":["Solidificação","Fusão","Evaporação","Condensação"],"a":0,"e":"Solidificação é a passagem do líquido ao sólido.","d":"facil"},
    {"s":"Português","q":"Qual é o diminutivo regular de «livro»?","o":["Livrinho","Livrão","Livreiro","Livraria"],"a":0,"e":"O sufixo -inho indica diminutivo.","d":"facil"},
    {"s":"Matemática","q":"A temperatura passou de −7 °C para −2 °C. Quantos graus ela subiu?","o":["5","2","7","9"],"a":0,"e":"A diferença é −2 − (−7) = 5 °C.","d":"facil"},
    {"s":"Ciências","q":"Qual sentido usamos para perceber o aroma de um alimento?","o":["Olfato","Audição","Visão","Tato"],"a":0,"e":"O olfato detecta cheiros.","d":"facil"},
    {"s":"Geografia","q":"Como se chama um grupo de ilhas próximas?","o":["Arquipélago","Península","Planície","Cordilheira"],"a":0,"e":"Um arquipélago é um conjunto de ilhas.","d":"facil"},
    {"s":"Inglês","q":"Qual é o antônimo de «early»?","o":["Late","Near","Often","Fast"],"a":0,"e":"Early significa cedo; late, tarde.","d":"facil"},
    {"s":"Ciências","q":"Qual objeto é normalmente atraído por um ímã comum?","o":["Prego de ferro","Copo de vidro","Régua plástica","Papel seco"],"a":0,"e":"O ferro é ferromagnético.","d":"facil"},
    {"s":"Português","q":"Em «Saí porque estava tarde», qual palavra introduz a causa?","o":["Porque","Saí","Estava","Tarde"],"a":0,"e":"Porque apresenta o motivo da saída.","d":"facil"},
    {"s":"Matemática","q":"Qual número é divisível ao mesmo tempo por 3 e por 5?","o":["45","22","25","36"],"a":0,"e":"45 é múltiplo de 3 e de 5.","d":"facil"},
    {"s":"Ciências","q":"Qual fonte de energia aproveita a força do vento?","o":["Eólica","Solar","Hidrelétrica","Geotérmica"],"a":0,"e":"As turbinas eólicas convertem parte da energia do vento.","d":"facil"},
    {"s":"Geografia","q":"Como se chama o rio menor que deságua em um rio maior?","o":["Afluente","Nascente","Meandro","Estuário"],"a":0,"e":"O afluente contribui com água para outro rio.","d":"facil"},
    {"s":"História","q":"Qual fonte escrita pode ajudar um historiador a estudar a vida de uma pessoa?","o":["Seu diário","Um desenho anônimo sem texto","Um osso fossilizado","Uma moeda sem inscrição"],"a":0,"e":"O diário traz um registro escrito da própria pessoa.","d":"facil"},
    {"s":"Matemática","q":"O metrô sai às 14h35 e leva 50 minutos. A que horas chega?","o":["15h25","15h15","15h35","14h55"],"a":0,"e":"Faltavam 25 minutos para as 15h; somam-se outros 25.","d":"facil"},
    {"s":"Ciências","q":"Qual é a função principal das plaquetas no organismo?","o":["Ajudar na coagulação do sangue","Transportar oxigênio para os músculos","Produzir o suco gástrico","Transmitir impulsos nervosos"],"a":0,"e":"As plaquetas participam da formação do tampão que reduz sangramentos.","d":"medio"},
    {"s":"Física","q":"Que unidade de medida corresponde a um joule por segundo?","o":["Watt","Pascal","Newton","Volt"],"a":0,"e":"Watt mede potência, ou energia transferida por unidade de tempo.","d":"medio"},
    {"s":"Geografia","q":"Qual é a diferença entre emigrar e imigrar?","o":["Emigrar é sair; imigrar é chegar.","Emigrar é chegar; imigrar é sair.","Emigrar é viajar só a turismo.","Imigrar exige cruzar um oceano."],"a":0,"e":"O mesmo deslocamento pode ser saída na origem e chegada no destino.","d":"medio"},
    {"s":"Português","q":"Em «Embora estivesse cansada, ela leu», a palavra «embora» introduz o quê?","o":["Concessão","Finalidade","Causa","Proporção"],"a":0,"e":"O cansaço não impediu a leitura; isso caracteriza concessão.","d":"medio"},
    {"s":"Matemática","q":"O volume de um cubo de aresta 4 cm é quanto?","o":["64 cm³","16 cm³","48 cm³","24 cm³"],"a":0,"e":"Volume = 4 × 4 × 4 = 64 cm³.","d":"medio"},
    {"s":"Ciências","q":"Qual dos processos separa uma mistura de areia e água usando barreira porosa?","o":["Filtração","Fusão","Sublimação","Destilação simples"],"a":0,"e":"A areia fica retida no filtro e a água o atravessa.","d":"medio"},
    {"s":"História","q":"O que a expressão «êxodo rural» descreve?","o":["Migração do campo para a cidade","Retorno em massa das cidades ao campo","Troca sazonal de turistas","Crescimento da produção agrícola"],"a":0,"e":"Êxodo rural é a saída de moradores de áreas rurais para áreas urbanas.","d":"medio"},
    {"s":"Física","q":"Uma força constante de 6 N age no sentido do movimento por 5 m. Qual é o trabalho realizado?","o":["30 J","11 J","1,2 J","36 J"],"a":0,"e":"Força e deslocamento paralelos: W = 6 × 5 = 30 J.","d":"dificil"},
    {"s":"Química","q":"Qual é a massa molar de NaCl, usando Na = 23 e Cl = 35,5 g/mol?","o":["58,5 g/mol","35,5 g/mol","23,0 g/mol","71,0 g/mol"],"a":0,"e":"Some as massas molares dos dois elementos na proporção 1:1.","d":"dificil"},
    {"s":"Biologia","q":"Uma célula animal colocada em meio hipertônico tende a quê?","o":["Perder água e diminuir de volume","Ganhar água e explodir","Perder solutos e dobrar de volume","Manter o volume porque a água não atravessa a membrana"],"a":0,"e":"A água tende a sair por osmose para o meio mais concentrado.","d":"dificil"},
    {"s":"Matemática","q":"Qual a probabilidade de obter duas caras em dois lançamentos independentes de uma moeda justa?","o":["1/4","1/2","1/3","3/4"],"a":0,"e":"Multiplicam-se as probabilidades: 1/2 × 1/2 = 1/4.","d":"dificil"},
    {"s":"Sociologia","q":"Qual expressão nomeia desigualdades organizadas em camadas ou grupos sociais?","o":["Estratificação social","Socialização primária","Mobilidade pendular","Difusão cultural"],"a":0,"e":"Estratificação descreve hierarquias de renda, poder ou prestígio.","d":"dificil"},
    {"s":"Geografia","q":"Qual é o efeito da redução do albedo quando o gelo do Ártico derrete?","o":["O oceano escuro absorve mais radiação, reforçando o aquecimento.","O oceano passa a refletir toda a energia incidente.","A radiação solar deixa de chegar ao Ártico.","O gelo que resta absorve menos calor do que antes por definição."],"a":0,"e":"Menor albedo significa menor reflexão e, nesse caso, maior absorção.","d":"dificil"},
    {"s":"Português","q":"Em «Os pesquisadores cujos relatórios foram premiados», o pronome «cujos» indica o quê?","o":["Relação de posse ou vínculo","Dúvida sobre a quantidade","Conjunção de condição","Lugar do acontecimento"],"a":0,"e":"Os relatórios pertencem ou se vinculam aos pesquisadores.","d":"dificil"}
  ]
};
```

### `js/ui.js`

```javascript
/* Is Fives Cats — js/ui.js
 * Interface: entrada (teclado/toque/ponteiro), botões do Canvas, Ranking Top 10, mapa-múndi, Tutorial (Nível 0),
 * diálogos/cutscenes, menu principal equalizado, pausa, quiz, Modo DEV (senha 1319#),
 * Banco de Perguntas (CRUD no localStorage) e Tela Cheia.
 */

// ===== Acessibilidade: radar (tecla C / botão). Fala SEMPRE, mesmo com a leitura em voz alta desligada =====
function sayF(t){ if(!window.speechSynthesis) return; try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(t); u.lang='pt-BR'; speechSynthesis.speak(u); }catch(e){} }
function radar(){
    if((S.m==='play'||S.m==='pause')&&L){
        const pct=Math.floor(clamp(L.p.x/WW,0,1)*100);
        const msg=`Fase ${S.ph} · Vidas ${L.p.hp} · Pontos ${fmtScore()} · Perguntas ${L.ans}/${Q.length} · ${pct}% do trajeto`;
        sayF(`Progresso. Fase ${S.ph}. Vidas: ${L.p.hp}. Pontos: ${fmtScore()}. Moedas: ${L.coins}. Perguntas: ${L.ans} de ${Q.length}. ${pct} por cento do trajeto.`);
        if(L.quiz) L.quiz.progresso=performance.now()+3600;
        else toast(msg);
        beep(900,.08);
    } else if((S.m==='boss'||S.m==='bpause')&&B){
        radarBoss();
    } else if((S.m==='tut'||S.m==='tutpause')&&TU){
        TU.progresso=performance.now()+3600;
        sayF(TU.fin?'Tutorial concluído.':`Tutorial: passo ${TU.step+1} de ${TUT_STEPS.length}. ${TUT_STEPS[TU.step].n}.`);
        beep(900,.08);
    }
}

function nameMove(d){ nm[nmI]=(nm[nmI]+d+CHARS.length)%CHARS.length; beep(600+nm[nmI]*8,.05); } // gira o carrossel
function nameSel(d){ nmI=clamp(nmI+d,0,2); beep(500,.05); } // troca de posição
function nameOk(){ // registra nome + pontuação no Top 10
    if(cur) return;
    const e={n:nm.map(i=>CHARS[i]).join(''), s:Math.max(0,S.sc2)}; cur=e; // ★ TRAVA DE PONTUAÇÃO: o ranking nunca recebe valor negativo
    RANK.push(e); RANK.sort((a,b)=>b.s-a.s); RANK=RANK.slice(0,10);
    try{ localStorage.setItem('ifc_rank',JSON.stringify(RANK)); }catch(err){}
    beep(990,.3); fin.ph='rank'; fin.t=0;
}
function nameKey(acao){
    if(acao==='cima') nameMove(-1);
    else if(acao==='baixo') nameMove(1);
    else if(acao==='esquerda') nameSel(-1);
    else if(acao==='direita'||acao==='pular') nameSel(1);
    else if(acao==='confirmar') nameOk();
}
function drawName(){
    fundoArcade();
    tx('NOVO REGISTRO!',W/2,44,28,'#e8b8f8','center'); tx('Pontuação: '+fmtScore(),W/2,72,16,'#fff','center');
    tx('Joystick: ▲▼ muda o caractere · ◀▶ muda a posição · × confirma',W/2,98,11,'#b79be0','center');
    for(let k=0;k<3;k++){
        const cx=W/2+(k-1)*90, sel=k==nmI, ch=d=>CHARS[(nm[k]+d+CHARS.length)%CHARS.length];
        UI.push({x:cx-34,y:118,w:68,h:176,fn:()=>{ nmI=k; }});
        g.fillStyle=sel?'#4a1380':'#1c0d33'; g.fillRect(cx-34,118,68,176); g.strokeStyle=sel?'#ffd36b':'#7a4fb0'; g.strokeRect(cx-33.5,118.5,67,175);
        tx(ch(-1),cx,172,20,'#7a5aa0','center'); tx(ch(0),cx,218,40,sel?'#e8b8f8':'#fff','center'); tx(ch(1),cx,262,20,'#7a5aa0','center');
        btn(cx-30,120,60,24,'▲',()=>{ nmI=k; nameMove(-1); },null,'Letra anterior');
        btn(cx-30,266,60,24,'▼',()=>{ nmI=k; nameMove(1); },null,'Próxima letra');
    }
    btn(W/2-70,302,140,30,'CONFIRMAR',nameOk,'#8a2be2','Confirmar nome');
}
function drawRank(back,lb='Continuar'){ // back/lb: usado também pelo botão dedicado de Ranking dos menus
    fundoArcade();
    tx('RANKING · TOP 10',W/2,39,26,ARCADE_UI.light,'center');
    fioDecorativo(W/2,49,166);
    for(let i=0;i<10;i++){ const r=RANK[i], y=72+i*24, me=r&&r===cur;
        molduraPixel(150,y-17,340,21,me?'#40206c':i%2?'#140a25':'#1a0e30',me?ARCADE_UI.gold:ARCADE_UI.trim,3);
        const c=me?'#ffd36b':'#d898f8';
        tx(String(i+1).padStart(2,'0')+'.',170,y,15,c); tx(r?r.n:'---',240,y,15,c); tx(r?(r.s/2).toFixed(1).replace('.',','):'---',470,y,15,c,'right'); }
    btn(W/2-80,320,160,30,lb,back||(()=>{ fin.ph='end'; fin.t=0; }),null,lb);
}

// Nomes em ordem alfabética dentro de cada função.
const CREDITOS = [
    {funcao:'PROGRAMAÇÃO', nomes:['Laura de Souza','Miguel Gomes']},
    {funcao:'DESIGN', nomes:['Isabella Faria','Sarah Henriques','Thaís Lavínia']}
];
const CREDITOS_LEITURA=600; // 10 s no final, inclusive quando o movimento está reduzido.
const CREDITOS_ROLAGEM=450; // 7,5 s de entrada e 2,5 s com a lista completa em repouso.
let creditosMenuInicio=0;
const creditosPoucoMovimento=window.matchMedia?.('(prefers-reduced-motion: reduce)');
function anunciarCreditos(){
    say('Créditos. '+CREDITOS.map(c=>c.funcao+': '+c.nomes.join(', ')).join('. '));
}
function abrirCreditos(){
    creditosMenuInicio=performance.now();
    S.m='credits';
    anunciarCreditos();
}
function finalizarCreditos(){
    if(S.m!=='final'||fin.ph!=='credits'||fin.t<CREDITOS_LEITURA) return;
    fin.ph='name'; fin.t=0; nm=[0,0,0]; nmI=0; cur=null;
}
function drawCredits(obrigatorio=false){
    const t=obrigatorio?fin.t:Math.max(0,(performance.now()-creditosMenuInicio)*.06);
    const reduzido=S.calm||creditosPoucoMovimento?.matches;
    const progresso=reduzido?1:clamp(t/CREDITOS_ROLAGEM,0,1);
    // Desacelera ao chegar ao quadro completo, mantendo a leitura e o botão no mesmo lugar.
    const offset=Math.round(163*(1-progresso)*(1-progresso*.42));
    fundoArcade(true);
    faixaArcade(98,99,444,194);
    drawImg('logo',65,56,67);
    drawImg('five',W-65,56,52);
    tx('CRÉDITOS',W/2,51,30,ARCADE_UI.light,'center');
    tx('Is Five Cats · Em Busca do Fio Sagrado',W/2,76,12,'#fff','center');
    fioDecorativo(W/2,89,174);
    // Projeta a rolagem numa janela: os nomes vêm de baixo sem cobrir o rodapé.
    g.save();
    g.beginPath(); g.rect(101,105,438,182); g.clip();
    CREDITOS.forEach(({funcao,nomes},i)=>{
        const y=124+i*76+offset;
        tx(funcao,W/2,y,12,ARCADE_UI.gold,'center');
        g.fillStyle=ARCADE_UI.trim;
        g.fillRect(W/2-62,y+7,124,1);
        nomes.forEach((n,j)=>tx(n,W/2,y+26+j*20,14,'#fff','center'));
    });
    if(offset>0){
        const alpha=g.createLinearGradient(0,259,0,287);
        alpha.addColorStop(0,'#170a2c00'); alpha.addColorStop(1,'#170a2c');
        g.fillStyle=alpha; g.fillRect(101,259,438,28);
    }
    g.restore();
    if(obrigatorio&&t<CREDITOS_LEITURA){
        tx('Obrigado por jogar!',W/2,321,13,ARCADE_UI.light,'center');
        const w=160,x=(W-w)/2;
        g.fillStyle=ARCADE_UI.trim; g.fillRect(x,336,w,3);
        g.fillStyle=ARCADE_UI.gold; g.fillRect(x,336,Math.floor(w*t/CREDITOS_LEITURA),3);
    } else {
        btn(W/2-77,303,154,30,obrigatorio?'CONTINUAR':'VOLTAR',
            obrigatorio?finalizarCreditos:()=>{S.m='title';},'#8a2be2',obrigatorio?'Continuar':'Voltar ao menu');
        tx('× Confirmar',W/2,346,10,ARCADE_UI.muted,'center');
    }
}

// Mapa-múndi atual (projeção equiretangular; polígonos em [lon,lat]). mark=1 desenha o "X" no Ártico
const LAND=[
[[-168,66],[-162,70],[-156,71.5],[-141,70],[-128,70],[-115,68],[-100,70],[-95,72],[-88,68],[-82,66],[-86,63],[-93,61],[-94,58],[-88,56],[-82,55],[-79,52],[-79,57],[-78,62],[-73,62],[-65,60],[-61,56],[-56,52],[-60,48],[-65,49],[-66,45],[-70,43],[-74,40],[-76,35],[-80,32],[-81,29],[-80,25.5],[-82,27],[-84,30],[-89,30],[-94,29.5],[-97,27],[-97,22],[-95,19],[-91,19],[-90,21],[-87,21],[-88,16],[-84,15],[-83,10],[-79,9],[-78,8],[-81,7.5],[-85,10],[-88,13],[-92,15],[-96,16],[-101,17.5],[-105,20],[-106,23],[-110,27],[-113,31],[-114.5,30],[-110,23],[-112,25],[-115,29],[-117,32.5],[-121,35],[-124,40],[-124,46.5],[-123,49],[-128,51],[-132,55],[-137,58],[-143,60],[-148,60.5],[-152,58],[-158,56.5],[-163,55],[-158,58.5],[-162,60],[-166,62],[-165,65]],
[[-120,72],[-105,73],[-90,74],[-80,73],[-72,78],[-62,82],[-85,83],[-110,78],[-122,75]],
[[-73,78],[-62,82],[-35,83.5],[-20,81],[-20,74],[-22,70],[-32,68],[-40,65],[-43,60],[-48,61],[-53,66],[-55,70],[-62,76]],
[[-24,65],[-19,66.5],[-14,65],[-18,63.5]],
[[-77,8],[-72,12],[-63,11],[-60,8],[-52,5],[-50,0],[-44,-2],[-35,-5],[-35,-9],[-39,-14],[-39,-18],[-41,-22],[-45,-24],[-48,-26],[-49,-29],[-53,-34],[-58,-35],[-57,-38],[-62,-39],[-65,-41],[-64,-45],[-67,-46],[-66,-48],[-69,-51],[-68,-54],[-72,-54],[-75,-50],[-74,-44],[-73,-38],[-71,-30],[-70,-20],[-76,-14],[-81,-6],[-80,-2],[-78,2]],
[[-9,37],[-9,43],[-2,43.5],[-1.5,46],[-4,48],[0,49.5],[2,51],[5,53],[8,54],[8.5,57],[10.5,57.5],[11,55],[13,54.5],[18,54.5],[21,56.5],[24,58],[24,60],[30,60],[22.5,60],[21,63],[25,65.5],[21.5,65],[17,62],[19,59.5],[16,56],[13,55.5],[11,58.5],[6,58.5],[5,61],[8,63.5],[14,67.5],[19,70],[28,71],[33,69.5],[41,67.5],[44,66.5],[44,68.5],[54,68.5],[60,69],[68,69],[70,73],[80,73.5],[88,75.5],[100,77],[105,78],[113,74],[127,73],[140,72.5],[152,71],[160,69.5],[170,70],[180,69],[180,65],[178,64],[172,61],[164,60],[162,56],[157,51],[155.5,57],[143,59],[137,54.5],[141,52],[140.5,48],[135,43.5],[130,42.5],[129.5,40],[129,35.5],[126.5,34.5],[126,37.5],[125,39.5],[121.5,39],[122,40.5],[118,39],[121,37],[119,35],[122,31.5],[121,28],[117,23.5],[111,21.5],[108,21.5],[106,18],[109,12],[105,8.5],[103,10.5],[100.5,13],[100,8],[103.5,1.5],[101,3],[98.5,8],[98,15],[94.5,16.5],[94,19],[92,22],[89,21.5],[86.5,20],[80,15.5],[80,10],[77.5,8],[75,12.5],[73,17],[72.5,21],[70,21],[68,23.5],[66.5,25.5],[61,25],[57,25.7],[56.5,27],[51,28.5],[48.5,30],[50,26.5],[51.5,24],[56,26],[59.5,22.5],[57,18.5],[52,16],[45,12.8],[43,13],[42.5,16],[39,21.5],[35,28],[34.5,28],[34,31],[35.5,34],[36,36.5],[32,36.2],[28,36.8],[27,38],[26.5,40],[23.5,38],[22,36.5],[20,39.5],[19.5,41.5],[15,44.5],[13.5,45.5],[12.3,44.5],[14,42],[16,41],[18,40],[16.5,38],[15.7,38],[16,40],[15,40],[12.5,41.5],[10,43.5],[8.5,44.4],[6.5,43],[3,43.3],[3,42],[0,39.5],[-0.5,38],[-2,36.8],[-5,36],[-6.3,36.5]],
[[-17,21],[-16,28],[-10,30],[-9.5,33],[-6,36],[-2,35.2],[3,36.8],[10,37],[11,35],[10,33.5],[15,32.5],[20,31],[20,32.5],[25,32],[30,31.3],[32.5,31.3],[34,28],[35,24],[37,20],[39,16],[43,12.5],[51,12],[51.2,10.5],[48,5],[42,-1],[40,-5],[39.5,-10],[40.5,-15],[35,-20],[35,-24],[32.5,-26],[32,-29],[28,-33],[24,-34],[20,-34.8],[18,-32],[15,-27],[14,-22],[12,-17],[13.5,-12],[12,-6],[9,-1],[9.5,3.5],[8,4.5],[5,6],[-1,5],[-4,5],[-8,4.5],[-11,7],[-13.5,9.5],[-15,11],[-17,14.5]],
[[44,-25],[47,-25],[50,-15],[49,-12],[44,-17]],
[[114,-22],[122,-18],[130,-12],[137,-12],[136,-15],[142,-11],[146,-19],[153,-26],[151,-34],[147,-38],[140,-38],[135,-34],[130,-32],[124,-34],[115,-34],[114,-26]],
[[131,34],[135,35],[140,36],[142,40],[140,41],[139,38],[136,37]], [[140,42],[145,43],[143,45],[141,45]], [[130,31],[131.5,33],[130,33]],
[[-5,50],[1,51],[2,53],[-2,56],[-3,58.5],[-6,58],[-5,55],[-3,54],[-5,52]], [[-10,52],[-6,52],[-6,55],[-10,54]],
[[95,5],[98,4],[106,-6],[102,-4]], [[109,1],[117,7],[119,1],[116,-4],[110,-3]], [[105,-6],[114,-8],[106,-7.5]], [[131,-1],[141,-3],[150,-10],[141,-9],[134,-4]],
[[172,-34],[178,-38],[175,-41],[173,-40]], [[172,-41],[174,-42],[170,-46],[167,-46]]
];
const makeMap=(k=1,mark=0)=>{ // k = fator de resolução (4 = alta, usado em menu e diálogos)
    const c=document.createElement('canvas'); c.width=160*k; c.height=90*k; const x=c.getContext('2d'); x.scale(k,k);
    const pr=([lo,la])=>[(lo+180)*160/360,(90-la)*90/152];
    const gr=x.createLinearGradient(0,0,0,90); gr.addColorStop(0,'#0c0620'); gr.addColorStop(1,'#241050'); x.fillStyle=gr; x.fillRect(0,0,160,90);
    x.strokeStyle='rgba(216,152,248,.16)'; x.lineWidth=.3;
    for(let lo=-150;lo<=150;lo+=30){ const [a]=pr([lo,0]); x.beginPath(); x.moveTo(a,0); x.lineTo(a,90); x.stroke(); }
    for(let la=-60;la<=60;la+=30){ const [,b]=pr([0,la]); x.beginPath(); x.moveTo(0,b); x.lineTo(160,b); x.stroke(); }
    x.lineWidth=.35; x.strokeStyle='#d898f8'; x.fillStyle='#5a229a';
    LAND.forEach(poly=>{ x.beginPath(); poly.forEach((q,i)=>{ const [a,b]=pr(q); i?x.lineTo(a,b):x.moveTo(a,b); }); x.closePath(); x.fill(); x.stroke(); });
    const [,ic]=pr([0,77]); x.fillStyle='rgba(240,225,255,.45)'; x.fillRect(0,0,160,ic); // calota polar (Ártico)
    [[-43,-23],[31,30],[-9,38.7],[139.7,35.7]].forEach(q=>{ const [a,b]=pr(q); x.fillStyle='#f0a8f0'; x.beginPath(); x.arc(a,b,.9,0,7); x.fill(); }); // Rio, Cairo, Lisboa, Tóquio
    if(mark){ const [a,b]=pr([10,81]); // "X" vermelho marcando o Ártico
        x.strokeStyle='#fff'; x.lineWidth=2.6; x.beginPath(); x.moveTo(a-4.5,b-4.5); x.lineTo(a+4.5,b+4.5); x.moveTo(a+4.5,b-4.5); x.lineTo(a-4.5,b+4.5); x.stroke();
        x.strokeStyle='#e02222'; x.lineWidth=1.5; x.stroke();
        x.fillStyle='#fff'; x.font='bold 5px monospace'; x.fillText('ÁRTICO',a+7,b+1.8); }
    return c;
};
const MAP=makeMap(4), MAP_HD=makeMap(4,1);

// Identidade da interface: roxo do logo, lavanda para leitura e dourado para foco.
const ARCADE_UI=Object.freeze({
    ink:'#10071f', panel:'#170a2cf5', edge:'#8153b3', light:'#e8b8f8',
    trim:'#311750', primary:'#6723af', secondary:'#361859', hover:'#592582',
    gold:'#ffd36b', muted:'#c9b6e8', warning:'#ff9ec7', good:'#8ff0b0'
});
function molduraPixel(x,y,w,h,fill=ARCADE_UI.panel,edge=ARCADE_UI.edge,k=4){
    // Cantos em degraus e traço interno de 1 px, sem suavizar a arte.
    const shape=(a,b,c,d,n)=>{
        g.beginPath(); g.moveTo(a+n,b); g.lineTo(a+c-n,b); g.lineTo(a+c-n,b+n);
        g.lineTo(a+c,b+n); g.lineTo(a+c,b+d-n); g.lineTo(a+c-n,b+d-n);
        g.lineTo(a+c-n,b+d); g.lineTo(a+n,b+d); g.lineTo(a+n,b+d-n);
        g.lineTo(a,b+d-n); g.lineTo(a,b+n); g.lineTo(a+n,b+n); g.closePath();
    };
    g.fillStyle=edge; shape(x,y,w,h,k); g.fill();
    g.fillStyle=fill; shape(x+1,y+1,w-2,h-2,k); g.fill();
}
function faixaArcade(x,y,w,h,tone=ARCADE_UI.edge){
    molduraPixel(x,y,w,h,ARCADE_UI.panel,tone);
    g.fillStyle=tone; g.fillRect(x+8,y+1,Math.min(32,w-16),2);
}
function fundoArcade(mapa=false){
    g.fillStyle=ARCADE_UI.ink; g.fillRect(0,0,W,H);
    if(mapa){ g.drawImage(MAP,0,0,W,H); g.fillStyle='#10071fd0'; g.fillRect(0,0,W,H); }
    g.fillStyle=ARCADE_UI.trim;
    for(let i=0;i<W;i+=8){ g.fillRect(i,0,4,2); g.fillRect(i,H-2,4,2); }
    g.fillStyle=ARCADE_UI.edge;
    g.fillRect(12,12,16,2); g.fillRect(12,12,2,12);
    g.fillRect(W-28,12,16,2); g.fillRect(W-14,12,2,12);
}
function fioDecorativo(cx,y,w){
    g.fillStyle=ARCADE_UI.edge; g.fillRect(cx-w/2,y,w,1);
    g.fillStyle=ARCADE_UI.gold; g.fillRect(cx-2,y-2,4,5); g.fillRect(cx-3,y-1,6,3);
}

function tx(t,x,y,s=14,c='#fff',a='left',b=1){
    const fs = S.big ? Math.round(s*1.3) : s; // texto grande ×1,3
    g.font=(b?'bold ':'')+fs+'px monospace'; g.textAlign=a; g.textBaseline='alphabetic';
    g.fillStyle='#000a'; g.fillText(t,x+1,y+1); g.fillStyle=c; g.fillText(t,x,y);
}
function wrap(t,w,s){
    const fs = S.big ? Math.round(s*1.3) : s; // texto grande ×1,3
    g.font='bold '+fs+'px monospace'; const o=[]; let l='';
    for(const wd of t.split(' ')){ if(g.measureText(l+wd).width>w && l){o.push(l.trim()); l=''} l+=wd+' '; }
    o.push(l.trim()); return o;
}
const hv=(x,y,w,h)=>M.x>=x && M.x<=x+w && M.y>=y && M.y<=y+h;
// =====================================================================================================
// ★ v5.1 · INPUT MAPPING · NAVEGAÇÃO POR TECLADO NOS MENUS (Canvas) — Desktop 100% sem mouse
//  Setas / WASD / Tab (Shift+Tab volta) = mover o foco · Enter ou Espaço = confirmar · Esc ou P = voltar/pausar · F2 = Modo Desenvolvedor
//  Os botões do Canvas são recriados a cada quadro em UI[]; o foco é guardado pela posição (x,y) do botão e some assim que o mouse se mexe.
// =====================================================================================================
const KN={on:false,key:'',sig:''};                       // on = foco de teclado visível · key = "x,y" do botão focado · sig = assinatura da tela (reinicia o foco ao trocar de tela)
const KB_PRIO=/^(JOGAR|Retomar|CONFIRMAR|Continuar|Jogar novamente|Ir para|Próxima fase|Voltar)/i; // botão "principal" de cada tela: recebe o foco inicial e é ativado direto pelo Enter
const kbChave=u=>u.x+','+u.y;
const kbItens=()=>UI.filter(u=>u&&u.nav&&typeof u.fn=='function');        // só botões habilitados (fn!=null)
const kbSeq=its=>its.slice().sort((a,b)=>a.y-b.y||a.x-b.x);              // ordem de leitura (cima->baixo, esq.->dir.) para Tab
function kbMenuAtivo(){ // true quando a tela atual é um MENU de botões (e não gameplay/diálogo)
    const m=S.m;
    if(m=='title'||m=='set'||m=='rankview'||m=='credits'||m=='pause'||m=='bpause'||m=='tutpause') return true;
    if(m=='play') return !!(L&&(L.quiz||(L.done&&L.fly>=80)));              // pergunta (quiz) ou resumo de fim de fase
    if(m=='tut') return !!(TU&&TU.fin);                                       // tutorial concluído
    if(m=='final') return fin.ph=='rank'||fin.ph=='end'||(fin.ph=='credits'&&fin.t>=CREDITOS_LEITURA);                      // Top 10 e tela de encerramento (Jogar novamente / Menu)
    return false;
}
const kbEhPrio=u=>KB_PRIO.test(u.l||'')&&!(S.m=='set'&&/^Voltar/i.test(u.l||'')); // em Configurações o foco inicial é o 1º item, não o "Voltar"
const kbPadrao=its=>its.find(kbEhPrio)||its[0]||null;
function kbFalar(u){ if(u&&u.v) try{ say(u.v,'pt-BR',false); }catch(e){} }  // leitura em voz alta (respeita Configurações)
function kbFoco(u){ if(!u) return; KN.on=true; KN.key=kbChave(u); kbFalar(u); beep(520,.03); }
function kbMover(dir){ // dir: 'U','D','L','R'
    const its=kbItens(); if(!its.length) return;
    const cur=its.find(u=>kbChave(u)===KN.key);
    if(!KN.on||!cur){ kbFoco(kbPadrao(its)); return; }                        // 1ª tecla de navegação só MOSTRA o foco
    const cx=cur.x+cur.w/2, cy=cur.y+cur.h/2, cand=[];
    for(const u of its){ if(u===cur) continue;
        const dx=u.x+u.w/2-cx, dy=u.y+u.h/2-cy;
        const along=dir=='D'?dy:dir=='U'?-dy:dir=='R'?dx:-dx, across=(dir=='D'||dir=='U')?Math.abs(dx):Math.abs(dy);
        const sobrepoe=(dir=='D'||dir=='U')?(u.x<cur.x+cur.w&&u.x+u.w>cur.x):(u.y<cur.y+cur.h&&u.y+u.h>cur.y); // compartilha a coluna (↑↓) ou a linha (←→)?
        if(along>=4) cand.push({u,along,across,sobrepoe}); }
    let best=null, pool=cand.filter(c=>c.sobrepoe); if(!pool.length) pool=cand; // prioriza quem está alinhado; senão, qualquer um na direção
    if(pool.length){ const m=Math.min(...pool.map(c=>c.along)); // 1º a linha/coluna mais próxima na direção; nela, o botão mais centralizado em relação ao atual
        best=pool.filter(c=>c.along<=m+12).sort((a,b)=>a.across-b.across)[0].u; }
    if(!best){ const seq=kbSeq(its), i=seq.indexOf(cur), n=seq.length; best=seq[(dir=='D'||dir=='R')?(i+1)%n:(i-1+n)%n]; } // fim da linha/coluna: dá a volta
    if(best&&best!==cur) kbFoco(best);
}
function kbTab(back){ // Tab / Shift+Tab: próximo / anterior em ordem de leitura
    const its=kbItens(); if(!its.length) return;
    const seq=kbSeq(its), i=seq.findIndex(u=>kbChave(u)===KN.key);
    if(!KN.on||i<0){ kbFoco(kbPadrao(its)); return; }
    kbFoco(seq[(i+(back?-1:1)+seq.length)%seq.length]);
}
function kbAtivar(){ // Enter / Espaço: confirma o botão focado (mesmo efeito de um clique)
    const its=kbItens(); if(!its.length) return false;
    let cur=its.find(u=>kbChave(u)===KN.key);
    if(!KN.on||!cur){ const p=kbPadrao(its); if(kbEhPrio(p)) cur=p; else { kbFoco(p); return true; } } // sem foco: Enter só confirma o botão principal; senão apenas mostra o foco
    beep(800,.05); cur.fn(); return true;
}
const DIRECAO_MENU = {cima:'U', baixo:'D', esquerda:'L', direita:'R'};

function navegarMenu(acao, voltarFoco){
    if(acao==='foco'){ kbTab(voltarFoco); return true; }
    if(DIRECAO_MENU[acao]){ kbMover(DIRECAO_MENU[acao]); return true; }
    if(acao==='confirmar'||acao==='pular') return kbAtivar();
    return false;
}
function kbValida(){ // chamada a cada quadro (game.js): mantém o foco coerente com a tela atual
    if(!kbMenuAtivo()){ KN.on=false; KN.key=''; KN.sig=''; return; }
    const sig=S.m+'|'+(S.m=='final'?fin.ph:'')+(L&&L.quiz?'Q'+L.quiz.i+(L.quiz.ok?'k':''):'')+(L&&L.done?(L.rev?'R':'D'):'');
    if(sig!==KN.sig){ KN.sig=sig; KN.key=''; }
    const its=kbItens();
    if(KN.on&&!its.some(u=>kbChave(u)===KN.key)){ const p=kbPadrao(its); KN.key=p?kbChave(p):''; if(p) kbFalar(p); } // nova tela: foco volta ao botão principal
}
// ★ GATILHO DE INICIALIZAÇÃO: a 1ª tecla do jogador (ex.: Enter no menu) é o "user gesture" que destrava o áudio e liga a tela cheia automática
function ativarAudioETelaCheia(e){
    if(typeof Calibracao!=='undefined'&&Calibracao.aberta)return;
    if(e.repeat||Entrada.acoes(e.code).some(a=>a==='voltar'||a==='telaCheia')||/^(Shift|Control|Alt|Meta)/.test(e.code)) return; // F alterna sozinha; Esc/modificadores não contam como gesto
    try{ checarEAtivarAudio(); }catch(_){}   // audioCtx.resume()
    try{ fsAutoTentar(); }catch(_){}         // requestFullscreen (ignorado se já resolvido)
}

function fundoLetraQuiz(c){ return c==='#6b1646'?'#471031':c==='#8a2be2'?'#482080':ARCADE_UI.ink; }
function linhasAlternativa(texto,w,s){
    g.font='bold '+s+'px monospace';
    const linhas=[]; let linha='';
    for(const palavra of texto.split(/\s+/)){
        const junta=linha?linha+' '+palavra:palavra;
        if(linha&&g.measureText(junta).width>w){ linhas.push(linha); linha=palavra; }
        else linha=junta;
    }
    if(linha) linhas.push(linha);
    return linhas;
}
function btn(x,y,w,h,l,fn,col,voiceDesc){
    UI.push({x,y,w,h,fn,l,v:voiceDesc,nav:true}); const foc=KN.on&&KN.key===x+','+y; // nav: entra na navegação por teclado · foc: botão com foco de teclado 
    const isHover = hv(x,y,w,h);
    if(isHover && M.lx !== M.x && voiceDesc) { say(voiceDesc, 'pt-BR', false); M.lx = M.x; }
    
    const ativo=!!fn, sobre=ativo&&(isHover||foc), principal=col==='#8a2be2';
    const fill=!ativo?ARCADE_UI.ink:principal?(sobre?'#7833c4':ARCADE_UI.primary):col||(sobre?ARCADE_UI.hover:ARCADE_UI.secondary);
    const edge=!ativo?ARCADE_UI.trim:foc?ARCADE_UI.gold:(sobre||principal)?ARCADE_UI.light:ARCADE_UI.edge;
    molduraPixel(x,y,w,h,fill,edge,3);
    g.fillStyle=ativo?'#13092388':'#08040c'; g.fillRect(x+4,y+h-3,w-8,2);
    if(foc){ g.fillStyle=ARCADE_UI.gold; g.fillRect(x+2,y+7,2,h-14); }
    g.font='bold '+(S.big?17:13)+'px monospace'; g.textBaseline='middle';
    const pergunta=w>=500&&/^[A-D]\)/.test(l);
    if(pergunta){
        molduraPixel(x+8,y+7,27,h-14,fundoLetraQuiz(col),edge,2);
        g.textAlign='center'; g.fillStyle=ARCADE_UI.light; g.fillText(l[0],x+21.5,y+h/2);
        const texto=l.slice(2).trim(), limite=w-58, tamanho=S.big?17:13;
        let tamanhoAtivo=tamanho, linhas=linhasAlternativa(texto,limite,tamanhoAtivo);
        while(linhas.length>2&&tamanhoAtivo>9) linhas=linhasAlternativa(texto,limite,--tamanhoAtivo);
        if(linhas.length>2) linhas=[linhas[0],linhas.slice(1).join(' ')];
        g.textAlign='left'; g.fillStyle='#fff';
        linhas.forEach((linha,i)=>g.fillText(linha,x+44,y+h/2+(i-(linhas.length-1)/2)*Math.min(14,tamanhoAtivo),limite));
    } else {
        let tamanho=S.big?17:13;
        while(tamanho>9&&g.measureText(l).width>w-12) g.font='bold '+(--tamanho)+'px monospace';
        g.textAlign='center'; g.fillStyle=ativo?'#fff':ARCADE_UI.muted; g.fillText(l,x+w/2,y+h/2+1,w-10);
    }
}
function paw(cx,cy,r,l,fn, voiceDesc){
    UI.push({x:cx-r*1.4, y:cy-r*1.4, w:r*2.8, h:r*2.6, fn});
    const isHover = hv(cx-r*1.4,cy-r*1.4,r*2.8,r*2.6);
    if(isHover && M.lx !== M.x && voiceDesc) { say(voiceDesc, 'pt-BR', false); M.lx = M.x; }

    g.fillStyle = isHover ? '#ffffff' : '#e8b8f8';
    g.beginPath(); g.ellipse(cx,cy+r*.3,r*.9,r*.7,0,0,7); g.fill();
    [[-1,-.35],[-.4,-.95],[.4,-.95],[1,-.35]].forEach(([a,b])=>{
        g.beginPath(); g.ellipse(cx+a*r*.9,cy+b*r*.9,r*.27,r*.33,0,0,7); g.fill();
    });
    tx(l,cx,cy+r*.45,r>30?16:22,'#2a0a44','center');
}

function pos(e){
    KN.on=false; // o mouse/toque assume o controle: esconde o foco do teclado
    const r = cv.getBoundingClientRect();
    M.x = (e.clientX - r.left) * (W / r.width);
    M.y = (e.clientY - r.top) * (H / r.height);
}
cv.addEventListener('pointermove', pos);
cv.addEventListener('pointerdown', e=>{
    pos(e);
    for(let i=UI.length-1; i>=0; i--){
        const u = UI[i];
        if(hv(u.x, u.y, u.w, u.h)){
            if(typeof u.fn=='function'){ beep(800, 0.05); u.fn(); } else beep(200,.08,'square'); // DEBUG: botão bloqueado (fn=null) não lança mais TypeError
            return;
        }
    }
    if(S.m=='cut' || S.m=='cut1' || S.m=='cut2' || S.m=='cut3' || S.m=='cut4' || S.m=='cut5' || S.m=='final' || bossDlg()) adv();
});
function puloNaPartida(){
    return (S.m==='play'&&L&&!L.quiz&&!L.done)||(S.m==='tut'&&TU&&!TU.fin)||
        (S.m==='boss'&&B?.ph==='fight');
}
function acaoInterface(acao, voltarFoco = false){
    if(!acao) return;
    const confirmar = acao==='confirmar'||acao==='pular';
    const voltar = acao==='voltar';
    const pausa = acao==='pausar'||voltar;

    if(acao==='desenvolvedor'){ devShow(); return; }
    if(acao==='telaCheia'){ alternarTelaCheia(); return; }
    if(kbMenuAtivo() && navegarMenu(acao, voltarFoco)) return;
    if(S.m==='final' && fin.ph==='name'){ nameKey(acao); return; }
    if((/^cut[1-5]?$/.test(S.m)||S.m==='final'||bossDlg()) && confirmar) adv();
    else if(S.m==='rankview' && voltar) S.m=S.rkBack;
    else if(S.m==='credits' && voltar) S.m='title';
    else if(S.m==='set' && voltar) backSet();
    else if(['play','pause','boss','bpause','tut','tutpause'].includes(S.m) && pausa) alternarPausa();
    else if(S.m==='play' && L.quiz){
        if(acao.startsWith('resposta')) pick(Number(acao.at(-1))-1);
        if(confirmar && L.quiz.ok) closeQ();
    }
    else if(S.m==='tut' && TU?.fin && confirmar) tutFinish();
    else if(S.m==='title' && confirmar) startGame();

    if(acao==='radar') radar();
}

/* Ações de borda são executadas uma vez; pulo e ataque segurados continuam na física. */
function dispararAcoes(acoes,voltarFoco=false,gamepad=false){
    const lista=new Set(acoes);
    if(!lista.size)return;
    if(lista.has('pular')&&!puloNaPartida())Entrada.descartarPulo();
    if(lista.has('pular')){
        if(gamepad||S.m!=='final'||fin?.ph!=='name'||lista.has('confirmar')){
            lista.delete('pular');lista.add('confirmar');
        }
    }
    if(lista.has('pausar')&&lista.has('voltar'))lista.delete('pausar');
    const ordem=['esquerda','direita','cima','baixo','foco','radar','voltar','pausar','confirmar'];
    const estado=()=>JSON.stringify([S.m,S.m==='final'?fin?.ph:null,cut?.i,B?.ph,L?.quiz?.i,L?.quiz?.ok,devOpen,qbOpen]);
    const inicial=estado();
    for(const acao of [...ordem,...[...lista].filter(a=>!ordem.includes(a))]){
        if(!lista.has(acao))continue;
        acaoInterface(acao,voltarFoco);
        if(estado()!==inicial){
            if(acoes.includes('pular'))Entrada.descartarPulo();
            if(acoes.includes('atacar'))Entrada.descartarAtaque();
            break;
        }
    }
}

addEventListener('keydown', e=>{
    if(typeof Calibracao!=='undefined'&&Calibracao.aberta)return;
    const acordou = !e.repeat && Entrada.registrar();
    ativarAudioETelaCheia(e);
    const acoes = Entrada.acoes(e.code);
    if(devOpen){ if(!e.repeat && acoes.includes('voltar')) devClose(); return; }
    const teclaFisica=code=>typeof Fliperama!=='undefined'&&Fliperama.teclaCalibrada(code)&&(e.code===code||Entrada.teclaSegurada(code));
    const ctrlLivre=e.ctrlKey&&!['ControlLeft','ControlRight'].some(teclaFisica);
    const altLivre=e.altKey&&!['AltLeft','AltRight'].some(teclaFisica);
    if(qbOpen || retratoAtivo() || ctrlLivre || altLivre || e.metaKey) return;
    if(acoes.length || (typeof Fliperama!=='undefined'&&Fliperama.teclaCalibrada(e.code))) e.preventDefault();
    if(acordou){ Entrada.limpar(); return; }
    Entrada.tecla(e.code, true, e.repeat);
    if(acoes.includes('pular')&&!puloNaPartida()) Entrada.descartarPulo();
    // A primeira pressão retoma o jogo. Ela não confirma itens do menu coberto pela demo.
    if(!acordou && !e.repeat) dispararAcoes(acoes,e.shiftKey);
});
addEventListener('keyup', e=>Entrada.tecla(e.code, false));
addEventListener('blur',Entrada.limpar);

// ★ CORREÇÃO UI PAUSE (v3.6): lógica do botão PAUSE (DOM). Alterna play<->pause e boss<->bpause; com S.m diferente de 'play'/'boss' o Game Loop não roda upd()/bossStep() = jogo parado.
const PAUSE_BTN=document.getElementById('pause-btn'); let pauseVis=null, pauseTxt='';
function alternarPausa(){
    if(S.m=='play'){ S.prevM='play'; S.m='pause'; beep(500,.1); }
    else if(S.m=='pause'){ S.m='play'; }
    else if(S.m=='boss' && B){ S.prevM='bpause'; S.m='bpause'; beep(500,.1); }
    else if(S.m=='bpause'){ S.m='boss'; }
    else if(S.m=='tut'){ S.m='tutpause'; beep(500,.1); }
    else if(S.m=='tutpause'){ S.m='tut'; }
}
PAUSE_BTN.addEventListener('click',e=>{ alternarPausa(); e.currentTarget.blur(); }); // click cobre mouse e toque; blur evita que a barra de espaço "clique" no botão
function atualizaBotaoPausa(){ // chamado a cada quadro: mostra o botão só durante o gameplay e troca o rótulo
    const vis=!Cutscene.ativa()&&['play','pause','boss','bpause','tut','tutpause'].includes(S.m);
    const pausado=['pause','bpause','tutpause'].includes(S.m), txt=IS_TOUCH?'★':pausado?'★ RETOMAR':'★ PAUSAR'; // v4.9: no celular o botão é só o ícone (não cobre o HUD)
    if(vis!==pauseVis){ PAUSE_BTN.hidden=!vis; pauseVis=vis; }
    if(txt!==pauseTxt){ PAUSE_BTN.textContent=txt; pauseTxt=txt; }
    const rotulo=pausado?'Retomar o jogo':'Pausar o jogo';
    if(PAUSE_BTN.getAttribute('aria-label')!==rotulo) PAUSE_BTN.setAttribute('aria-label',rotulo);
    atualizaControlesTouch(); // v4.9: mostra/oculta o gamepad virtual conforme o estado do jogo
}


// =====================================================================================================
// ★ v4.9 · GAMEPAD VIRTUAL (TOUCH) + RESPONSIVIDADE MOBILE
// - Cada dedo é rastreado pelo touch.identifier => MULTI-TOUCH real (andar + pular + atacar ao mesmo tempo, e deslizar de ◄ para ► sem soltar).
// - Os botões virtuais usam as mesmas ações de teclado e Gamepad API.
// - preventDefault em todos os eventos touch do gamepad (sem zoom, seleção, rolagem, puxar-para-atualizar nem atraso de 300 ms).
// =====================================================================================================
const PAD_EL=document.getElementById('pad'), PAD_BTNS=[...PAD_EL.querySelectorAll('button')];
const padTouches=new Map();                       // touch.identifier → ação
let padKbd=false, padVis=null, retratoIgnorado=false;
const padBotaoDe=el=>(el&&el.closest)?el.closest('#pad button'):null;
function padAplicar(){                            // recalcula T e o visual a partir de TODOS os dedos ativos
    const ativos=new Set(padTouches.values());
    Entrada.definirToque(ativos);
    PAD_BTNS.forEach(b=>{ if(b.dataset.acao) b.classList.toggle('on',ativos.has(b.dataset.acao)); });
}
function padSoltarTudo(){ padTouches.clear(); padAplicar(); }   // evita tecla "presa" quando o overlay some, a tela gira ou o app perde o foco
// ── ouvinte touchstart do gamepad ──
function padStart(e){
    e.preventDefault();
    checarEAtivarAudio();                          // AudioContext.resume() no primeiro toque
    for(const t of e.changedTouches){
        const b=padBotaoDe(document.elementFromPoint(t.clientX,t.clientY))||padBotaoDe(e.target); if(!b) continue;
        if(b.id==='radar-btn'){ radar(); continue; }            // radar: ação instantânea (acessibilidade)
        const k=b.dataset.acao; if(!k) continue;
        padTouches.set(t.identifier,k);
        if(k==='pular'||k==='atacar') vib(8);             // feedback tátil leve (respeita Configurações > Vibração)
    }
    padAplicar();
}
// ── ouvinte touchmove: deslizar o dedo de um botão para outro troca a direção sem soltar (se sair de todos, mantém o último) ──
function padMove(e){
    e.preventDefault();
    for(const t of e.changedTouches){
        if(!padTouches.has(t.identifier)) continue;
        const b=padBotaoDe(document.elementFromPoint(t.clientX,t.clientY));
        if(b&&b.dataset.acao&&b.dataset.acao!==padTouches.get(t.identifier)) padTouches.set(t.identifier,b.dataset.acao);
    }
    padAplicar();
}
// ── ouvinte touchend/touchcancel: solta só os dedos que saíram; o toque de soltar também destrava áudio e tela cheia (gesto válido) ──
function padEnd(e){
    e.preventDefault();
    for(const t of e.changedTouches) padTouches.delete(t.identifier);
    padAplicar();
    checarEAtivarAudio();                          // AudioContext.resume() (iOS exige touchend)
    fsAutoTentar();                                // Fullscreen automático (ignorado se já resolvido)
}
['touchstart','touchmove','touchend','touchcancel'].forEach((n,i)=>PAD_EL.addEventListener(n,[padStart,padMove,padEnd,padEnd][i],{passive:false}));
PAD_EL.addEventListener('contextmenu',e=>e.preventDefault());
// ── bloqueios globais de comportamento nativo do navegador mobile ──
['gesturestart','gesturechange','gestureend'].forEach(n=>document.addEventListener(n,e=>e.preventDefault(),{passive:false})); // pinça/zoom do iOS Safari
document.addEventListener('touchmove',e=>{ if(e.target.closest&&e.target.closest('#c,#pad,#bar,#rotate-overlay')) e.preventDefault(); },{passive:false}); // rolagem / puxar-para-atualizar (modais e Banco continuam rolando)
cv.addEventListener('contextmenu',e=>e.preventDefault());
// ── 1º toque em dispositivo cujo navegador não anunciou touch no carregamento: liga o modo touch na hora ──
addEventListener('touchstart',()=>{
    padKbd=false;                                  // tocou de novo: volta a mostrar o gamepad
    if(!IS_TOUCH){ IS_TOUCH=true; document.body.classList.add('touch'); document.documentElement.classList.add('touch'); aoMudarOrientacao(); }
},{passive:true,capture:true});
// ── notebook com tela de toque: se o jogador usar o teclado, o gamepad some até o próximo toque ──
addEventListener('keydown',e=>{ if(e.code&&e.code!='Unidentified') padKbd=true; },true); // qualquer tecla física esconde o gamepad virtual até o próximo toque (notebook com tela de toque)
addEventListener('blur',padSoltarTudo); document.addEventListener('visibilitychange',()=>{ if(document.hidden) padSoltarTudo(); });
// ── visibilidade: só na jogabilidade (fase, tutorial e luta do chefe, fora de diálogos/quiz/pausa) e fora do aviso de retrato ──
function atualizaControlesTouch(){
    const jogavel=(S.m=='play'&&L&&!L.quiz)||(S.m=='tut'&&TU)||(S.m=='boss'&&B&&!bossDlg());
    const vis=!!(IS_TOUCH&&!padKbd&&jogavel&&!retratoAtivo()&&!Cutscene.ativa());
    if(vis!==padVis){ padVis=vis; document.body.classList.toggle('pad-on',vis); if(!vis) padSoltarTudo(); }
}
// ★ ROTINA DE RESPONSIVIDADE PARA CELULARES: aviso para girar o aparelho (retrato) + pausa automática da partida
const MQ_RETRATO=window.matchMedia?matchMedia('(orientation: portrait)'):{matches:false};
const retratoAtivo=()=>IS_TOUCH&&MQ_RETRATO.matches&&!retratoIgnorado;
function aoMudarOrientacao(){
    const on=retratoAtivo(), ov=document.getElementById('rotate-overlay'); if(ov) ov.hidden=!on;
    if(on){ padSoltarTudo(); if(S.m=='play'||S.m=='boss'||S.m=='tut') alternarPausa(); }   // gira para retrato no meio da fase: pausa em vez de deixar o jogo rodar escondido
    setTimeout(devBtnGuard,200);
}
if(MQ_RETRATO.addEventListener) MQ_RETRATO.addEventListener('change',aoMudarOrientacao); else if(MQ_RETRATO.addListener) MQ_RETRATO.addListener(aoMudarOrientacao);
addEventListener('orientationchange',()=>setTimeout(aoMudarOrientacao,150)); addEventListener('resize',aoMudarOrientacao);
document.getElementById('rot-ignore').addEventListener('click',()=>{ retratoIgnorado=true; aoMudarOrientacao(); }); // quem quiser joga em retrato mesmo assim (tablet/dobrável)
aoMudarOrientacao();
// ===== fim do módulo GAMEPAD VIRTUAL =====


// =====================================================================================================
// ===== v3.5 · TUTORIAL PRÁTICO INTERATIVO (Onboarding obrigatório antes da Fase 1) =====
// Ambiente seguro (sem inimigos, sem buracos, sem dano). O jogador precisa ANDAR (direita e esquerda), PULAR (2x) e ATACAR (acertar o alvo).
// Só depois disso o jogo segue para a chegada de avião da Fase 1 (Ipanema). As três etapas são obrigatórias.
let TU=null;
const TUG=300, TUP=[[250,232,130]], TU_WALK=90;   // chão, plataforma de treino [x,y,largura] e distância mínima por direção
const TUT_STEPS=[
    {n:'ANDAR',  d:'Ande para a DIREITA e depois para a ESQUERDA.', k:'Joystick · esquerda e direita',     kt:'botões ◀ e ▶'},
    {n:'PULAR',  d:'Pule 2 vezes.',                                   k:'× · Pular',   kt:'botão PULAR'},
    {n:'ATACAR', d:'Lance o Fio Dourado e acerte o alvo.',            k:'□ · Atacar',          kt:'botão ATACAR'}
];
const tuCoarse=()=>{ if(IS_TOUCH) return true; try{ return matchMedia('(pointer:coarse)').matches; }catch(e){ return false; } };
function startTutorial(){
    TU={ step:0, t:0, ok:0, fin:0, dr:0, dl:0, jumps:0, hits:0, atkCool:0, ammo:3, refil:0, yarns:[], parts:[], tg:{x:540,shake:0}, /* v5.0: ammo = moedas-patas de TREINO */
         p:{x:80,y:TUG-28,vx:0,vy:0,w:26,h:28,face:1,on:1,hp:3,inv:0,ax:0,ph:0,lf:0} };
    devClearInput(); S.m='tut';
    const ab=document.getElementById('atk-btn'); if(ab) ab.style.display='block'; // mostra o botão ATACAR (toque) durante o treino
    say('Tutorial. '+TUT_STEPS[0].d);
}
function tutFinish(){ // fim do tutorial -> chegada de avião da Fase 1 (setPh(1) esconde de novo o botão ATACAR)
    if(!TU||!TU.fin) return; TU=null; setPh(1); S.m='cut1'; cut.t=0;
}
function tutDust(x,y){ for(let i=0;i<(S.calm?0:8);i++) TU.parts.push({x:x+(Math.random()-.5)*14,y,vx:(i%2?1:-1)*(.4+Math.random()*1.4),vy:-Math.random()*.9,l:26,m:26}); }
function tutOk(){ TU.ok=60; beep(990,.2); vib(40); }
function tutPhys(ctrl){ // mesma física do jogo (gravidade .6, pulo -12.5, velocidade 3); ctrl=0 trava os comandos
    const p=TU.p, ax=ctrl ? Entrada.horizontal() : 0; let jumped=0;
    p.ax=ax; p.vx=ax*FISICA_JOGADOR.passo; if(ax) p.face=ax;
    if(ctrl && Entrada.pulo() && p.on){ p.vy=-FISICA_JOGADOR.salto; p.on=0; jumped=1; tutDust(p.x+13,p.y+28); somPulo(); }
    if(ax&&p.on){ p.ph+=3; const fi=Math.floor(p.ph/8)%RUN_N; if(fi!==p.lf&&fi%4==0) tutDust(p.x+13-ax*8,p.y+28); p.lf=fi; }
    p.vy=Math.min(p.vy+FISICA_JOGADOR.gravidade,FISICA_JOGADOR.quedaMaxima); p.x=clamp(p.x+p.vx,0,W-p.w);
    const pb=p.y+p.h; p.y+=p.vy; let land=0;
    for(const [x,y,w] of [[0,TUG,W],...TUP]) if(p.x+p.w>x && p.x<x+w && p.vy>=0 && pb<=y+1 && p.y+p.h>=y){ p.y=y-p.h; p.vy=0; land=1; }
    if(land){ if(!p.on) tutDust(p.x+13,p.y+28); p.on=1; } else p.on=0;
    return {ax,jumped};
}
function tutStep(){
    const U=TU; U.t++; const p=U.p, r=tutPhys(!U.fin);
    if(U.atkCool>0) U.atkCool--;
    // ★ MUNIÇÃO (treino): atacar gasta 1 moeda-pata de treino; sem ela não lança. Recarrega sozinha se acabar, para o tutorial nunca travar.
    const infinita=devMunicaoInfinita();
    if(!U.fin && Entrada.ataque() && U.atkCool<=0){
        if(infinita||U.ammo>=1){ U.yarns.push({x:p.x+13,y:p.y+12,vx:p.face*7,life:70}); if(!infinita) U.ammo=Math.max(0,U.ammo-1); U.atkCool=30; somAtaque(); } // ataque: lança o Fio Dourado
        else { U.atkCool=25; beep(110,.12,'sawtooth'); }
    }
    U.ammo=Math.max(0,U.ammo);
    if(U.step==2 && !U.fin && !infinita && U.ammo<1 && U.yarns.length==0){ if(++U.refil>90){ U.ammo=3; U.refil=0; beep(1100,.08); } } else U.refil=0;
    U.yarns.forEach(y=>{ y.x+=y.vx; y.life--;
        if(y.life>0 && Math.abs(y.x-U.tg.x)<26 && Math.abs(y.y-(TUG-30))<28){ y.life=0; U.tg.shake=16; beep(660,.12); tutDust(U.tg.x,TUG-30); if(U.step==2&&!U.ok&&!U.fin) U.hits++; } });
    U.yarns=U.yarns.filter(y=>y.life>0&&y.x>-10&&y.x<W+10);
    if(U.tg.shake>0) U.tg.shake--;
    U.parts.forEach(q=>{q.x+=q.vx; q.y+=q.vy; q.vy*=.96; q.l--;}); U.parts=U.parts.filter(q=>q.l>0);
    if(!U.ok && !U.fin){ // verifica o passo atual
        if(U.step==0){ if(r.ax>0) U.dr=Math.min(TU_WALK,U.dr+FISICA_JOGADOR.passo); if(r.ax<0) U.dl=Math.min(TU_WALK,U.dl+FISICA_JOGADOR.passo); if(U.dr>=TU_WALK&&U.dl>=TU_WALK) tutOk(); }
        else if(U.step==1){ if(r.jumped) U.jumps++; if(U.jumps>=2) tutOk(); }
        else if(U.step==2){ if(U.hits>=1) tutOk(); }
    }
    if(U.ok>0 && --U.ok==0){ U.step++; if(U.step>=TUT_STEPS.length){ U.fin=1; say('Tutorial concluído! Vamos para Ipanema.'); } else say(TUT_STEPS[U.step].d); }
}
function drawTut(){
    const U=TU, p=U.p, t=U.t, bob=S.calm?0:Math.sin(t/8)*4;
    // cenário: Ipanema (céu, sol, morro, mar, areia e calçadão)
    const gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'#5cb8ec'); gr.addColorStop(1,'#ffe0a8'); g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle='#fff3b0'; g.beginPath(); g.arc(548,150,26,0,7); g.fill();
    g.fillStyle='#7d93a8'; g.beginPath(); g.moveTo(40,232); g.lineTo(80,160); g.lineTo(110,150); g.lineTo(150,232); g.fill();
    g.fillStyle='#6a8f6e'; g.beginPath(); g.moveTo(0,232); g.lineTo(60,190); g.lineTo(130,205); g.lineTo(200,232); g.fill();
    g.fillStyle='#3f93c9'; g.fillRect(0,232,W,30);
    g.fillStyle='#fff'; for(let i=0;i<16;i++) g.fillRect((i*47+(S.calm?0:t*.4))%W,240+(i%3)*8,14,2);
    g.fillStyle='#f1d9a0'; g.fillRect(0,262,W,TUG-262);
    g.fillStyle='#efe6d2'; g.fillRect(0,TUG,W,H-TUG);
    g.save(); g.strokeStyle='#2a2530'; g.lineWidth=5; // calçadão em ondas
    for(let r=0;r<3;r++){ g.beginPath(); for(let x=0;x<=W;x+=8){ const y=TUG+18+r*18+Math.sin(x*.05+r)*5; if(x) g.lineTo(x,y); else g.moveTo(x,y); } g.stroke(); }
    g.restore(); g.fillStyle='#b89a6a'; g.fillRect(0,TUG,W,4);
    TUP.forEach(([x,y,w])=>{ g.fillStyle='#8f7a55'; g.fillRect(x,y+6,w,TUG-y-6); g.fillStyle='#d8c090'; g.fillRect(x,y,w,10); g.fillStyle='#a58d62'; g.fillRect(x,y+10,w,3); });
    // alvo de treino
    const tg=U.tg, sx=(tg.shake>0&&!S.calm)?Math.sin(tg.shake*1.7)*4:0;
    g.fillStyle='#6b4f3a'; g.fillRect(tg.x-18+sx,TUG-8,6,8); g.fillRect(tg.x+12+sx,TUG-8,6,8);
    [[26,'#d22'],[20,'#fff'],[14,'#d22'],[8,'#fff'],[4,'#d22']].forEach(([rr,c])=>{ g.fillStyle=c; g.beginPath(); g.arc(tg.x+sx,TUG-30,rr,0,7); g.fill(); });
    tx('ALVO',tg.x,TUG-64,11,'#fff','center');
    // gato do jogador + novelos + partículas
    drawCatP(p,t);
    U.yarns.forEach(y=>{ g.fillStyle='#ffe08a'; g.beginPath(); g.arc(y.x,y.y,5,0,7); g.fill(); g.fillStyle='#ffc83d'; g.beginPath(); g.arc(y.x-1,y.y-1,2,0,7); g.fill(); });
    U.parts.forEach(q=>{ g.globalAlpha=q.l/q.m; g.fillStyle='#eadfc4'; const s2=2+Math.floor((1-q.l/q.m)*5); g.fillRect(Math.round(q.x),Math.round(q.y)-s2,s2,s2); }); g.globalAlpha=1;
    // setas-guia do passo atual
    if(!U.fin && !U.ok){
        if(U.step==0){ if(U.dr<TU_WALK) tx('▶',p.x+44+bob,p.y+16,20,'#ffd36b','center'); if(U.dl<TU_WALK) tx('◀',p.x-18-bob,p.y+16,20,'#ffd36b','center'); }
        else if(U.step==1) tx('PULAR',p.x+13,p.y-40-bob,13,'#ffd36b','center');
        else if(U.step==2) tx('▼',tg.x,TUG-78-bob,20,'#ffd36b','center');
    }
    // painel de instruções
    faixaArcade(30,10,580,92);
    tx('TUTORIAL · ambiente seguro (sem inimigos)',42,28,11,'#c58bff');
    if(!U.fin){
        const s=TUT_STEPS[Math.min(U.step,TUT_STEPS.length-1)];
        tx('Passo '+(U.step+1)+'/3 · '+s.n,42,50,16,'#e8b8f8');
        wrap(s.d,360,13).forEach((l,i)=>tx(l,42,69+i*15,13,'#fff'));
        tx('Comando: '+(tuCoarse()?s.kt:s.k),42,94,12,'#ffd36b');
        // progresso do passo (lado direito do painel)
        const bar=(x,y,w,v,lb)=>{ g.fillStyle='#2a1450'; g.fillRect(x,y,w,10); g.fillStyle=v>=1?'#3ddc84':'#a838f8'; g.fillRect(x,y,w*Math.min(1,v),10); tx(lb,x-6,y+9,11,'#fff','right'); };
        if(U.step==0){ bar(500,34,100,U.dr/TU_WALK,'→'); bar(500,52,100,U.dl/TU_WALK,'←'); }
        else if(U.step==1) tx('Pulos: '+Math.min(U.jumps,2)+'/2',596,52,14,'#e0b0ff','right');
        else { tx('Acertos: '+Math.min(U.hits,1)+'/1',596,52,14,'#e0b0ff','right'); tx(devMunicaoInfinita()?'Moedas-patas (treino): ∞':'Moedas-patas (treino): '+U.ammo+' · cada ataque gasta 1',596,70,11,(devMunicaoInfinita()||U.ammo>0)?'#ffd36b':'#ff8fc0','right'); }
    } else {
        tx('Tutorial concluído!',42,54,18,'#8ff0b0'); tx('Você já sabe andar, pular e atacar.',42,78,13,'#fff');
    }
    // checklist
    TUT_STEPS.forEach((s,i)=>{ const done=i<U.step||(i==U.step&&U.ok>0)||U.fin; tx((done?'✓ ':'○ ')+s.n,42+i*110,122,12,done?'#8ff0b0':'#fff'); });
    if(U.ok>0) tx('✓ Muito bem!',W/2,170,26,'#8ff0b0','center');
    if(U.fin){
        g.fillStyle='rgba(12,5,26,.82)'; g.fillRect(0,0,W,H);
        tx('Tutorial concluído!',W/2,100,30,'#8ff0b0','center');
        tx('Agora você está pronto para a Fase 1: Ipanema!',W/2,136,15,'#fff','center');
        tx('Dica: o ataque com o Fio Dourado é liberado a partir da Fase 2.',W/2,160,12,'#b79be0','center');
        btn(W/2-110,196,220,38,'Ir para Ipanema ✈',tutFinish,'#8a2be2','Ir para Ipanema');
        tx('× Confirmar',W/2,256,11,'#b79be0','center');
    }
    if(U.progresso>performance.now()){
        faixaArcade(184,306,272,32);
        tx(U.fin?'Tutorial concluído':`△ Progresso · ${U.step+1}/${TUT_STEPS.length} · ${TUT_STEPS[U.step].n}`,W/2,327,12,ARCADE_UI.gold,'center');
    }
    if(t<30){ g.fillStyle=`rgba(0,0,0,${1-t/30})`; g.fillRect(0,0,W,H); }
}


// v3.5: w:'b' = Gato (jogador) | w:'s' = GATO SÁBIO (antigo mago/sábio)
const C=[
    {w:'b',t:'Preciso reunir os Fios Dourados! Tenho a menor quantidade do mundo.'},
    {w:'s',fx:'tornado',t:'Eu sou o gato com o maior conhecimento. Lhe guiarei!'},
    {w:'s',t:'Este mapa irá guiá-lo. Sua jornada começará no Cristo Redentor.'},
    {w:'s',bub:1,t:'Você terá que reunir fios dourados para formar o Novelo Dourado Gigante, o maior novelo do mundo!'}, // bub: balão de flashback (1=silhueta, 2=revelado)
    {w:'s',bub:2,t:'Mas cuidado: o temido Cachorrão sempre quis esse novelo só para ele...'},
    {w:'b',t:'Cachorrão?! Então vou reunir os fios antes que ele chegue!'}
];
const TORN=60, dl=()=>C[cut.i].fx=='tornado'?TORN+12:0,
 chars=()=>Math.max(0,Math.floor((cut.t-dl())*.8));

function adv(){
    if(S.m=='boss'){ advB(); return; } // diálogos da luta final
    if(S.m=='final'){ advFin(); return; } // Cutscene final
    if(S.m=='cut1'||S.m=='cut2'||S.m=='cut3'||S.m=='cut4'||S.m=='cut5'){ cut.t=Math.max(cut.t,260); return; }
    if(S.m!='cut' || cut.t<dl()) return;
    const s=C[cut.i];
    if(chars()<s.t.length) { cut.t = dl()+s.t.length/.8+1; return; }
    cut.i++; cut.t=0;
    if(cut.i>=C.length) { S.m='black'; bt=0; }
    else if(!C[cut.i].fx) say(C[cut.i].t);
}


function drawTutorialPause(){
    drawTut(); UI.length=0;
    g.fillStyle='#0c051ce6'; g.fillRect(0,0,W,H);
    faixaArcade(130,61,380,239);
    tx('TUTORIAL PAUSADO',W/2,110,24,ARCADE_UI.light,'center');
    fioDecorativo(W/2,126,146);
    btn(180,150,280,36,'Retomar tutorial',()=>{S.m='tut';},'#8a2be2','Retomar tutorial');
    btn(180,194,280,36,'Configurações',()=>{S.prevM='tutpause'; S.m='set';},null,'Configurações');
    btn(180,238,280,36,'Voltar ao menu',voltarMenuLimpo,null,'Voltar ao menu');
}

function drawPauseMenu(){
    g.fillStyle='#0c051ce6'; g.fillRect(0,0,W,H);
    faixaArcade(94,15,452,339);
    tx('JOGO PAUSADO', W/2, 47, 24, ARCADE_UI.light, 'center');
    fioDecorativo(W/2,61,146);

    btn(W/2-150, 80, 300, 34, 'Retomar Jogo', ()=>S.m='play', '#8a2be2', 'Retomar');
    btn(W/2-150, 120, 300, 34, 'Reiniciar Fase', ()=>{ S.sc2=Math.max(0,L.base||0); /* ★ TRAVA: base nunca negativa */ S.ammo=Math.max(0,L.ammoBase|0); /* v5.0: munição volta ao valor do início da fase (sem farmar moedas) */ initLevel(); S.m='play'; }, '#8a1f5a', 'Reiniciar');

    tx(devAuth?'Selecionar Fase (modo dev: todas liberadas):':'Selecionar Fase Desbloqueada:', W/2, 170, 12, '#c58bff', 'center');
    for(let i=1; i<=5; i++){
        const unlocked = i <= S.unlockedPh || devAuth; // DEBUG: com o Modo Dev autenticado nenhuma fase fica bloqueada
        const bx = W/2 - 210 + (i-1)*85;
        btn(bx, 190, 75, 30, `Fase ${i}`, unlocked ? ()=>{ if(i>S.unlockedPh){ S.unlockedPh=i; devFios(i); } setPh(i); S.m='cut'+i; cut.t=0; } : null /* chegada de avião padronizada */, unlocked ? null : '#2a2038', `Fase ${i}`);
    }

    btn(W/2-150, 235, 300, 32, `Trocar Skin (${nomeSkinMaiusculo()})`, ()=>{
        const ul=SKINS.filter(isUnlocked); S.catSkin=ul[(ul.indexOf(S.catSkin)+1)%ul.length]; // Troca entre skins desbloqueadas
        beep(700, 0.1);
    }, null, 'Trocar skin');

    btn(W/2-150, 275, 300, 32, 'Configurações / Acessibilidade', ()=>{ S.prevM='pause'; S.m='set'; }, null, 'Configurações');
    btn(W/2-150, 315, 300, 32, 'Sair para o Menu Principal', voltarMenuLimpo, '#3a2f4a', 'Sair'); // v3.5: reset limpo
}

function layoutQuiz(texto, largura, tamanho, maxLinhas){
    let linhas=wrap(texto,largura,tamanho);
    const cabe=()=>linhas.length<=maxLinhas&&linhas.every(l=>g.measureText(l).width<=largura);
    while(!cabe()&&tamanho>9) linhas=wrap(texto,largura,--tamanho);
    if(cabe()) return {linhas,tamanho,completo:true};
    // Conteúdos personalizados enormes não podem invadir os botões ou o rodapé.
    const cortar=(linha,marcar)=>{
        if(!marcar&&g.measureText(linha).width<=largura) return linha;
        while(linha&&g.measureText(linha+'…').width>largura) linha=linha.slice(0,-1);
        return linha.trimEnd()+'…';
    };
    const sobra=linhas.length>maxLinhas;
    return {linhas:linhas.slice(0,maxLinhas).map((l,i)=>cortar(l,sobra&&i===maxLinhas-1)),tamanho,completo:false};
}
function drawQuiz(){
    const z=L.quiz, q=Q[z.i];
    g.fillStyle='#000c'; g.fillRect(0,0,W,H); 
    faixaArcade(20,10,600,340);
    
    tx(`Pergunta ${z.i+1}/${Q.length} · ${q.s}`, 36, 32, 12, '#c58bff');
    const enunciado=layoutQuiz(q.q,568,13,3);
    enunciado.linhas.forEach((l,i)=>tx(l,36,52+i*17,enunciado.tamanho));
    
    q.o.forEach((o,i)=>{
        const by = 100 + i*48;
        btn(36, by, 568, 40, `ABCD`[i]+') '+o, ()=>pick(i), z.w[i]?'#6b1646':(z.ok&&i==q.a?'#8a2be2':null), `Alternativa ${i+1}`);
    });
    
    if(z.ok || Object.keys(z.w).length){
        const retorno=layoutQuiz(z.ok?'Correto! '+q.e:'Ainda não. Tente outra opção.',z.ok?429:568,12,3);
        retorno.linhas.forEach((l,i)=>tx(l,36,301+i*14,retorno.tamanho,z.ok?'#e0b0ff':'#ff9ec7'));
    }
    if(z.ok) btn(480, 298, 124, 34, 'Continuar', closeQ, null, 'Botão Continuar');
    if(z.progresso>performance.now()){
        g.fillStyle=ARCADE_UI.trim; g.fillRect(36,333,568,1);
        tx(`Progresso · Vidas ${L.p.hp} · Pontos ${fmtScore()} · Perguntas ${L.ans}/${Q.length} · Patas ${L.coins}`,36,345,S.big?8:10,ARCADE_UI.gold);
    } else if(!z.ok&&!Object.keys(z.w).length){
        tx('Joystick: selecionar · × confirmar',W/2,336,11,ARCADE_UI.muted,'center');
    }
}

function drawHouse(){ // Interior da casa em Ipanema (diálogos e cena final)
    const fl=290;
    // Novo background nos diálogos: interior da casa do gato com vista direta para a praia de Ipanema
    g.fillStyle='#e9d9b8'; g.fillRect(0,0,W,fl);
    g.fillStyle='#8b5a2b'; g.fillRect(0,fl,W,H-fl); g.fillStyle='#74481f'; for(let x=0;x<W;x+=48) g.fillRect(x,fl,2,H-fl);
    g.fillStyle='#6b4220'; g.fillRect(0,fl,W,4);
    const wx=468, wy=20, ww=152, wh=170;
    g.fillStyle='#6b4a2f'; g.fillRect(wx-6,wy-6,ww+12,wh+12);
    g.save(); g.beginPath(); g.rect(wx,wy,ww,wh); g.clip();
    const sk=g.createLinearGradient(0,wy,0,wy+100); sk.addColorStop(0,'#5cb8ec'); sk.addColorStop(1,'#bfe6ff'); g.fillStyle=sk; g.fillRect(wx,wy,ww,100);
    g.fillStyle='#fff3c4'; g.beginPath(); g.arc(wx+30,wy+30,14,0,7); g.fill();
    g.fillStyle='#5f8a6a'; g.beginPath(); g.moveTo(wx+80,wy+104); g.lineTo(wx+105,wy+58); g.lineTo(wx+118,wy+74); g.lineTo(wx+136,wy+52); g.lineTo(wx+ww+10,wy+104); g.fill(); // Dois Irmãos
    g.fillStyle='#3f93c9'; g.fillRect(wx,wy+100,ww,34);
    g.fillStyle='#fff'; for(let i=0;i<6;i++) g.fillRect(wx+((i*37+FXFR()*.3)%ww),wy+108+(i%3)*9,14,2);
    g.fillStyle='#f1d9a0'; g.fillRect(wx,wy+134,ww,wh-134);
    g.fillStyle='#7a5a2f'; g.fillRect(wx+30,wy+96,5,60); g.fillStyle='#2f8f4a'; g.fillRect(wx+8,wy+90,44,6); g.fillRect(wx+16,wy+82,28,6); g.fillRect(wx+22,wy+76,16,6);
    g.restore();
    g.fillStyle='#6b4a2f'; g.fillRect(wx+ww/2-2,wy,4,wh); g.fillRect(wx,wy+wh/2-2,ww,4);
    g.fillStyle='#c0504d'; g.fillRect(wx-20,wy-8,14,wh+24); g.fillRect(wx+ww+6,wy-8,14,wh+24);
    tx('Ipanema', wx+ww/2, wy+wh+22, 12, '#7a5a2f', 'center');
    g.fillStyle='#5a6fa8'; g.fillRect(30,fl-70,200,70); g.fillStyle='#6f84be'; g.fillRect(40,fl-60,85,40); g.fillRect(135,fl-60,85,40); // sofá
    g.fillStyle='#b5503f'; g.fillRect(40,fl+6,400,24); g.fillStyle='#e8c070'; g.fillRect(40,fl+16,400,4); // tapete
    g.fillStyle='#a0522d'; g.fillRect(420,fl-30,22,30); g.fillStyle='#2f8f4a'; g.fillRect(416,fl-58,10,28); g.fillRect(430,fl-66,10,36); // vaso
    g.fillStyle='#f0e4b8'; g.fillRect(40,40,60,46); g.strokeStyle='#8b5a2b'; g.strokeRect(40.5,40.5,59,45); // quadro
}

function drawCut(){
    const fl=290, t=cut.t;
    drawHouse();
    if(cut.i>=2){ // Mapa em alta resolução (MAP_HD 640x360 reduzido: bordas nítidas)
        
        const m=cut.i==2?Math.min(1,t/45):1, e=m*m*(3-2*m), mw=60+180*e, mh=mw*.5625, mx=470+(190-470)*e, my=150+(14-150)*e; // o gato sábio entrega o mapa (com X no Ártico)
        g.fillStyle='#8b5a2b'; g.fillRect(mx-4,my-4,mw+8,mh+8); g.drawImage(MAP_HD,mx,my,mw,mh);
    }

    if(cut.i==1 && t<TORN && !S.calm){ /* ACESSIBILIDADE: sem tornado giratório */
        const sc=Math.min(1,t/15,(TORN-t)/15);
        for(let k=0; k<10; k++){
            g.fillStyle=k%2?'rgba(205,214,232,.85)':'rgba(160,172,196,.85)'; const w=(10+k*7)*sc;
            g.fillRect(456+Math.sin(t*.6+k*.8)*(3+k)*sc-w/2, fl-8-k*13*sc, w, 9);
        }
    }
    if(cut.i>=2 || (cut.i==1 && t>=TORN)){
        g.save(); g.globalAlpha=cut.i==1?Math.min(1,(t-TORN)/10):1;
        g.translate(520,fl-112); g.scale(-1,1); spr(cat('sabio','sit',Math.floor(fr/30)%2),0,0,128,128); /* v3.5: gato sábio (antes: mago) */ g.restore();
    }
    spr(cat(S.catSkin,'sit',Math.floor(fr/30)%2), 90,fl-112, 128,128);
    if(C[cut.i].bub){ const prev=cut.i>0&&C[cut.i-1].bub; drawFlashback(prev?1:Math.max(0,Math.min(1,(t-6)/14)), C[cut.i].bub==2?1:0); } // flashback do Cachorrão
    
    faixaArcade(20,H-98,600,84);
    const s=C[cut.i]; voice(chars(),s.t.length,s.w=='b'?1:.7); tx(s.w=='b'?'Gato':'Gato Sábio', 32,H-80, 13, s.w=='b'?'#f0a8f0':'#c58bff');
    const fs=14; wrap(s.t.slice(0,chars()),570,fs).forEach((l,i)=>tx(l, 32,H-58+i*(fs+(S.big?9:4)), fs));
    if(chars()>=s.t.length && FXBLINK(60,40)) tx('× Avançar', 580,H-24, 11, '#fff', 'center');
}

function drawCut2(){
    const t=cut.t/260, gr=g.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#f08a4b'); gr.addColorStop(1,'#ffe6a8');
    g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle='#fff3c4'; g.beginPath(); g.arc(520,80,30,0,7); g.fill();
    g.fillStyle='#d9a566'; g.beginPath(); g.moveTo(60,300); g.lineTo(150,220); g.lineTo(240,300); g.fill();
    g.fillStyle='#555a66'; g.fillRect(0,300,W,60); g.fillStyle='#fff';
    for(let i=0;i<W;i+=60) g.fillRect(i,326,30,4);
    
    g.fillStyle='#8a93a6'; g.fillRect(440,252,150,48);
    g.fillStyle='#cfe3ff'; for(let i=0;i<5;i++) g.fillRect(452+i*28,262,16,12);
    tx('Aeroporto do Cairo', 515, 244, 12, '#fff', 'center');

    arrive(t,'Chegando ao Cairo, Egito...'); // avião padronizado
}

function drawCut3(){
    const t=cut.t/260, gr=g.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#5a9bd8'); gr.addColorStop(1,'#e4f0ff');
    g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle='#fff9d6'; g.beginPath(); g.arc(560,70,26,0,7); g.fill();
    g.fillStyle='rgba(255,255,255,.85)';
    [[70,80,40],[300,60,34],[440,110,30]].forEach(([x,y,s])=>{ g.fillRect(x,y,s*2,s*.3); g.fillRect(x+s*.4,y-s*.2,s,s*.3); });
    for(let i=0;i<22;i++){
        const x=i*30-10, h=30+(i*29)%26, y=262-h;
        g.fillStyle=['#f3e6c8','#ecd2a8','#f2dcd3','#d3e2ea'][i%4]; g.fillRect(x,y,28,h+40);
        g.fillStyle='#c8553d'; g.beginPath(); g.moveTo(x-2,y); g.lineTo(x+14,y-9); g.lineTo(x+30,y); g.fill();
        g.fillStyle='#7a8a99'; g.fillRect(x+6,y+8,5,7); g.fillRect(x+17,y+8,5,7);
    }
    g.fillStyle='#e8ecef'; g.fillRect(82,146,16,120); g.fillStyle='#9fc4de'; g.fillRect(72,126,36,20);
    g.fillStyle='#d9dfe4'; g.fillRect(68,120,44,6); g.fillStyle='#89'; g.fillRect(89,102,2,18);
    g.fillStyle='#d8dde2'; g.fillRect(220,226,410,10);
    g.fillStyle='#8fb8d6'; g.fillRect(236,236,380,60);
    g.fillStyle='#e9eef2'; for(let x=236;x<616;x+=38) g.fillRect(x,236,3,60);
    g.fillStyle='#1d3f73'; g.fillRect(236,208,380,18);
    tx('AEROPORTO HUMBERTO DELGADO · LISBOA', 426,221, 11, '#fff', 'center');
    g.fillStyle='#555'; g.fillRect(222,170,2,56);
    g.fillStyle='#006600'; g.fillRect(224,170,9,12); g.fillStyle='#ff0000'; g.fillRect(233,170,15,12);
    g.fillStyle='#ffd400'; g.beginPath(); g.arc(233,176,3,0,7); g.fill();
    g.fillStyle='#4a4f5a'; g.fillRect(0,296,W,64); g.fillStyle='#fff';
    for(let i=0;i<W;i+=60) g.fillRect(i,326,30,4);
    arrive(t,'Chegando a Lisboa, Portugal...'); // avião padronizado
}

// Entrada de avião no Nível 1: chegada ao Rio de Janeiro
function drawCut1(){
    const t=cut.t/260, gr=g.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#5cb8ec'); gr.addColorStop(1,'#ffe0a8'); g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle='#fff3c4'; g.beginPath(); g.arc(520,80,30,0,7); g.fill();
    g.fillStyle='#3f93c9'; g.fillRect(0,250,W,50);
    g.fillStyle='#7d8f7a'; g.beginPath(); g.moveTo(40,250); g.lineTo(70,190); g.lineTo(130,175); g.lineTo(170,250); g.fill(); // Pão de Açúcar
    g.fillStyle='#6a8f6e'; g.beginPath(); g.moveTo(180,250); g.lineTo(240,200); g.lineTo(330,250); g.fill();
    g.fillStyle='#555a66'; g.fillRect(0,300,W,60); g.fillStyle='#fff'; for(let i=0;i<W;i+=60) g.fillRect(i,326,30,4);
    g.fillStyle='#8a93a6'; g.fillRect(440,252,150,48); g.fillStyle='#cfe3ff'; for(let i=0;i<5;i++) g.fillRect(452+i*28,262,16,12);
    tx('Aeroporto do Galeão', 515, 244, 12, '#fff', 'center');
    arrive(t,'Chegando ao Rio de Janeiro, Brasil...'); // avião padronizado
}

// Instanciação da fase Japão: cenário de chegada ao Japão
function drawCut4(){
    const t=cut.t/260, gr=g.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#f5a3b8'); gr.addColorStop(1,'#fff0d6'); g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle='#e0302f'; g.beginPath(); g.arc(520,80,30,0,7); g.fill();
    drawFuji(210,300,420,200);
    for(let i=0;i<5;i++){ const x=300+i*60; g.fillStyle='#6b4a2f'; g.fillRect(x-3,262,6,38); g.fillStyle='#f6b3c8'; g.beginPath(); g.arc(x,252,20,0,7); g.fill(); }
    g.fillStyle='#555a66'; g.fillRect(0,300,W,60); g.fillStyle='#fff'; for(let i=0;i<W;i+=60) g.fillRect(i,326,30,4);
    g.fillStyle='#8a93a6'; g.fillRect(440,252,150,48); g.fillStyle='#cfe3ff'; for(let i=0;i<5;i++) g.fillRect(452+i*28,262,16,12);
    tx('Aeroporto de Tóquio', 515, 244, 12, '#fff', 'center');
    arrive(t,'Chegando ao Japão...'); // avião padronizado
}

// Entrada de avião na Fase 5: chegada ao Ártico
function drawCut5(){
    const t=cut.t/260, gr=g.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#0d1b3a'); gr.addColorStop(1,'#2a7c8c'); g.fillStyle=gr; g.fillRect(0,0,W,H);
    for(let i=0;i<3;i++){ g.fillStyle=`rgba(80,255,170,${.12+i*.03})`; for(let x=0;x<W;x+=8) g.fillRect(x,40+i*22+Math.sin(x*.02+FXFR()*.02+i)*14,8,40); }
    g.fillStyle='#bfe0f2'; g.beginPath(); g.moveTo(30,300); g.lineTo(120,200); g.lineTo(210,300); g.fill();
    g.fillStyle='#fff'; g.beginPath(); g.moveTo(120,200); g.lineTo(100,225); g.lineTo(140,225); g.fill();
    g.fillStyle='#eaf6ff'; g.fillRect(0,300,W,60); g.fillStyle='#9fc3da'; for(let i=0;i<W;i+=60) g.fillRect(i,326,30,4);
    g.fillStyle='#8a93a6'; g.fillRect(440,252,150,48); g.fillStyle='#cfe3ff'; for(let i=0;i<5;i++) g.fillRect(452+i*28,262,16,12);
    tx('Estação Polar do Ártico', 515, 244, 12, '#fff', 'center');
    arrive(t,'Chegando ao Ártico...'); // avião padronizado
}

// Cutscene final e transição para Ipanema: diálogo -> novelo gigante -> avião -> casa -> encerramento
let fin={t:0,i:0,ph:'dlg'};
const FD=[
    {w:'p',t:'Anakim! Encontrei o último Fio Dourado!'},
    {w:'a',t:'Muito bem, viajante. Cada fio guarda o que você aprendeu pelo mundo.'},
    {w:'a',t:'Una todos eles e o Novelo Dourado Gigante será formado.'},
    {w:'p',t:'Então vamos juntá-los!'}
];
const finChars=()=>Math.max(0,Math.floor(fin.t*.8));
// ===== v3.5 · BUGFIX CUTSCENE FINAL (diálogo com Anakim): jogador SENTADO no chão durante TODO o diálogo =====
// Antes o gato ficava "congelado" na última pose do mapa (correndo/pulando). Agora: velocidade zero, pé no chão e pose 'sit' (ver drawLevel: p.sentado).
function sentarJogadorFinal(){
    if(!L||!L.p) return; const p=L.p;
    p.vx=0; p.vy=0; p.ax=0; p.on=1; p.inv=0; p.sentado=1;        // exemplo do pedido: velocidade 0 + pose "sentado"
    let chao=null; for(const [x,y,w] of plats){ if(p.x+p.w>x && p.x<x+w && y>=p.y+p.h-6 && (chao===null||y<chao)) chao=y; }
    if(chao!==null) p.y=chao-p.h;                                 // assenta no chão/plataforma logo abaixo (nunca no ar)
    if(AK) p.face=AK[0]>=p.x?1:-1;                                // olha para o Anakim
}
// ===== v3.5 · BUGFIX MODO DEV (tela preta no chefe -> final): pré-carrega/renderiza na memória o Ártico, o Cachorrão e os sprites antes da cena =====
function aquecerCenaBoss(){
    try{
        if(!IMG.dog1||!IMG.catrun) console.warn('Assets ainda não carregados (dog1/catrun).');
        bossBase(); for(let f=0;f<RUN_N;f++){ bossFrame(f,0); bossFrame(f,1); } bossFrame(0,2);   // Cachorrão (todos os quadros + flash + silhueta)
        const sk=S.catSkin; cat(sk,'sit',0); cat(sk,'sit',1); cat(sk,'jump',0); for(let f=0;f<CAT_RUN_N;f++) cat(sk,'run',f);  // gato do jogador
        cat('siames','sit',0); cat('siames','sit',1);                                              // Anakim
        for(let f=0;f<RUN_N;f++) dogSpr(5,f,0);                                                    // cães do Ártico
        if(L){ const m0=S.m; S.m='play'; try{ drawLevel(); } finally { S.m=m0; } }                 // pré-desenho do cenário do Ártico (popula caches de textura/props)
    }catch(e){ console.warn('aquecerCenaBoss falhou (o jogo segue):',e); }
}
function startFinal(){ L.tt=0; L.t=Math.max(L.t,60); fin={t:0,i:0,ph:'dlg'}; S.m='final'; sentarJogadorFinal(); say(FD[0].t); } // v3.5: L.t>=60 evita o fade preto; jogador sentado
function advFin(){
    if(fin.ph=='glory'){ if(fin.t>150) fin.t=Math.max(fin.t,GLORY_T-40); return; } // permite pular a glória (depois de 2,5 s)
    if(fin.ph!='dlg') return;
    const s=FD[fin.i];
    if(finChars()<s.t.length){ fin.t=s.t.length/.8+1; return; }
    fin.i++; fin.t=0;
    if(fin.i>=FD.length){ fin.ph='ball'; fin.t=0; } else say(FD[fin.i].t);
}
function finStep(){ // Timeline: dlg (manual) -> ball 360f -> plane 330f -> home 360f -> end
    fin.t++; if(L) L.t++; // v3.5: L.t continua contando (respiração do sprite sentado)
    if(fin.ph=='dlg') sentarJogadorFinal(); // v3.5: mantém o jogador sentado durante o diálogo com Anakim
    if(fin.ph=='ball' && fin.t>360){ fin.ph='plane'; fin.t=0; }
    else if(fin.ph=='plane'){ if(fin.t==120){ L.done=1; addScore(20); } /* +20 fase final */ if(fin.t>330){ fin.ph='home'; fin.t=0; say('De volta à casa, em Ipanema.'); } }
    else if(fin.ph=='home' && fin.t>360){ fin.ph='glory'; fin.t=0; say((SKIN_NAME[S.catSkin]||'Herói')+', o herói que resgatou o maior novelo do mundo!'); } // depois da casa: exaltação do gato do jogador
    else if(fin.ph=='glory' && fin.t>GLORY_T){ fin.ph='credits'; fin.t=0; anunciarCreditos(); }
}
function drawGiantFinal(t,demo){ // Todos os fios coletados se juntam e formam o novelo dourado gigante
    const ids=demo?[0,1,2,3,4]:S.fios.map((v,i)=>v?i:-1).filter(i=>i>=0), cx=W/2, cy=H/2-10;
    if(t<150){
        const m=t/150, k=m*m*(3-2*m);
        ids.forEach((_,j)=>{ const a=j/ids.length*6.283+t*.02, r=230*(1-k); drawFio(cx+Math.cos(a)*r, cy+Math.sin(a)*r*.6, 2); });
    } else {
        const r=Math.min(80,18+(t-150)*.35);
        g.fillStyle='rgba(255,224,138,.25)'; g.beginPath(); g.arc(cx,cy,r+14+Math.sin(t*.1)*4,0,7); g.fill();
        drawBall(cx,cy,r);
        if(t>260) tx('Novelo Dourado Gigante!', cx, cy+r+34, 20, '#e8b8f8', 'center');
    }
}
function drawHome(){
    drawHouse();
    spr(cat(S.catSkin,'sit',Math.floor(fr/30)%2), 90,162, 128,128);
    drawBall(300,268,24);
    faixaArcade(20,H-98,600,84);
    tx('Ipanema', 32,H-80, 13, '#f0a8f0'); voice(Math.floor(fin.t*.8),84,1); // miados no diálogo
    wrap('De volta em casa, em Ipanema. Com o Novelo Dourado Gigante, a aventura chegou ao fim.'.slice(0,Math.floor(fin.t*.8)),570,14).forEach((l,i)=>tx(l, 32,H-58+i*(S.big?24:18), 14));
    if(fin.t<40){ g.fillStyle=`rgba(0,0,0,${1-fin.t/40})`; g.fillRect(0,0,W,H); }
}
function drawEnd(){ // Tela de encerramento com a logo
    const gr=g.createRadialGradient(W/2,150,20,W/2,150,360); gr.addColorStop(0,'#2a0d47'); gr.addColorStop(1,'#07040d');
    g.fillStyle=gr; g.fillRect(0,0,W,H);
    tx(LOGO, W/2+3,113, 58, '#681898', 'center'); tx(LOGO, W/2,110, 58, '#e8b8f8', 'center'); // logo de encerramento
    drawImg('logo',46,70,76); drawImg('shield5',W-46,70,70); // IMAGE MAPPING: logo e escudo no encerramento
    tx('Em Busca do Fio Sagrado', W/2,142, 16, '#f6e9ff', 'center');
    ['banguela','branco','luke','poseidon','siames'].forEach((n,i)=>spr(cat(n,'sit',Math.floor((fr+i*15)/30)%2), W/2+(i-2)*110-48, 150, 96, 96)); // gatos 128px reduzidos p/ caber
    drawBall(W/2,275,20);
    tx('Obrigado por jogar!  Pontuação final: '+fmtScore(), W/2,318, 14, '#fff', 'center');
    // Os créditos já foram exibidos antes do ranking. Agora o jogador pode voltar ou reiniciar.
    // e SEM tocar no Ranking Top 10 (RANK/localStorage permanecem intactos).
    btn(W/2-175, 326, 170, 28, 'Jogar novamente', startGame /* startGame() chama resetJogoLimpo() */, '#8a2be2', 'Jogar novamente');
    btn(W/2+5, 326, 170, 28, 'Menu principal', voltarMenuLimpo, null, 'Menu principal'); // soft reset + retorno suave (fade) ao Menu Principal
}
function drawFinal(){
    if(fin.ph=='credits') return drawCredits(true);
    if(fin.ph=='home') return drawHome();
    if(fin.ph=='glory') return drawGlory();
    if(fin.ph=='end') return drawEnd();
    if(fin.ph=='name') return drawName(); // seleção de 3 caracteres
    if(fin.ph=='rank') return drawRank(); // Top 10
    drawLevel();
    if(fin.ph=='dlg'){
        g.save(); g.translate(0,-248); // v3.5: caixa de diálogo do Anakim movida para o TOPO (antes cobria o gato sentado e o Anakim)
        faixaArcade(20,H-98,600,84);
        const s=FD[fin.i]; voice(finChars(),s.t.length,s.w=='p'?1:.65); tx(s.w=='p'?SKIN_NAME[S.catSkin]:'Anakim', 32,H-80, 13, s.w=='p'?'#f0a8f0':'#c58bff');
        wrap(s.t.slice(0,finChars()),570,14).forEach((l,i)=>tx(l, 32,H-58+i*(S.big?24:18), 14));
        if(finChars()>=s.t.length && FXBLINK(60,40)) tx('× Avançar', 580,H-24, 11, '#fff', 'center');
        g.restore();
    } else if(fin.ph=='ball'){
        g.fillStyle='rgba(12,5,26,.85)'; g.fillRect(0,0,W,H); drawGiantFinal(fin.t);
    } else { // Avião resgata o jogador no templo
        const t=fin.t, px=L.p.x+13-Math.round(L.cam.x)-30, gy=L.p.y+28-Math.round(L.cam.y)-16;
        let x,y;
        if(t<170){ const e=Math.min(1,t/110), k=1-(1-e)*(1-e); x=-100+(px+100)*k; y=gy; }
        else { const f=t-170; x=px+f*f*.1; y=gy-f*.8; }
        drawPlane(x+30,y+16);
    }
}

function drawTitle(){
    fundoArcade(true);
    fioDecorativo(W/2,18,182);
    tx('Is Five Cats:', W/2,50, 34, '#e8b8f8', 'center');
    tx('Em Busca do Fio Sagrado', W/2,78, 16, '#f6e9ff', 'center');
    drawImg('logo',92,150,118); drawImg('five',W-92,150,72); // IMAGE MAPPING: logo e "5" com patinhas no menu
    // ★ v4.1 · MENU PRINCIPAL UNIFICADO E SIMÉTRICO (sem créditos): tudo centralizado em W/2
    // ===== v4.0 · SELEÇÃO DE DIFICULDADE (antes de a partida iniciar): Fácil 6º/7º · Médio 8º/9º · Difícil Ensino Médio =====
    { const bw=104, gp=6, bx0=Math.round((W-(3*bw+2*gp))/2);
      DIFS.forEach((d,i)=>{ const x=bx0+i*(bw+gp), sel=S.dif==d.k;
          btn(x,86,bw,22,d.nome.toUpperCase(),()=>{ S.dif=d.k; try{ localStorage.setItem('ifc_dif',d.k); }catch(e){} beep(900,.1); say('Dificuldade '+d.nome+': '+d.desc); }, sel?'#8a2be2':null, 'Dificuldade '+d.nome+': '+d.desc);
          if(sel){ g.strokeStyle='#ffd36b'; g.lineWidth=2; g.strokeRect(x-1,85,bw+2,24); g.lineWidth=1; } });
      tx(difInfo(S.dif).desc, W/2, 120, 10, '#c9b6e8', 'center'); }
    btn(W/2-110, 134, 220, 34, 'JOGAR  ▶', startGame, '#8a2be2', 'Jogar. Inicia a partida com o tutorial antes da fase 1'); // Iniciar Partida (Tutorial/Level 0 -> Fase 1)
    btn(W/2-110, 176, 106, 30, 'RANKING TOP 10', ()=>{ cur=null; S.rkBack='title'; S.m='rankview'; }, null, 'Ranking Top 10');
    btn(W/2+4,   176, 106, 30, 'CONFIGURAÇÕES', ()=>{ S.prevM='title'; S.m='set'; }, null, 'Configurações');
    btn(W/2-110, 214, 106, 30, 'CRÉDITOS', abrirCreditos, null, 'Créditos');
    btn(W/2+4, 214, 106, 30, 'MODO DEV', ()=>{ devShow(); }, '#3a2f4a', 'Modo desenvolvedor. Pede a senha'); // abre o painel (senha 1319# -> Banco de Perguntas CRUD)
    tx('v'+GAME_VERSION, W-8,H-6, 10, '#7d62a8', 'right');
    tx('Joystick: navegar · X: pular/confirmar · Quadrado: atacar · Triângulo: progresso · Estrela: pausa',W/2,255,S.big?8:10,ARCADE_UI.muted,'center');
    
    SKINS.filter(isUnlocked).forEach((n,i,arr)=>{ // Seletor com Luke e Poseidon desbloqueados
        const cx = W/2 + (i-(arr.length-1)/2)*90;
        const isSel = S.catSkin == n;
        molduraPixel(cx-34,H-81,68,72,isSel?'#51238a':ARCADE_UI.panel,isSel?ARCADE_UI.gold:ARCADE_UI.edge,5);
        const sk={x:cx-30, y:H-75, w:60, h:60, fn:()=>{ S.catSkin=n; beep(900,.1); say('Personagem alterado para ' + SKIN_NAME[n]); }, l:'Personagem '+SKIN_NAME[n], v:'Personagem '+SKIN_NAME[n], nav:true}; UI.push(sk); // nav: skins também recebem foco do teclado
        if(KN.on&&KN.key===kbChave(sk)){ g.strokeStyle='#ffd36b'; g.lineWidth=3; g.strokeRect(cx-34,H-79,68,68); g.lineWidth=1; }
        spr(cat(n,'sit',Math.floor((fr+i*20)/30)%2), cx-32, H-80, 64, 64);
        tx(SKIN_NAME[n], cx, H-12, 11, isSel?ARCADE_UI.gold:ARCADE_UI.muted, 'center');
    });
}

function drawSet(){
    fundoArcade(true);
    faixaArcade(108,27,424,328);
    fioDecorativo(W/2,83,146);
    tx('Configurações', W/2,70, 26, '#e8b8f8', 'center');
    
    [['Som','snd'],['Texto grande','big'],['Reduzir efeitos visuais','calm'],['Leitura em voz alta','voz'],['Vibração','vib']].forEach(([l,k],i)=>{
        btn(130, 100+i*40, 380, 32, l+': '+(S[k]?'LIGADO':'desligado'), ()=>{
            S[k] = S[k]?0:1; 
            if(k=='big'){ document.body.classList.toggle('big',!!S.big); say(S[k] ? 'Texto grande ativado' : 'Texto normal ativado'); } // texto grande também no HTML
            if(k=='voz'&&S.voz) say('Leitura ativada'); 
            if(k=='vib') vib(80);
            if(k=='calm'){ document.body.classList.toggle('calm',!!S.calm); try{ localStorage.setItem('ifc_calm',S.calm?'1':'0'); }catch(e){} say(S.calm?'Efeitos visuais reduzidos ativados':'Efeitos visuais normais'); } // ACESSIBILIDADE: Redução de Efeitos Visuais
        }, S[k]?'#8a2be2':null, `Alternar ${l}`);
    });
    tx('Reduzir efeitos: sem partículas, brilhos, piscadas e tremores.', W/2,308, 10, '#b79be0', 'center');
    btn(250, 316, 140, 34, 'Voltar', backSet, null, 'Voltar para o menu');
}

// v3.3: a antiga tela "Banco de Perguntas" desenhada no Canvas foi removida; ver o módulo "BANCO DE PERGUNTAS INDEPENDENTE + LOCALSTORAGE" no fim do script.

// ===== FLASHBACK DO GATO SÁBIO: balão de pensamento mostrando o Cachorrão cobiçando o Novelo Dourado Gigante =====
// rev=0: o vilão aparece só como silhueta sombria | rev=1: totalmente revelado, avançando para pegar o novelo
function drawFlashback(a,rev){
    const cx=532, cy=92+Math.sin(FXFR()/22)*2, rx=88, ry=56;
    g.save(); g.globalAlpha=a; g.fillStyle='#f6e9ff'; g.strokeStyle='#8a5ec0'; g.lineWidth=3;
    [[508,168,7],[493,177,5],[481,184,3.4]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.stroke(); g.fill(); }); // bolinhas do "pensamento" até a cabeça do gato sábio
    g.beginPath(); for(let i=0;i<14;i++){ const t=i/14*6.2832, x=cx+Math.cos(t)*rx, y=cy+Math.sin(t)*ry; g.moveTo(x+14,y); g.arc(x,y,14,0,7); }
    g.moveTo(cx+rx,cy); g.ellipse(cx,cy,rx,ry,0,0,7); g.stroke(); g.fill();                                             // nuvem
    g.save(); g.beginPath(); g.ellipse(cx,cy,rx-7,ry-7,0,0,7); g.clip();                                                 // tela do flashback
    const sg=g.createLinearGradient(0,cy-ry,0,cy+ry); sg.addColorStop(0,'#1a0833'); sg.addColorStop(1,'#5a229a'); g.fillStyle=sg; g.fillRect(cx-rx,cy-ry,rx*2,ry*2);
    const gy=cy+ry-18, yx=cx+50, yy=cy-4+Math.sin(FXFR()/14)*4;
    g.fillStyle='rgba(255,214,107,.14)'; g.beginPath(); g.arc(yx,yy,34+Math.sin(FXFR()/10)*3,0,7); g.fill();
    g.fillStyle='rgba(0,0,0,.35)'; g.fillRect(cx-rx,gy,rx*2,24);
    const sc=.72, lunge=rev?Math.max(0,Math.sin(FXFR()/16))*12:0, f=rev?Math.floor(FXFR()/5)%RUN_N:0; // com o corpo revelado, ele avança correndo atrás do novelo
    g.imageSmoothingEnabled=false; g.drawImage(bossFrame(f,rev?0:2),cx-70+lunge,gy-61*sc,100*sc,64*sc); 
    if(rev){ const ex=cx-70+lunge+(8+64)*sc, ey=gy-61*sc+20*sc; g.fillStyle='#ff2a2a'; g.fillRect(ex,ey,3,3); g.fillRect(ex+8,ey+1,3,3); } // olhar cobiçoso
    drawBall(yx,yy,14);
    g.fillStyle='#fff3b0'; for(let i=0;i<(S.calm?0:3);i++){ const t=fr/18+i*2.1; /* ACESSIBILIDADE: sem brilhos */ g.fillRect(yx+Math.cos(t)*26-1,yy+Math.sin(t)*18-1,3,3); }   // brilhos do novelo
    g.fillStyle='rgba(200,150,80,.14)'; g.fillRect(cx-rx,cy-ry,rx*2,ry*2);                                               // sépia de lembrança
    g.fillStyle='rgba(0,0,0,.08)'; for(let y=cy-ry;y<cy+ry;y+=(S.calm?9999:3)) g.fillRect(cx-rx,y,rx*2,1);
    const vg=g.createRadialGradient(cx,cy,20,cx,cy,rx); vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(0,0,0,.5)'); g.fillStyle=vg; g.fillRect(cx-rx,cy-ry,rx*2,ry*2);
    tx('flashback',cx,cy+ry-12,9,'#e8b8f8','center');
    g.restore(); g.restore();
}

// ===== CENA DESTACADA DE ENCERRAMENTO: o gato escolhido pelo jogador é exaltado pelo resgate do maior novelo do mundo =====
const GLORY_T=640;
function drawGlory(){
    const t=fin.t, name=SKIN_NAME[S.catSkin]||'Herói', cx=W/2, fy=272, rg=Math.min(1,t/120);
    const bgG=g.createLinearGradient(0,0,0,H); bgG.addColorStop(0,"#0c0618"); bgG.addColorStop(.6,"#2a0d47"); bgG.addColorStop(1,"#4a1380"); g.fillStyle=bgG; g.fillRect(0,0,W,H);
    g.save(); g.translate(cx,150); for(let i=0;i<(S.calm?0:14);i++){ /* ACESSIBILIDADE: sem raios girando */ const a=i/14*6.2832+t*.005; g.fillStyle=`rgba(255,214,107,${(.10+.05*Math.sin(t*.04+i))*rg})`; g.beginPath(); g.moveTo(0,0); g.lineTo(Math.cos(a-.07)*520,Math.sin(a-.07)*520); g.lineTo(Math.cos(a+.07)*520,Math.sin(a+.07)*520); g.closePath(); g.fill(); } g.restore(); // raios dourados girando
    const gl=g.createRadialGradient(cx,140,10,cx,140,190); gl.addColorStop(0,`rgba(255,224,138,${.38*rg})`); gl.addColorStop(1,'rgba(255,224,138,0)'); g.fillStyle=gl; g.fillRect(0,0,W,H);
    g.fillStyle='#1a0833'; g.fillRect(0,fy,W,H-fy); g.fillStyle='#8a1f3a'; g.fillRect(0,fy+4,W,26); g.fillStyle='#ffd36b'; g.fillRect(0,fy+4,W,2); g.fillRect(0,fy+30,W,2); // palco + tapete vermelho
    [[90,6,'#6b5420'],[66,14,'#8a74b0'],[44,22,'#b89a5a']].forEach(([hw,h,c])=>{ g.fillStyle=c; g.fillRect(cx-hw,fy-h,hw*2,h); g.fillStyle='#ffd36b'; g.fillRect(cx-hw,fy-h,hw*2,2); }); // pedestal em degraus
    const cheer=t>128, crowd=['sabio','siames','banguela','branco','luke','poseidon'].filter(n=>n!=S.catSkin).slice(0,5), CX=[64,144,224,418,498];
    crowd.forEach((n,i)=>{ // plateia: antes curvada em reverência, depois pulando de alegria
        const hop=(cheer&&!S.calm)?Math.abs(Math.sin((t+i*17)/8))*14:0, base=290-hop, sq=cheer?1:.92;
        g.save(); g.translate(CX[i],base); g.scale(1,sq); spr(cat(n,'sit',Math.floor((t+i*15)/30)%2),-42,-81.4,84,84); g.restore();
        if(cheer&&(t+i*23)%120<40) tx('Miau!',CX[i],base-96,11,'#fff','center');
    });
    if(t>130&&!S.calm) for(let i=0;i<60;i++){ /* ACESSIBILIDADE: sem confete */ const sp=1+(i%5)*.35, y=((t-130)*sp+i*41)%(H+30)-15, x=(i*97)%W+Math.sin((t+i*9)/18)*14; g.fillStyle=['#ffd36b','#f0a8f0','#8a2be2','#fff','#7fe0ff'][i%5]; g.fillRect(Math.round(x),Math.round(y),4,6); } // confete
    // herói: corre até o palco com o ciclo de corrida, salta no pedestal e é coroado de luz
    const yb=fy+20, yt=fy-22, e=Math.min(1,t/100), hx=t<100?-70+(cx+70)*(1-(1-e)*(1-e)):cx, hop=Math.min(1,Math.max(0,(t-100)/22));
    const hy=yb+(yt-yb)*hop-Math.sin(Math.PI*hop)*36, pose=t<100?'run':(t<122?'jump':'sit');
    const fr2=pose=='run'?Math.floor((hx+100)/9)%CAT_RUN_N:Math.floor(t/30)%2; // quadro do spritesheet pela posição
    g.fillStyle='rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(hx,(t<100?yb:yt)+4,46,8,0,0,7); g.fill();
    spr(cat(S.catSkin,pose,fr2),hx-75,hy-145.3,150,150);
    if(t>=122){ // halo + estrelinhas
        g.strokeStyle=`rgba(255,224,138,${.6+(S.calm?0:.3*Math.sin(t/8))})`; g.lineWidth=3; g.beginPath(); g.ellipse(hx,yt-132,30,8,0,0,7); g.stroke(); g.lineWidth=1;
        for(let i=0;i<(S.calm?0:6);i++){ const a=t/20+i*1.05; g.fillStyle='#fff3b0'; g.fillRect(hx+Math.cos(a)*62-2,yt-80+Math.sin(a)*46-2,4,4); }
    }
    if(t>150){ // o Novelo Dourado Gigante desce do céu e flutua sobre o herói
        const k=Math.min(1,(t-150)/60), ey=1-(1-k)*(1-k), by=-30+(yt-168+30)*ey+Math.sin(t/14)*3;
        g.fillStyle='rgba(255,224,138,.28)'; g.beginPath(); g.arc(hx,by,34+Math.sin(t/9)*4,0,7); g.fill(); drawBall(hx,by,22);
    }
    if(t>175){ const pop=Math.max(0,10-(t-175)/3); tx('GLÓRIA A '+name.toUpperCase()+'!',cx,40,Math.round(28+pop),'#ffe08a','center'); }
    const lines=[[200,'O herói que resgatou o maior novelo do mundo!'],[340,'Todos os gatos celebram a sua coragem e a sua sabedoria!'],[480,name+': lenda do Novelo Dourado Gigante!']];
    let cur2=null; lines.forEach(l=>{ if(t>=l[0]) cur2=l; });
    if(cur2){ g.fillStyle='#14082acc'; g.fillRect(40,H-50,560,34); g.strokeStyle='#ffd36b'; g.strokeRect(40.5,H-49.5,559,33); tx(cur2[1].slice(0,Math.floor((t-cur2[0])*1.4)),cx,H-28,15,'#fff','center'); }
    if(t<40){ g.fillStyle=`rgba(0,0,0,${1-t/40})`; g.fillRect(0,0,W,H); }
    if(t>GLORY_T-40){ g.fillStyle=`rgba(0,0,0,${(t-(GLORY_T-40))/40})`; g.fillRect(0,0,W,H); }
}


// ===== DEV MODE: Autenticação 1319# + Painel do Desenvolvedor =====
// Observação: a senha é verificada no próprio navegador (jogo de arquivo único); serve como trava de acesso, não como segurança real.
const DEV_PASS='1319#'; let devAuth=false, devOpen=false, devRkArm=0;
const $d=id=>document.getElementById(id);
function devView(){ $d('dev-auth').hidden=devAuth; $d('dev-panel').hidden=!devAuth; $d('dev-err').textContent=''; $d('dev-msg').textContent='';
    if(devAuth){ devFill(); setTimeout(()=>{ const b=$d('dev-levels').querySelector('button'); if(b) b.focus(); },30); } else { // painel aberto: foco no 1º botão (teclado)
        $d('dev-pass').value=''; setTimeout(()=>$d('dev-pass').focus(),30); } }
function devShow(){ devClearInput(); devOpen=true; $d('dev-ov').classList.add('on'); devView(); try{ speechSynthesis.cancel(); }catch(e){} } // o jogo fica pausado enquanto o modal está aberto
function devClose(){ devOpen=false; if(typeof Calibracao!=='undefined') Calibracao.fechar(); devRkReset(); $d('dev-ov').classList.remove('on'); $d('dev-pass').value=''; try{ document.activeElement.blur(); }catch(e){} }
function devLogin(){ // DEV MODE: Autenticação 1319#
    if($d('dev-pass').value===DEV_PASS){ devAuth=true; $d('dev-btn').classList.add('ok'); beep(900,.12); devView(); }
    else { $d('dev-err').textContent='Senha incorreta.'; $d('dev-pass').select(); beep(150,.2,'sawtooth'); }
}
// DEBUG: Correção no Modo Dev ---------------------------------------------------------------------------------
// Atalhos agora rodam numa FILA: o modal fecha e a ação executa no início do próximo quadro (devFlush), dentro de try/catch.
// Corrigidos: teclas/botões presos ao abrir o painel, botão do ranking preso em "CONFIRMAR", atalho do chefe sem fios/posição,
// salto para fase sem fios anteriores, clique em fase bloqueada no menu de pausa (TypeError) e falha silenciosa ao apagar o ranking.
let devPend=null, devRkTimer=0;
function devClearInput(){ padSoltarTudo(); Entrada.limpar(); }
function devRkReset(){ devRkArm=0; clearTimeout(devRkTimer); const b=$d('dev-rk'); if(b) b.textContent='Zerar Ranking Top 10'; }
function devRun(fn){ devPend=fn; if(qbOpen) qbShow('game'); devClose(); } // atalho do painel dev fecha o Banco, se aberto                         // enfileira e fecha o modal
function devFlush(){ // executa o atalho pendente num ponto seguro do loop; se falhar, volta ao menu em vez de travar
    if(!devPend) return; const fn=devPend; devPend=null;
    try{ fn(); acumulado=0; }catch(e){ console.error('Modo dev: falha no atalho, voltando ao menu.',e); devRecover(); }
}
function devRecover(){ try{ B=null; L=null; resetMatch(); devClearInput(); }catch(e){} S.m='title'; }
function devPrep(){ // limpa estado transitório (chefe, diálogos, entradas, voz) antes de qualquer atalho
    if(!['play','pause','boss','bpause'].includes(S.m)) resetMatch(); // fora de partida: começa uma partida limpa
    B=null; TU=null; cut={i:0,t:0}; vc=0; devClearInput(); // v3.5: também descarta o tutorial try{ speechSynthesis.cancel(); }catch(e){}
}
function devFios(n,all){ for(let i=0;i<5;i++) if(all||i<n-1) S.fios[i]=1; } // pular de fase = fios das fases anteriores já coletados
function devGoLevel(n){ // DEV MODE: Seleção de Fases (ignora bloqueio)
    n=Math.max(1,Math.min(5,Math.floor(+n)||1));
    devRun(()=>{ devPrep(); setPh(n); S.unlockedPh=Math.max(S.unlockedPh,n); devFios(n); initLevel(false); S.prevM='play'; S.m='play'; });
}
function devGoCave(){ // atalho: Ártico já dentro da caverna (para testar a zona de áudio)
    devRun(()=>{ devPrep(); setPh(5); S.unlockedPh=5; devFios(5); initLevel(false); const p=L.p; p.x=1620; p.y=GY-28; L.cam.x=clamp(p.x+13-W/2,0,WW-W); L.cam.y=clamp(p.y-H*.6,0,WH-H); S.prevM='play'; S.m='play'; });
}
function devGoBoss(){ // atalho para a Boss Fight (estado idêntico ao de quem acabou de pegar o último fio, dentro do templo)
    devRun(()=>{ devPrep(); setPh(5); S.unlockedPh=5; devFios(5,1); initLevel(false); const p=L.p; p.x=TH[0]-13; p.y=GY-28; L.thread=1; L.perfect=1; L.ans=Q.length; L.q=Q.map(()=>1); L.dopen=DR.map(()=>1);
        L.cam.x=clamp(p.x+13-W/2,0,WW-W); L.cam.y=clamp(p.y-H*.6,0,WH-H);
        L.t=Math.max(L.t,60); aquecerCenaBoss(); // v3.5 · BUGFIX tela preta: contador de quadros do nível + pré-carga do Ártico/Boss/sprites ANTES da cena
        startBoss(); });
}
function devSkin(n){ // DEV MODE: troca livre de personagem (valida e aquece o cache dos quadros para não piscar no jogo)
    if(!CATIMG[n]||n=='sabio'){ $d('dev-msg').textContent='Personagem inválido.'; return; }
    S.catSkin=n; try{ cat(n,'sit',0); cat(n,'sit',1); cat(n,'jump',0); for(let f=0;f<CAT_RUN_N;f++) cat(n,'run',f); }catch(e){}
    beep(900,.1); devFill(); $d('dev-msg').textContent='Personagem: '+(SKIN_NAME[n]||n);
}
function devResetRank(){ // DEV MODE: Reset do Ranking (confirmação em dois cliques, sem estado preso)
    const b=$d('dev-rk');
    if(!devRkArm){ devRkArm=1; b.textContent='Clique de novo para CONFIRMAR'; clearTimeout(devRkTimer); devRkTimer=setTimeout(devRkReset,4000); return; }
    devRkReset(); RANK=[]; cur=null; let ok=1; try{ localStorage.setItem('ifc_rank','[]'); }catch(e){ ok=0; }
    $d('dev-msg').textContent=ok?'Ranking Top 10 apagado.':'Ranking apagado só nesta sessão (o navegador bloqueou o armazenamento).'; beep(500,.2);
}
function devBossDerrotavel(){
    return devAuth&&(S.m==='boss'||S.m==='bpause')&&B?.b?.hp>0&&['enter','intro','fight'].includes(B.ph);
}
function devAtualizarTestes(){
    for(const [id,ativo,nome] of [
        ['dev-imortal',devImortalAtivo(),'Imortalidade'],
        ['dev-infinita',devMunicaoInfinita(),'Munição infinita']
    ]){
        const botao=$d(id);
        botao.setAttribute('aria-pressed',String(ativo));
        botao.classList.toggle('sel',ativo);
        botao.textContent=nome+': '+(ativo?'ligada':'desligada');
    }
    const podeDerrotar=devBossDerrotavel();
    $d('dev-derrotar-boss').disabled=!podeDerrotar;
    $d('dev-boss-dica').textContent=podeDerrotar
        ?'Encerra esta luta e mantém a sequência normal de vitória.'
        :'Disponível durante a batalha contra o Cachorrão.';
}
function devAlternarTeste(k){
    if(!devAuth) return;
    DEV_TESTES[k]=!DEV_TESTES[k];
    devAtualizarTestes();
    $d('dev-msg').textContent=$d(k==='imortal'?'dev-imortal':'dev-infinita').textContent+'.';
    beep(700,.08);
}
function devDerrotarBoss(){
    if(!devBossDerrotavel()) return;
    devRun(()=>{
        if(!devBossDerrotavel()) return;
        // A animação, o diálogo e a transição para o final são os da vitória normal.
        S.m='boss'; S.prevM='boss';
        B.b.hp=0;
        winBoss();
    });
}
function devFill(){
    devAtualizarTestes();
    { const bs=[...document.querySelectorAll('#dev-panel button:not(:disabled)')], i=bs.indexOf(document.activeElement); if(i>=0) setTimeout(()=>{ const b=document.querySelectorAll('#dev-panel button:not(:disabled)')[i]; if(b) b.focus(); },0); } // mantém o foco do teclado ao reconstruir os botões
    const mk=(box,items)=>{ const el=$d(box); el.textContent=''; items.forEach(([t,fn,on])=>{ const b=document.createElement('button'); b.type='button'; b.textContent=t; if(on) b.className='sel'; b.onclick=fn; el.appendChild(b); }); };
    mk('dev-levels',[...[1,2,3,4,5].map(n=>['Fase '+n+' · '+['Ipanema','Egito','Lisboa','Japão','Ártico'][n-1],()=>devGoLevel(n)]),['Ártico · Caverna (áudio)',devGoCave],['Chefe: Cachorrão',devGoBoss]]);
    mk('dev-skins',[['banguela','Banguela'],['branco','Síria'],['luke','Luke'],['poseidon','Poseidon'],['siames','Anakim']].map(([k,nm])=>[nm,()=>devSkin(k),S.catSkin==k]));
}
$d('dev-btn').onclick=()=>devShow();
$d('dev-calibracao').onclick=()=>Calibracao.abrir();
$d('dev-ok').onclick=devLogin; $d('dev-cancel').onclick=devClose; $d('dev-close').onclick=devClose; $d('dev-rk').onclick=devResetRank;
$d('dev-imortal').onclick=()=>devAlternarTeste('imortal');
$d('dev-infinita').onclick=()=>devAlternarTeste('infinita');
$d('dev-derrotar-boss').onclick=devDerrotarBoss;
$d('dev-logout').onclick=()=>{ devAuth=false; DEV_TESTES.imortal=DEV_TESTES.infinita=false; if(qbOpen) qbShow('game'); $d('dev-btn').classList.remove('ok'); devClose(); };
$d('dev-pass').addEventListener('keydown',e=>{ if(e.key=='Enter') devLogin(); });
// ===== INPUT MAPPING · MODO DEV: setas movem o foco entre os botões do painel; Enter/Espaço ativam o botão; Esc fecha =====
$d('dev-panel').addEventListener('keydown',e=>{
    const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key]; if(!d) return;
    const bs=[...$d('dev-panel').querySelectorAll('button:not(:disabled)')]; if(!bs.length) return;
    e.preventDefault(); const i=bs.indexOf(document.activeElement); bs[(i+d+bs.length)%bs.length].focus();
});
$d('dev-ov').addEventListener('pointerdown',e=>{ if(e.target===$d('dev-ov')) devClose(); }); // clicar fora fecha

// ===== v3.3 · CORREÇÃO DO BOTÃO "MODO DEV": rede de segurança em JavaScript =====
// O CSS já ancora o botão no canto superior direito (position:fixed). Esta função confere, a cada redimensionamento,
// se ele continua totalmente dentro do viewport e, se não estiver, força de novo top/right = 15px (safe zone).
function devBtnGuard(){
    const b=$d('dev-btn'); if(!b) return;
    const r=b.getBoundingClientRect(), vw=document.documentElement.clientWidth||innerWidth, vh=document.documentElement.clientHeight||innerHeight;
    if(r.left<0||r.top<0||r.right>vw||r.bottom>vh){ b.style.top='15px'; b.style.right='15px'; b.style.left='auto'; b.style.bottom='auto'; }
}
addEventListener('resize',devBtnGuard); addEventListener('orientationchange',()=>setTimeout(devBtnGuard,200)); devBtnGuard();

// ===== v3.3 · BANCO DE PERGUNTAS INDEPENDENTE + LOCALSTORAGE =====
// O Banco de Perguntas deixou de ser uma tela do Canvas. Agora é uma aplicação HTML própria (camada #qm-app) que lê/grava
// a MESMA base de dados que o jogo usa: localStorage['ifc_questions_v1'] = {v:1, t:<timestamp>, banks:{p1..p5, boss:[{s,q,o,a,e}]}}.
//  - Na primeira execução a base é semeada com as perguntas originais do jogo (Q1..Q5 e QB).
//  - O jogo lê a base ao iniciar cada fase (initLevel) e a luta do chefe (startBoss): substitui o conteúdo de Q1..Q5/QB NO LUGAR,
//    então toda a lógica antiga (portas do Ártico, fios, radar, resumo, chefe) continua funcionando sem alterações.
//  - Cada fase tem uma cota por dificuldade. O sorteio evita as perguntas dos quatro lotes anteriores.
let qbOpen=false;                                  // true enquanto o Banco de Perguntas (só via Modo DEV) estiver visível: o jogo fica pausado e sem teclado
const QB_KEY='ifc_questions_v1', QB_HIST_KEY='ifc_quiz_history_v1';
const QB_VERSAO=4, QB_JOGADAS=6, QB_MEMORIA=16, QB_RODADA=new Map();
const QB_LOTES={
    p1:{facil:3,medio:3,dificil:3}, p2:{facil:5,medio:3,dificil:3},
    p3:{facil:5,medio:3,dificil:3}, p4:{facil:4,medio:3,dificil:3},
    p5:{facil:14,medio:6,dificil:6}
};
let QB_HIST_MEM={}, QB_HIST_MEM_ONLY=false;
const qbId=q=>q.q.normalize('NFC').trim().replace(/\s+/g,' ').toLocaleLowerCase('pt-BR');
function qbUnicas(perguntas, identificar=qbId){
    const ids=new Set();
    return perguntas.filter(q=>{ const id=identificar(q); if(ids.has(id)) return false; ids.add(id); return true; });
}
function qbEmbaralha(lista){
    const o=lista.slice();
    for(let i=o.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [o[i],o[j]]=[o[j],o[i]]; }
    return o;
}
function qbAlternativas(q){
    const copia=clonaQ(q), indice=qbEmbaralha([0,1,2,3]);
    copia.o=indice.map(i=>q.o[i]); copia.a=indice.indexOf(q.a);
    return copia;
}
function qbHistorico(){
    if(QB_HIST_MEM_ONLY) return QB_HIST_MEM;
    try {
        const h=JSON.parse(localStorage.getItem(QB_HIST_KEY)||'{}');
        return h&&typeof h==='object'&&!Array.isArray(h)?h:{};
    } catch(e){ return QB_HIST_MEM; }
}
function qbUltimos(h,chave){
    return (Array.isArray(h[chave])?h[chave]:[]).filter(Array.isArray)
        .slice(-QB_MEMORIA)
        .map(grupo=>grupo.filter(id=>typeof id==='string').slice(0,30));
}
function qbSorteio(perguntas,n,ultimos){
    const ordem=qbEmbaralha(qbUnicas(perguntas));
    const visto=new Map(), janela=ultimos.slice(1-QB_JOGADAS);
    janela.forEach((lote,i)=>lote.forEach(id=>visto.set(id,i)));
    const livres=ordem.filter(q=>!visto.has(qbId(q)));
    // Se editaram o banco e não dá para respeitar os cinco lotes anteriores,
    // completa apenas com as perguntas que ficaram mais tempo sem aparecer.
    if(livres.length<n){
        const restantes=ordem.filter(q=>visto.has(qbId(q)))
            .sort((a,b)=>visto.get(qbId(a))-visto.get(qbId(b)));
        return qbEmbaralha([...livres,...restantes.slice(0,n-livres.length)]);
    }
    // A assinatura não depende da ordem: reordenar as mesmas perguntas não vale como conjunto novo.
    const assinatura=ids=>JSON.stringify(ids.slice().sort());
    const usados=new Set(ultimos.map(assinatura));
    const lote=livres.slice(0,n);
    if(!usados.has(assinatura(lote.map(qbId)))) return lote;
    // A reserva deixa alternativas elegíveis sem recuperar perguntas recentes.
    for(let i=n;i<livres.length;i++){
        for(let j=0;j<lote.length;j++){
            const variante=lote.slice(); variante[j]=livres[i];
            if(!usados.has(assinatura(variante.map(qbId)))) return qbEmbaralha(variante);
        }
    }
    // Tenta outras combinações quando trocar uma só não é suficiente.
    for(let i=0;i<12;i++){
        const variante=qbEmbaralha(livres).slice(0,n);
        if(!usados.has(assinatura(variante.map(qbId)))) return variante;
    }
    return lote;
}
function qbNovaPartida(){ QB_RODADA.clear(); }
const QB_BANKS=[
    {k:'p1',  nome:'Fase 1 · Ipanema', arr:()=>Q1, cap:()=>qCapFase(1), min:1, dif:true},
    {k:'p2',  nome:'Fase 2 · Egito',   arr:()=>Q2, cap:()=>qCapFase(2), min:1, dif:true},
    {k:'p3',  nome:'Fase 3 · Lisboa',  arr:()=>Q3, cap:()=>qCapFase(3), min:1, dif:true},
    {k:'p4',  nome:'Fase 4 · Japão',   arr:()=>Q4, cap:()=>qCapFase(4), min:1, dif:true},
    {k:'p5',  nome:'Fase 5 · Ártico',  arr:()=>Q5, cap:()=>qCapFase(5), min:1, dif:true},
    {k:'boss',nome:'Chefe · Cachorrão (inativo: luta só de combate)',arr:()=>QB, cap:()=>4, min:4}   // v3.6: o chefe não faz mais perguntas; banco preservado por compatibilidade com o LocalStorage
];
const clonaQ=q=>({s:q.s,q:q.q,o:[...q.o],a:q.a,e:q.e,d:DIF_KEYS.includes(q.d)?q.d:'facil'});   // v4.0: carrega a tag de dificuldade (padrão: Fácil)
const QB_DEFAULT={}, QB_NOVAS={}, QB_RESERVAS={};
QB_BANKS.forEach(b=>{
    QB_RESERVAS[b.k]=b.dif?QB_RESERVA[b.k].map(clonaQ):[];
    QB_NOVAS[b.k]=b.dif?[...QB_EXPANSAO[b.k],...QB_RESERVAS[b.k]].map(clonaQ):[];
    QB_DEFAULT[b.k]=b.arr().map(clonaQ).concat(QB_NOVAS[b.k].map(clonaQ));
});   // cópia das perguntas originais (antes de qualquer leitura do localStorage)
let QB_MEM=null, QB_LSOK=true;                      // reserva em memória caso o navegador bloqueie o localStorage

const qbOk=q=>!!q&&typeof q.s=='string'&&q.s.trim()&&typeof q.q=='string'&&q.q.trim()&&Array.isArray(q.o)&&q.o.length==4&&q.o.every(o=>typeof o=='string'&&o.trim())&&Number.isInteger(q.a)&&q.a>=0&&q.a<4;
const qbClean=q=>({s:q.s.trim(), q:q.q.trim(), o:q.o.map(o=>o.trim()), a:q.a, e:(typeof q.e=='string'&&q.e.trim())?q.e.trim():'A resposta certa é: '+q.o[q.a].trim()+'.', d:DIF_KEYS.includes(q.d)?q.d:'facil'}); // v4.0: perguntas antigas sem tag viram 'facil'

function qbRead(){ // lê e VALIDA a base; bancos ausentes/corrompidos voltam às perguntas originais
    let raw=null, data=null;
    try{ raw=localStorage.getItem(QB_KEY); }catch(e){ QB_LSOK=false; }
    if(raw){ try{ data=JSON.parse(raw); }catch(e){ data=null; } }
    if(QB_MEM&&(!data||QB_MEM.t>=(data.t||0))) data=QB_MEM;
    const out={};
    QB_BANKS.forEach(b=>{
        const src=data&&data.banks&&Array.isArray(data.banks[b.k])?data.banks[b.k]:null;
        let lst=src?src.filter(qbOk).map(qbClean):[];
        if(lst.length<b.min) lst=QB_DEFAULT[b.k].map(clonaQ);
        else if(b.dif) DIFS.forEach(d=>{ if(!lst.some(q=>q.d==d.k)) lst.push(...QB_DEFAULT[b.k].filter(q=>q.d==d.k).map(clonaQ)); }); // v4.0 · MIGRAÇÃO: base antiga (só Fácil) ganha as perguntas Médio/Difícil; nenhuma dificuldade fica vazia
        out[b.k]=lst;
    });
    return out;
}
function qbWrite(banks){ // grava a base inteira; devolve false se o navegador bloqueou o localStorage (aí vale só nesta sessão)
    const data={v:QB_VERSAO,t:Date.now(),banks}; QB_MEM=data;
    try{ localStorage.setItem(QB_KEY,JSON.stringify(data)); QB_LSOK=true; }catch(e){ QB_LSOK=false; }
    return QB_LSOK;
}
function qbSeed(){
    let data=null;
    try{ data=JSON.parse(localStorage.getItem(QB_KEY)||'null'); }catch(e){}
    if(data?.v>=QB_VERSAO) return;
    // Uma base da v5.6 já tem a primeira expansão; acrescenta apenas a reserva inédita.
    const base=qbRead(), extras=data?.v===3?QB_RESERVAS:QB_NOVAS;
    QB_BANKS.forEach(b=>{ base[b.k]=qbUnicas([...base[b.k],...extras[b.k].map(clonaQ)],q=>q.d+':'+qbId(q)); });
    qbWrite(base);
}
function qbPick(lst,cap,shuffle){ // se há mais perguntas que posições, sorteia `cap` delas (mantendo a ordem da lista, exceto no chefe)
    if(lst.length<=cap) return lst.map(clonaQ);
    const idx=lst.map((_,i)=>i); for(let i=idx.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [idx[i],idx[j]]=[idx[j],idx[i]]; }
    const sel=idx.slice(0,cap); if(!shuffle) sel.sort((a,b)=>a-b);
    return sel.map(i=>clonaQ(lst[i]));
}
function qbApplyPhase(n, registrar=true){
    const b=QB_BANKS[n-1]; if(!b?.dif) return;
    const chave=b.k+':'+S.dif, arr=b.arr();
    let lote=registrar?QB_RODADA.get(chave):null;
    if(!lote){
        const todas=qbRead()[b.k];
        let ativas=todas.filter(q=>q.d===S.dif);
        if(!ativas.length) ativas=QB_DEFAULT[b.k].filter(q=>q.d===S.dif);
        const cap=Math.min(b.cap(),QB_LOTES[b.k][S.dif]||1);
        const h=registrar?qbHistorico():{}, prev=qbUltimos(h,chave);
        const selecionadas=qbSorteio(ativas,cap,prev);
        lote=selecionadas.map(qbAlternativas);
        if(registrar){
            QB_RODADA.set(chave,lote);
            if(selecionadas.length){
                h[chave]=[...prev,selecionadas.map(qbId)].slice(-QB_MEMORIA);
                QB_HIST_MEM=h;
                try{ localStorage.setItem(QB_HIST_KEY,JSON.stringify(h)); }catch(e){ QB_HIST_MEM_ONLY=true; }
            }
        }
    }
    arr.splice(0,arr.length,...lote.map(clonaQ));
}
function qbApplyBoss(){ // chamado por startBoss(): 4 perguntas do banco do chefe (sorteadas se houver mais de 4)
    QB.splice(0,QB.length,...qbPick(qbRead().boss,4,true)); // v3.6: mantido só para o Banco de Perguntas; a luta do chefe não usa mais essas perguntas
}


// ---- Interface do Gerenciador (CRUD) -----------------------------------------------------------------------------
const $q=id=>document.getElementById(id);
const QM={tab:'all',dif:'all',msgT:0,arm:null,armT:0,resetArm:0};
const SUBJ_ALIAS={'Língua Portuguesa':'Português','English':'Inglês'};   // junta rótulos equivalentes
const SUBJ_ORDER=['Matemática','Física','Química','Biologia','Ciências','Astronomia','História','Geografia','Português','Literatura','Redação','Inglês','Filosofia','Sociologia','Artes','Educação Física'];
const bankSubj=s=>{ s=String(s).split(' - ')[0].trim(); return SUBJ_ALIAS[s]||s; };   // "História - Brasil" -> "História"
const subjCmp=(a,b)=>{ const x=SUBJ_ORDER.indexOf(a), y=SUBJ_ORDER.indexOf(b); return (x<0?99:x)-(y<0?99:y)||a.localeCompare(b,'pt-BR'); };
function qmEl(tag,cls,txt){ const e=document.createElement(tag); if(cls) e.className=cls; if(txt!==undefined) e.textContent=txt; return e; } // textContent: nada digitado vira HTML
function qmMsg(t,bad){ const s=$q('qm-status'); s.textContent=t; s.className=bad?'bad':''; clearTimeout(QM.msgT); QM.msgT=setTimeout(()=>{ s.textContent=''; },7000); }

function qbShow(which){ // 'app' | 'game' (v3.4: sem tela de boot; 'app' exige o Modo DEV já autenticado com 1319#)
    if(which=='app'&&!devAuth) return;                  // ROTA PROTEGIDA: sem a senha 1319# o Banco de Perguntas não abre
    $q('qm-app').hidden=which!='app'; qbOpen=which=='app';
    if(qbOpen){ devClearInput(); try{ speechSynthesis.cancel(); }catch(e){} try{ if(bgmBus&&AC){ bgmBus.gain.setTargetAtTime(0,AC.currentTime,.05); bgmTg=-1; } }catch(e){} } // silencia a música enquanto o jogo está pausado
    else { try{ document.activeElement.blur(); }catch(e){} }
    if(which=='app') qmRender();
    devBtnGuard();
}
// v3.4 · Dev -> Banco: fecha o modal (devAuth continua true) e abre o CRUD. Banco -> Dev: reabre o painel direto, SEM pedir a senha de novo.
function qbFromDev(){ if(!devAuth) return; devClose(); qbShow('app'); }
function qbBackToDev(){ qbShow('game'); devShow(); }

function qmRender(){
    const banks=qbRead(), total=QB_BANKS.reduce((s,b)=>s+banks[b.k].length,0);
    const tabs=$q('qm-tabs'); tabs.textContent='';
    [['all','Todos',total],...QB_BANKS.map(b=>[b.k,b.nome,banks[b.k].length])].forEach(([k,n,c])=>{
        const bt=qmEl('button',QM.tab==k?'sel':'',n+' ('+c+')'); bt.type='button'; bt.onclick=()=>{ QM.tab=k; qmRender(); }; tabs.appendChild(bt);
    });
    // v4.0: filtro por dificuldade (tag) da lista
    const dtabs=$q('qm-dif-tabs'); dtabs.textContent='';
    const cnt=k=>QB_BANKS.filter(b=>QM.tab=='all'||QM.tab==b.k).reduce((t,b)=>t+banks[b.k].filter(q=>k=='all'||q.d==k).length,0);
    [['all','Todas as dificuldades'],...DIFS.map(d=>[d.k,d.nome+' · '+d.tag])].forEach(([k,n])=>{
        const bt=qmEl('button',QM.dif==k?'sel':'',n+' ('+cnt(k)+')'); bt.type='button'; bt.onclick=()=>{ QM.dif=k; qmRender(); }; dtabs.appendChild(bt);
    });
    const info=$q('qm-info');
    if(QM.tab=='all') info.textContent=total+' perguntas no total, agrupadas por matéria.'+(QB_LSOK?'':' ⚠ O navegador bloqueou o armazenamento: as alterações valem só enquanto esta página estiver aberta.');
    else { const b=QB_BANKS.find(x=>x.k==QM.tab), n=banks[b.k].length;
        if(b.dif){ const por=DIFS.map(d=>d.nome+': '+banks[b.k].filter(q=>q.d==d.k).length).join(' · ');
            info.textContent=n+' perguntas no banco ('+por+'). Por partida: '+DIFS.map(d=>d.nome+' '+QB_LOTES[b.k][d.k]).join(' · ')+'. O sorteio protege contra repetições das últimas cinco jogadas e evita conjuntos antigos idênticos quando há opções.'+(QB_LSOK?'':' ⚠ Armazenamento bloqueado.'); }
        else info.textContent=n+' perguntas arquivadas. A luta do Cachorrão é de combate e não sorteia perguntas.'; }
    // lista agrupada por matéria
    const items=[]; QB_BANKS.forEach(b=>{ if(QM.tab!='all'&&QM.tab!=b.k) return; banks[b.k].forEach((q,i)=>{ if(QM.dif!='all'&&q.d!=QM.dif) return; items.push({b,i,q,sub:bankSubj(q.s)}); }); });
    const groups={}; items.forEach(it=>(groups[it.sub]=groups[it.sub]||[]).push(it));
    const list=$q('qm-list'); list.textContent='';
    const subs=Object.keys(groups).sort(subjCmp);
    if(!subs.length) list.appendChild(qmEl('p','qm-empty','Nenhuma pergunta com este filtro.'));
    subs.forEach(s=>{
        list.appendChild(qmEl('h3','',s+' ('+groups[s].length+')'));
        groups[s].forEach(it=>{
            const card=qmEl('div','qm-item'), top=qmEl('div','qm-top'), left=qmEl('div');
            const tag=qmEl('div'); tag.appendChild(qmEl('span','qm-badge',it.b.nome)); tag.appendChild(qmEl('span','qm-badge dif-'+it.q.d,difInfo(it.q.d).nome+' · '+difInfo(it.q.d).tag)); if(it.q.s!=s) tag.appendChild(qmEl('span','qm-badge',it.q.s));
            left.appendChild(tag); left.appendChild(qmEl('div','qm-q',it.q.q));
            const key=it.b.k+':'+it.i, del=qmEl('button','danger'+(QM.arm==key?' arm':''),QM.arm==key?'Confirmar?':'Excluir'); // botão Excluir ao lado de cada pergunta (2 cliques)
            del.type='button'; del.setAttribute('aria-label','Excluir pergunta: '+it.q.q); del.onclick=()=>qmDelete(it.b.k,it.i,key);
            top.appendChild(left); top.appendChild(del); card.appendChild(top);
            const ul=qmEl('ul','qm-opts'); it.q.o.forEach((o,j)=>ul.appendChild(qmEl('li',j==it.q.a?'ok':'','ABCD'[j]+') '+o+(j==it.q.a?'  ✓ correta':'')))); card.appendChild(ul);
            card.appendChild(qmEl('div','qm-exp','Explicação: '+it.q.e)); list.appendChild(card);
        });
    });
    // sugestões de matéria + opções de banco do formulário
    const dl=$q('qm-subjs'); dl.textContent=''; [...new Set(QB_BANKS.flatMap(b=>banks[b.k].map(q=>q.s)))].sort(subjCmp).forEach(s=>{ const o=document.createElement('option'); o.value=s; dl.appendChild(o); });
    const sel=$q('qm-bank'); if(!sel.options.length) QB_BANKS.forEach(b=>{ const o=document.createElement('option'); o.value=b.k; o.textContent=b.nome; sel.appendChild(o); });
    const r=$q('qm-reset'); r.textContent=QM.resetArm?'Clique de novo para CONFIRMAR':'Restaurar perguntas originais'; r.classList.toggle('arm',!!QM.resetArm);
}
function qmDelete(bk,i,key){ // REMOVER: primeiro clique arma ("Confirmar?"), segundo clique exclui
    if(QM.arm!=key){ QM.arm=key; clearTimeout(QM.armT); QM.armT=setTimeout(()=>{ QM.arm=null; if(!$q('qm-app').hidden) qmRender(); },3500); qmRender(); return; }
    QM.arm=null; clearTimeout(QM.armT);
    const banks=qbRead(), b=QB_BANKS.find(x=>x.k==bk);
    const qd=banks[bk][i];
    if(b.dif){ if(banks[bk].filter(x=>x.d==qd.d).length<=1){ qmMsg('Não é possível excluir: '+b.nome+' precisa de pelo menos 1 pergunta '+difInfo(qd.d).nome+' ('+difInfo(qd.d).tag+'), senão a fase ficaria sem caixas nessa dificuldade.',true); qmRender(); return; } }
    else if(banks[bk].length<=b.min){ qmMsg('Não é possível excluir: '+b.nome+' precisa de pelo menos '+b.min+' pergunta(s).',true); qmRender(); return; }
    banks[bk].splice(i,1); const ok=qbWrite(banks);
    qmMsg(ok?'Pergunta excluída. A caixa dela some na próxima fase iniciada.':'Excluída só nesta sessão (o navegador bloqueou o armazenamento).',!ok); qmRender();
}
function qmAdd(e){ // ADICIONAR: valida o formulário e grava no localStorage
    e.preventDefault();
    const bk=$q('qm-bank').value, s=$q('qm-subj').value.trim(), dif=$q('qm-dif').value, q=$q('qm-q').value.trim(), ex=$q('qm-e').value.trim();
    const o=[0,1,2,3].map(i=>$q('qm-o'+i).value.trim()), rr=document.querySelector('input[name=qm-a]:checked'), a=rr?+rr.value:-1;
    const err=!s?'Informe a matéria.':!DIF_KEYS.includes(dif)?'Selecione o Ano Escolar / Dificuldade (obrigatório).':!q?'Digite a pergunta.':o.some(x=>!x)?'Preencha as 4 alternativas.':new Set(o.map(x=>x.toLowerCase())).size<4?'As 4 alternativas devem ser diferentes entre si.':a<0?'Marque qual é a resposta correta.':null;
    if(err){ qmMsg(err,true); return; }
    const banks=qbRead();
    if(banks[bk].some(x=>x.q.toLowerCase()==q.toLowerCase())){ qmMsg('Esta pergunta já existe neste banco.',true); return; }
    banks[bk].push(qbClean({s,q,o,a,e:ex,d:dif})); const ok=qbWrite(banks);
    ['qm-q','qm-o0','qm-o1','qm-o2','qm-o3','qm-e'].forEach(id=>$q(id).value=''); document.querySelector('input[name=qm-a][value="0"]').checked=true; // mantém banco, matéria e dificuldade para cadastrar em série
    QM.tab=bk; QM.dif='all'; qmMsg(ok?'Pergunta adicionada em '+QB_BANKS.find(x=>x.k==bk).nome+' ('+difInfo(dif).nome+' · '+difInfo(dif).tag+'). Ela entra no sorteio das próximas partidas nessa dificuldade.':'Adicionada só nesta sessão (o navegador bloqueou o armazenamento).',!ok); qmRender();
}
function qmResetAll(){ // restaura as perguntas originais (confirmação em dois cliques)
    if(!QM.resetArm){ QM.resetArm=1; clearTimeout(QM.armT); QM.armT=setTimeout(()=>{ QM.resetArm=0; if(!$q('qm-app').hidden) qmRender(); },4000); qmRender(); return; }
    QM.resetArm=0; const d={}; QB_BANKS.forEach(b=>d[b.k]=QB_DEFAULT[b.k].map(clonaQ)); const ok=qbWrite(d);
    qmMsg(ok?'Perguntas originais restauradas.':'Restauradas só nesta sessão (armazenamento bloqueado).',!ok); qmRender();
}
$q('qm-play').onclick=()=>qbShow('game');            // "Fechar Banco": volta ao jogo
$q('qm-back').onclick=qbBackToDev;                   // "Voltar ao Modo Desenvolvedor": reabre o painel sem senha
$q('dev-qb').onclick=qbFromDev;                      // botão dentro do painel DEV (v3.4)
$q('qm-reset').onclick=qmResetAll;
$q('qm-form').addEventListener('submit',qmAdd);
addEventListener('keydown',e=>{ if(e.code=='Escape'&&!devOpen&&!$q('qm-app').hidden) qbBackToDev(); }); // Esc: volta do Banco ao painel DEV
addEventListener('storage',e=>{ if(e.key==QB_KEY&&!$q('qm-app').hidden) qmRender(); });                 // outra aba mexeu na base: atualiza a lista
// ===== fim do módulo do Banco de Perguntas =====

// ===== v3.8 · TELA CHEIA (reescrita à prova de falhas) =====
// Usa a Fullscreen API na página inteira (document.documentElement), com todos os prefixos (standard, moz, webkit, ms), assim o botão DEV e os modais continuam visíveis.
// Onde ela não existe/é proibida (ex.: iPhone/Safari, iframe sem allowfullscreen), cai num "pseudo tela cheia" por CSS (body.fs.pseudo). O canvas se ajusta sozinho (CSS 16:9, sem distorcer) e o mouse/toque é remapeado em pos().
let fsPseudo=false;
let fsAutoFim=false, fsAutoPend=false, fsAutoTent=0; // estado do fullscreen automático (declarado antes de qualquer uso)
const FS_MAX_TENT=12; // limite de tentativas reais (uma por gesto) antes de desistir e ficar só no pseudo tela cheia
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement||document.mozFullScreenElement||document.msFullscreenElement||null;
function fsPermitido(){ // false apenas quando o navegador/iframe proíbe explicitamente a tela cheia
    const v=[document.fullscreenEnabled,document.webkitFullscreenEnabled,document.mozFullScreenEnabled,document.msFullscreenEnabled].find(x=>x!==undefined);
    return v!==false;
}
// ★ CORREÇÃO FULLSCREEN (v3.8): função única e robusta, com fallbacks/prefixos. Devolve uma Promise (resolve só se a tela cheia REALMENTE foi ativada) ou null se não há API.
function forcarTelaCheia(){
    const el=document.documentElement; // raiz do documento: mantém #bar, #pad, botão DEV e modais visíveis
    const req=el.requestFullscreen||el.mozRequestFullScreen||el.webkitRequestFullscreen||el.msRequestFullscreen;
    if(!req) return null;
    let r;
    try{ try{ r=req.call(el,{navigationUI:'hide'}); }catch(e1){ r=req.call(el); } } // navegadores antigos não aceitam o argumento de opções
    catch(e){ return Promise.reject(e); }
    if(r&&typeof r.then=='function') return r;
    // Safari/Edge legados: requestFullscreen não devolve Promise -> confirma pelo estado real do documento
    return new Promise((res,rej)=>setTimeout(()=>fsEl()?res():rej(new Error('fullscreen negado')),700));
}
function sairTelaCheia(){
    const d=document, ex=d.exitFullscreen||d.mozCancelFullScreen||d.webkitExitFullscreen||d.msExitFullscreen;
    try{ if(ex){ const r=ex.call(d); if(r&&r.catch) r.catch(()=>{}); } }catch(e){}
}
function travarPaisagem(){ try{ if(screen.orientation&&screen.orientation.lock) screen.orientation.lock('landscape').catch(()=>{}); }catch(e){} }
function fsSync(){
    if(fsEl()){ fsPseudo=false; fsFinalizarAuto(); } // tela cheia real ativa: o automático já cumpriu o papel e os ouvintes iniciais são removidos (se o jogador sair com Esc/F, não força de novo)
    const on=!!fsEl()||fsPseudo; document.body.classList.toggle('fs',on); document.body.classList.toggle('pseudo',fsPseudo&&!fsEl());
    // v4.8 · UI LIMPA: removido o rótulo dinâmico "(F) Tela cheia" / "Sair da tela cheia (F)" do botão (o botão não existe mais)
    setTimeout(devBtnGuard,150);
}
function alternarTelaCheia(){
    fsFinalizarAuto(); // ação manual do jogador (botão/F): o automático nunca mais interfere
    if(fsEl()){ sairTelaCheia(); return; }
    if(fsPseudo){ fsPseudo=false; fsSync(); return; }
    const r=fsPermitido()?forcarTelaCheia():null;
    if(!r){ fsPseudo=true; fsSync(); return; }
    r.then(()=>{ travarPaisagem(); fsSync(); }).catch(()=>{ fsPseudo=true; fsSync(); });
}
['fullscreenchange','webkitfullscreenchange','mozfullscreenchange','MSFullscreenChange'].forEach(n=>document.addEventListener(n,fsSync));
// v4.8 · UI LIMPA: ouvinte do antigo botão "(F) Tela cheia" removido; a entrada em tela cheia é automática (ver fsGesto abaixo)

// ★ FULLSCREEN AUTOMÁTICO (v3.8) — ATRELADO À PRIMEIRA INTERAÇÃO DO JOGADOR (User Gesture).
// Navegadores bloqueiam requestFullscreen() no carregamento; por isso a tentativa roda DENTRO do primeiro clique/toque/tecla (tela de boot/bloqueio, tecla T, etc.) e também em startGame().
// Melhorias sobre a v3.7: (1) removida a checagem de navigator.userActivation.isActive, que descartava gestos válidos (pointerdown/touchstart ainda não "ativam" em alguns navegadores);
// (2) escuta vários eventos de gesto (pointerdown/up, mousedown/up, click, touchend, keydown/up) e TENTA DE NOVO a cada um até conseguir (a v3.7 desistia/trocava p/ pseudo após falhas);
// (3) o sucesso só é contado quando a tela cheia REALMENTE ativa; (4) se falhar, entra no pseudo tela cheia (canvas 16:9 proporcional) e continua tentando a versão real nos próximos gestos.
// ── Estado do ouvinte inicial: lista de eventos e remoção (removeEventListener) assim que a tela cheia for resolvida ──
const FS_GESTOS=['pointerdown','pointerup','mousedown','touchend','click','keydown']; // eventos que contam como "gesto do usuário"
function fsFinalizarAuto(){ // encerra o modo automático e REMOVE os ouvintes do primeiro clique/toque/tecla (evita chamadas redundantes na partida)
    fsAutoFim=true;
    FS_GESTOS.forEach(tp=>removeEventListener(tp,fsGesto,true));
}

// ★★ FUNÇÃO DE ATIVAÇÃO AUTOMÁTICA DA TELA CHEIA: chama forcarTelaCheia() (requestFullscreen + prefixos webkit/moz/ms) — só roda dentro de um gesto do jogador.
function fsAutoTentar(){
    if(fsAutoFim) return;                                   // já resolvido (ou o jogador decidiu sozinho)
    if(fsEl()){ fsSync(); return; }                         // já está em tela cheia: encerra o automático e remove os ouvintes
    if(!fsPermitido()){ fsPseudo=true; fsFinalizarAuto(); fsSync(); return; } // proibido (ex.: iframe sem allowfullscreen): vai direto ao pseudo
    if(fsAutoPend) return;                                  // uma tentativa já está em andamento (o navegador consome a ativação na 1ª chamada e rejeitaria a 2ª)
    const r=forcarTelaCheia();                              // ← chamada da Fullscreen API dentro do gesto do usuário
    if(!r){ fsPseudo=true; fsFinalizarAuto(); fsSync(); return; }               // sem API (ex.: iPhone): pseudo tela cheia
    fsAutoPend=true;
    r.then(()=>{ fsAutoPend=false; fsPseudo=false; fsFinalizarAuto(); travarPaisagem(); fsSync(); })
     .catch(()=>{ fsAutoPend=false; if(fsEl()) return;      // uma tentativa anterior já venceu: ignora a falha tardia
                  if(++fsAutoTent>=FS_MAX_TENT) fsFinalizarAuto(); // desiste (e remove os ouvintes) após várias recusas reais
                  fsPseudo=true; fsSync(); });              // negado: pseudo agora, real de novo no próximo gesto válido (a guarda é liberada)
}
// v4.7 · só reage a eventos que o navegador reconhece como ATIVAÇÃO do usuário (keydown exceto Esc, mousedown/pointerdown de mouse,
// pointerup/touchend de toque, click). pointerdown/touchstart de TOQUE não ativam: tentar neles só gerava uma recusa e adiava a tela cheia para o 2º toque.
function fsGestoValido(ev){
    switch(ev.type){
        case 'keydown': return !Entrada.acoes(ev.code).some(a=>a==='voltar'||a==='telaCheia') && !ev.repeat; // Esc não é gesto válido; F já alterna sozinha
        case 'pointerdown': return ev.pointerType=='mouse';
        case 'pointerup': return ev.pointerType!='mouse';
        default: return true;                                                       // mousedown, touchend, click
    }
}
// ★★ OUVINTE DO PRIMEIRO CLIQUE/TOQUE/TECLA: dispara fsAutoTentar() no 1º gesto válido do jogador (removido por fsFinalizarAuto() quando a tela cheia é resolvida)
function fsGesto(ev){
    if(fsAutoFim || (typeof Calibracao!=='undefined'&&Calibracao.aberta)) return;
    if(!fsGestoValido(ev)) return;
    fsAutoTentar();
}
FS_GESTOS.forEach(tp=>addEventListener(tp,fsGesto,true)); // captura: roda antes de qualquer handler do jogo
['fullscreenerror','webkitfullscreenerror','mozfullscreenerror','MSFullscreenError'].forEach(n=>document.addEventListener(n,()=>{ if(!fsEl()&&!fsAutoFim){ fsPseudo=true; fsSync(); } })); // erro explícito do navegador: mantém o pseudo tela cheia
// ===== fim do módulo de Tela Cheia =====
```

