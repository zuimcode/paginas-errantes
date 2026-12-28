# Páginas Errantes: RPG de ação com grimórios

Ação em tempo real vista de cima, em português, um jogador, sem internet. Nome, mundo, personagens e arte próprios. A IA (Gemini, chave do jogador) é opcional, só para pedir mudanças no admin.

- `web/`: o jogo. `dados.js` (grimórios, criaturas, masmorras, itens, pets), `regras.js` (ficha, itens, limpeza de dados), `arte.js` (pixel art por código), `mapa.js` (mundo e masmorras gerados), `magias.js` (as magias e os ataques), `motor.js` (tempo real e desenho), `telas.js`, `admin.js`, `inicio.js`.
- Celular: `bash android/montar.sh NUMERO` gera `paginas-errantes.apk`; o número precisa ser maior que o da versão instalada. Precisa de `android/assinatura.jks` e `android/senha.txt`, que não ficam no repositório. Para criar uma chave sua:
  `keytool -genkeypair -keystore android/assinatura.jks -alias jogo -keyalg RSA -keysize 2048 -validity 20000`, e escreva a senha escolhida em `android/senha.txt`.
- PC: `python3 montar-pc.py` junta tudo em `paginas-errantes-pc.html`, que abre com dois cliques.
- Reinos: são cinco mapas em forma de disco (660 x 660 quadrados), ligados pelo Portão de cada cidade. A cidade fica no centro, as regiões são anéis cada vez mais difíceis, quatro estradas saem dos portões (`viaP`) e uma trilha dá a volta em cada anel (`trilhaP`). Nomes, níveis e regras ficam em `reinos` e `regioes` (`dados.js`); o relevo de cada um, em `RELEVO` (`mapa.js`).
- O nível máximo é 2500. A vida dos inimigos e o dano esperado por nível ficam em `MARCOS_NV`. A curva de XP e os limites dos atributos ficam no começo de `regras.js`.
- `povo.js`: materiais, receitas, mochilas, moradores e missões. `missoes.js`: conversa e andamento das missões.
- `vida.js`: dados da coleta, dos peixes, das maestrias, dos moradores que andam e das missões novas. `coleta.js`: árvores, pedras, minérios, pesca, maestrias, baús, mercador e andarilhos. `tarefas.js`: defesa, caçada, mistério, entrega relâmpago e reconstrução.
- Equipamento: os tipos e os onze espaços ficam em `PECAS` (`dados.js`). O manto usa a lista `armaduras` e o talismã a lista `amuletos`, para jogos salvos antigos continuarem valendo.
- `pedras.js`: as pedras mágicas do grimório. No código e nos jogos salvos elas continuam sendo o tipo `arma` e a lista `armas`; este arquivo converte nomes antigos, desenha a pedra na capa do livro e cuida dos textos.
- `montaria.js`: evolução dos pets míticos, montaria e os poderes e desenhos do dragão e da aranha. `feras.js`: o mesmo para a fênix, a serpente e o besouro forja, com o botão próprio de cada um.
- `portais.js`: o mundo grande. Dezessete chefes de campo (`campos` nos dados e `c0` a `c16` em `inimigos`), portais que se descobrem (`S.portos`), a névoa do Mapa (`S.nevoa`, um bit por pedaço de 5 x 5 quadrados), a tela do Mapa e a passagem dos jogos salvos antigos (`migrarDisco`).
- `mecanicas.js`: o motor das mecânicas únicas dos chefes (aviso, áreas de perigo, chefe exposto, admin). As 52 mecânicas ficam em `mecanicas-campo.js` (guardiões e chefes de campo) e `mecanicas-masmorra.js` (masmorras, história, torre e mundiais, e a lista de quem usa qual). Cada chefe guarda `mec`, `mecCd` e `mecF`; as regras `mecanicas` e `mecExpoe` ligam tudo e dizem quanto dano a mais um chefe exposto recebe.
- `comodos.js`: os cômodos das casas (biblioteca, estábulo, horta, oficina, aquário e sala de troféus), com as plantas do sobrado, do solar e da mansão. O jogo salvo guarda `aqua` (peixes pescados), `horta`, `est` (pets no estábulo) e `destaque`; horta e estábulo andam pelo relógio de verdade. Os números ficam nas regras e em `plantios`.
- `inatas.js`: vinte habilidades inatas (`inatas` nos dados), com roleta própria, ícones, desenho em volta do personagem e admin. O motor chama `inataGolpe`, `inataMorte`, `inataDefesa`, `inataFerida`, `inataSalva`, `inataMagia`, `inataAtaque` e `inataPasso`; a escolhida fica em `S.inata`.
- `mutagrim.js`: duas mutações por grimório (`mutagrim` nos dados), com nível, item dos chefes, prévia e admin. `comMutacao` põe os campos da mutação por cima do grimório, então `G()` já devolve tudo mudado; a escolha fica em `S.mutg`. Golpes em `mutagrim-golpes.js` e `mutagrim-golpes2.js` (cada um é uma zona `mz`, com o que faz e como se desenha), transformações em `mutagrim-formas.js`, livros, anéis e projéteis em `mutagrim-arte.js`. O Ponteiro Partido, desenhado por Guilherme, fica inteiro em `mutagrim-tempo.js`: os números próprios estão em `x`, e cada golpe tem uma versão de gravidade quando `noDemonio()` é verdade.
- `mutacoes.js`: duas mutações por pet mítico (`mutacoes` nos dados), escolhidas no nível máximo com uma Essência Mutante e guardadas em `mut` no pet. Traz o desenho, o poder, a tela de prévia e o admin de cada uma. `a` e `b` são os dois números próprios, e `DOMS_MUT` diz o que significam.
- Dois pets ao mesmo tempo: `S.pet` e `S.pet2`. `S.montaPet` diz em qual montar, e a regra `petDupla` dá a força de cada um quando os dois estão juntos (80%).
- `espiritos.js`: os sete espíritos companheiros (`espiritos` nos dados), o laço, os poderes, os círculos no mapa e as provas para conquistá-los.
- `jornada.js`: a missão principal, a ordem dos reinos e quando cada um se abre. `conjuntos.js`: os sete conjuntos míticos, um por grimório, com bônus, poder, visual e onde conseguir.
- `racas.js`: raças, chances da roleta, bônus e a mecânica de cada uma.
- `grimorios.js`: o livro animado de cada grimório, o selo das magias e o anel dos golpes.
- `ruptura.js`: o Grimório da Ruptura inteiro (magias, livro, desenhos) e a transformação Colapso.
- `formas.js`: as transformações dos grimórios, liberadas no nível 250. Nível, duração, força e barra ficam em cada grimório, no admin.
- `efeitos.js`: partículas, luzes, impactos e o desenho das magias, na linguagem de cada livro. A opção "Menos efeitos" fica na aba Mais.
- Ovos iguais (mesmo pet e mesma raridade) ficam em um monte só. A fusão está em `fundirOvos` (`regras.js`); a quantidade e o preço ficam nas regras do mundo.
- O save guarda só o que o admin mudou no mundo, então conteúdo novo chega aos jogos antigos.

