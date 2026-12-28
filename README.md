# Páginas Errantes: RPG de ação com grimórios

Ação em tempo real vista de cima, em português, um jogador, sem internet. Nome, mundo, personagens e arte próprios. A IA (Gemini, chave do jogador) é opcional, só para pedir mudanças no admin.

- `web/`: o jogo. `dados.js` (grimórios, criaturas, masmorras, itens, pets), `regras.js` (ficha, itens, limpeza de dados), `arte.js` (pixel art por código), `mapa.js` (mundo e masmorras gerados), `magias.js` (as magias e os ataques), `motor.js` (tempo real e desenho), `telas.js`, `admin.js`, `inicio.js`.
- Celular: `bash android/montar.sh NUMERO` gera `paginas-errantes.apk`; o número precisa ser maior que o da versão instalada. Precisa de `android/assinatura.jks` e `android/senha.txt`, que não ficam no repositório. Para criar uma chave sua:
  `keytool -genkeypair -keystore android/assinatura.jks -alias jogo -keyalg RSA -keysize 2048 -validity 20000`, e escreva a senha escolhida em `android/senha.txt`.
- PC: `python3 montar-pc.py` junta tudo em `paginas-errantes-pc.html`, que abre com dois cliques.
- Reinos: são cinco mapas grandes, ligados pelo Portão de cada cidade. Nomes, níveis e regras ficam em `reinos` e `regioes` (`dados.js`); o relevo de cada um, em `RELEVO` (`mapa.js`).
- O nível máximo é 1000. A curva de XP e os limites dos atributos ficam no começo de `regras.js`.
- `povo.js`: materiais, receitas, mochilas, moradores e missões. `missoes.js`: conversa e andamento das missões.
- `vida.js`: dados da coleta, dos peixes, das maestrias, dos moradores que andam e das missões novas. `coleta.js`: árvores, pedras, minérios, pesca, maestrias, baús, mercador e andarilhos. `tarefas.js`: defesa, caçada, mistério, entrega relâmpago e reconstrução.
- Equipamento: os tipos e os onze espaços ficam em `PECAS` (`dados.js`). O manto usa a lista `armaduras` e o talismã a lista `amuletos`, para jogos salvos antigos continuarem valendo.
- `montaria.js`: evolução dos pets míticos, montaria e os poderes e desenhos do dragão e da aranha. `feras.js`: o mesmo para a fênix, a serpente e o besouro forja, com o botão próprio de cada um.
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
- Cair leva tudo o que está na mochila (itens, materiais, ovos e poções). Equipamento, pets e baú de casa ficam. A regra `perdeMochila` desliga isso no admin.
- Vermelho (`COR_MITICO` em `arte.js`) é a cor do que é mítico; dourado é lendário.
