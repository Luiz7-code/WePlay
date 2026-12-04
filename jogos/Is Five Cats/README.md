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