## Jogar pelo código

Abra `web/index.html` no navegador, ou monte a versão de PC acima.

## Fontes

Grenze Gotisch e Atkinson Hyperlegible, sob a SIL Open Font License 1.1. As licenças estão em `web/fontes/`.

## Outros jogos neste repositório

- [`grimorio/`](grimorio/): RPG de texto por turnos narrado por IA, para Android.
- [`reino-de-cinza/`](reino-de-cinza/): RPG 2D por turnos em pixel art, para Android.
- `titulos.js`: títulos e auras (requisito, bônus e desenho), quem está usando o quê e os títulos especiais, que só o admin entrega. Um título e uma aura valem ao mesmo tempo.
- `castelo.js`: Frontispício, a cidade sem inimigos, com bairros, moradores, missões, casas, móveis, elixires e a missão da mochila Buraco Negro. `bairros.js`: o desenho dos prédios, do castelo e dos móveis. `lojas.js`: as telas das lojas, das oficinas e do baú de casa.
- `cidade.js`: o mapa do Frontispício (204x300): ruas, prédios, praças, parques, carruagens, pedestres, as casas em que se bate à porta, as lojas novas (padaria, floricultura, termas e taverna), o mapa da cidade com viagem e o botão do admin que abre todos os mapas. O jogo salvo guarda `portas` (lembranças do dia) e `mapaAntes` (como os mapas estavam antes do admin); a posição na cidade tem versão (`paco.v`).
- `rural.js`: a zona rural em volta do Frontispício (mapa de 464x520, com a cidade no meio): vilas, lavouras e pastos dos vizinhos, estradas, rios e os oito terrenos à venda, com os desenhos. `fazenda.js`: as regras dos terrenos (plantar, colher, bichos, ração, melhorias), o Armazém, a cozinha da roça, as escrituras, os moradores e as missões de lá. Tudo cresce pelo relógio de verdade e fica em `terras`, no jogo salvo.
- `trabalho.js`: a gente contratada (lavrador, tratador, coletor, vendedor e caseiro), com nível, salário por hora, contratos, relatório e o cálculo do tempo com o jogo fechado, em passos de cinco minutos. No jogo salvo fica em `trab`.
- `expedicao.js`: o que vale para todas as expedições (terras fora da história, a partir do nível 1500): viagem, patente, moeda, relíquias e artefatos, contratos, arcas, mapa com névoa, telas e admin. `expedicao-covil.js`: cavernas, masmorras e raids em etapas com aliados do jogo. `expedicao-mare.js`: o Arquipélago da Maré Alta (maré, barco, ilhas, criaturas, chefes). Os dados ficam em `expeds`, `ilhas`, `covis`, `raids` e `reliquias`; o jogo salvo guarda `exped`, `reliq`, `vitr`, `artef` e `expAt`. Cada terra é um objeto em `EXP`.
- `ninhos.js`: pets lendários e míticos deixados nas casas e nos terrenos (`fica`, no jogo salvo) e o que cada espécie melhora. O valor fica em cada espécie de pet, no admin.
- Cair leva tudo o que está na mochila (itens, materiais, ovos e poções). Equipamento, pets e baú de casa ficam. A regra `perdeMochila` desliga isso no admin.
- Vermelho (`COR_MITICO` em `arte.js`) é a cor do que é mítico; dourado é lendário.
- `guia.js`: o começo guiado (Fitilho, o marcador de página), passo a passo em `PASSOS_GUIA`. Dá para rever pela aba Mais.
- `torre.js`: a torre infinita. Os andares são gerados na hora; os ventos (o que muda em cada andar) ficam em `ventos` e os prêmios em `premiosTorre`. Cair na torre não custa a mochila.
- Salto na torre: quem limpa o andar dentro do tempo (`torreRapido` segundos por onda, chefe conta em dobro) pode subir `torreSalto` andares de uma vez. Os prêmios de marco pulados são entregues.
- `mundiais.js`: os chefes mundiais, com três fases cada. Os dados ficam em `mundiais`; o intervalo, em `mundialMin` (regras).
- `tempo.js`: hora, estações, clima, criaturas de ocasião, eventos do dia e o almanaque. Os campos `h1`, `h2`, `est` e `clima` dizem quando algo aparece; vazio é sempre.
- `historia.js`: a história principal, em `capitulos` e `finais`. Cada linha de uma cena é uma fala, no formato `Nome: fala`.
- `admin-mundo.js`: as seções do admin para a torre, os chefes mundiais, o tempo e a história.
- `firme.js`: refaz o cenário se o navegador soltar as imagens guardadas, isola um desenho que falhe e guarda as últimas falhas (aba Mais, "Falhas guardadas").
- `marca.js`: destino marcado no mapa (`S.marca`), com seta e distância na tela, e o zoom e o tamanho do minimapa (guardados em `Op`).
