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
