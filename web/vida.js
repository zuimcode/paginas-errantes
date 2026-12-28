// Coleta, pesca, maestrias, moradores que andam e as missões novas: só os dados. A lógica fica em coleta.js e tarefas.js.
const PALETA_POVO = { c: PALETA.cabelo, p: PALETA.pele, r: PALETA.roupa, m: PALETA.manto };
{
  const D = DADOS, mt = (n, arte, cor, valor, rar, d, pesca = '') => ({ n, arte, cor, valor, rar, d, pesca }); for (const m of Object.values(D.materiais)) m.pesca = '';
  Object.assign(D.regras, { baus: 45, armadilha: 20, renasce: 180, capMaestria: 100, marco: 25, xpMaestria: 1 });
  Object.assign(D.materiais, {
    madeira: mt('Madeira', 'm_madeira', '#a5703c', 4, 0, 'Ainda cheira a papel que nunca foi feito.'),
    pedra: mt('Pedra', 'm_pedra', '#8b90a6', 4, 0, 'Pesada, teimosa e muito útil.'),
    seiva: mt('Seiva Dourada', 'm_gota', '#e8a52c', 60, 2, 'Algumas árvores guardam uma gota de sol.'),
    gema: mt('Gema Bruta', 'm_cristal', '#e0559a', 200, 3, 'Ninguém sabe de que cor ela vai ficar.'),
    cobre: mt('Minério de Cobre', 'm_minerio', '#d9793b', 9, 0, 'Deixa os dedos com cheiro de moeda.'),
    prata: mt('Prata Fosca', 'm_minerio', '#d5dbe8', 26, 1, 'Perdeu o brilho junto com o reino.'),
    ametista: mt('Ametista de Feitiço', 'm_minerio', '#a86be0', 46, 1, 'Vibra quando alguém mente por perto.'),
    safira: mt('Safira de Chuva', 'm_minerio', '#3f8fe8', 80, 2, 'Cada uma guarda uma tempestade pequena.'),
    estelita: mt('Estelita Negra', 'm_minerio', '#ff5a7a', 130, 3, 'Caiu do céu antes de o império existir.'),
    lambari: mt('Lambari de Tinta', 'm_peixe', '#5a66c8', 8, 0, 'Mancha a mão de quem pega.', 'atlas'),
    pvirgula: mt('Peixe-vírgula', 'm_peixe', '#4fa86a', 22, 1, 'Nada, para um pouco, e nada de novo.', 'atlas'),
    encadernada: mt('Carpa Encadernada', 'm_peixe', '#c0453a', 150, 3, 'Tem capa dura e poucas páginas.', 'atlas'),
    sardinha: mt('Sardinha de Lata', 'm_peixe', '#9aa6b5', 20, 0, 'Já vem na lata. É a lata.', 'branco'),
    bagre: mt('Bagre Empoeirado', 'm_peixe', '#b8965a', 50, 1, 'Vive onde a água já desistiu.', 'branco'),
    fantasma: mt('Peixe-fantasma', 'm_peixe', '#dfe5f5', 330, 3, 'Metade dele está em outro lago.', 'branco'),
    botao: mt('Peixe-botão', 'm_peixe', '#e07aa8', 40, 0, 'Tem quatro furos e nenhuma pressa.', 'fiandeiras'),
    enguia: mt('Enguia de Linha', 'm_peixe', '#7d5aa6', 110, 2, 'Se der nó, é de propósito.', 'fiandeiras'),
    pgato: mt('Peixe-gato Preto', 'm_peixe', '#3a3158', 620, 3, 'Só vem quando não é chamado.', 'fiandeiras'),
    truta: mt('Truta Cantora', 'm_peixe', '#4fc3a8', 75, 1, 'Desafina um pouco fora da água.', 'orvalho'),
    lua: mt('Peixe-lua de Vidro', 'm_peixe', '#a8dcf5', 190, 2, 'Dá para ler através dele.', 'orvalho'),
    chuva: mt('Carpa de Chuva', 'm_peixe', '#2f78d8', 1100, 3, 'Sobe o rio, a chuva e às vezes a nuvem.', 'orvalho'),
    piranha: mt('Piranha de Nanquim', 'm_peixe', '#2c2f48', 130, 1, 'Morde primeiro e assina depois.', 'nanquim'),
    espada: mt('Peixe-espada Real', 'm_peixe', '#8fa0c8', 330, 2, 'Foi condecorado pelo império.', 'nanquim'),
    abismo: mt('Olho do Abismo', 'm_peixe', '#c02a4a', 1900, 3, 'Você olha para ele, e ele anota.', 'nanquim'),
    rascunho: mt('Primeiro Rascunho', 'm_peixe', '#ffc81f', 6000, 4, 'O primeiro peixe que alguém desenhou. Saiu torto e perfeito.', 'todos'),
  });
  for (const [k, m] of Object.entries({ atlas: 'cobre', branco: 'prata', fiandeiras: 'ametista', orvalho: 'safira', nanquim: 'estelita' })) D.reinos[k].minerio = m;
  const rc2 = (n, faz, rar, ouro, p, q = 1, base = '') => ({ n, faz, base, rar, q, ouro, p });
  Object.assign(D.receitas, {
    caldo: rc2('Caldo de Peixe', 'vida', 0, 0, { lambari: 2, folha: 2 }, 6), moqueca: rc2('Moqueca Azul', 'mana', 0, 0, { pvirgula: 1, tinta: 2 }, 6),
    armacobre: rc2('Pedra Mágica de Cobre', 'arma', 2, 90, { cobre: 10, madeira: 8, pedra: 6 }), mantomad: rc2('Manto de Casca', 'manto', 2, 90, { madeira: 16, folha: 8 }),
    colarmar: rc2('Colar de Escamas', 'colar', 2, 150, { sardinha: 5, pedra: 10 }), armaprata: rc2('Pedra Mágica de Prata', 'arma', 3, 1300, { prata: 18, madeira: 24, nucleo: 1 }),
    mantoprata: rc2('Manto de Prata', 'manto', 3, 1300, { prata: 16, pano: 12, nucleo: 1 }), anelame: rc2('Anel de Ametista', 'anel', 3, 1800, { ametista: 16, pedra: 30, nucleo: 1 }),
    chapeuame: rc2('Chapéu de Ametista', 'chapeu', 3, 1800, { ametista: 14, madeira: 30, enguia: 2 }), talissaf: rc2('Talismã de Safira', 'talisma', 3, 3200, { safira: 14, lua: 2, nucleo: 1 }),
    armaest: rc2('Pedra Mágica de Estelita', 'arma', 4, 18000, { estelita: 30, madeira: 80, gema: 4, nucleo: 6 }), chapeulen: rc2('Chapéu Lendário', 'chapeu', 4, 16000, { estelita: 18, linha: 40, seiva: 10, nucleo: 5 }),
    calcalen: rc2('Calça Lendária', 'calca', 4, 16000, { estelita: 18, pelo: 40, seiva: 10, nucleo: 5 }), luvaslen: rc2('Luvas Lendárias', 'luvas', 4, 16000, { estelita: 18, brasa: 60, gema: 3, nucleo: 5 }),
    botaslen: rc2('Botas Lendárias', 'botas', 4, 16000, { estelita: 18, lata: 40, gema: 3, nucleo: 5 }), colarlen: rc2('Colar Lendário', 'colar', 4, 16000, { safira: 40, chuva: 1, gema: 5, nucleo: 5 }), anellen: rc2('Anel Lendário', 'anel', 4, 16000, { ametista: 40, abismo: 1, gema: 5, nucleo: 5 }),
  });
  // v1, v2 e v3: quanto cada nível soma, em %; o que cada um faz está em EFEITOS_MAE
  D.maestrias = {
    lenha: { n: 'Lenhador', cor: '#7fae4a', d: 'Sobe ao derrubar árvores.', v1: 2, v2: 1, v3: .1, xp: 1 },
    mina: { n: 'Mineração', cor: '#8b90a6', d: 'Sobe ao quebrar pedras e minérios.', v1: 2, v2: 1, v3: .1, xp: 1 },
    costura: { n: 'Costura', cor: '#d0608f', d: 'Sobe ao criar ou melhorar roupas, colares, anéis e talismãs.', v1: .3, v2: .25, v3: .15, xp: 1 },
    arma: { n: 'Lapidação', cor: '#d9793b', d: 'Sobe ao criar ou melhorar pedras mágicas.', v1: .3, v2: .25, v3: .15, xp: 1 },
    pesca: { n: 'Pesca', cor: '#3f8fd6', d: 'Sobe ao tirar peixes da água.', v1: .5, v2: .8, v3: 2, xp: 1 },
  };
  D.inimigos.mimico = { n: 'Baú Faminto', arte: 'mimico', cor: '#a5703c', vida: 4, dano: 1.2, vel: 66, mov: 'segue', escala: 1.2, at: [{ t: 'leque', n: 5, v: 78, cd: 1.8, abre: 1.1 }, { t: 'investida', v: 190, cd: 3.4 }], mat: '' };

  /* moradores: anda vazio fica parado; cidade e estrada passeiam; mercador vende o que trouxe */
  for (const n of Object.values(D.npcs)) n.anda = '';
  const np = (n, reino, lugar, anda, corte, cabelo, pele, roupa, manto, ...falas) => ({ n, reino, lugar, anda, v: { corte, cabelo, pele, roupa, manto }, falas }), C = PALETA_POVO;
  Object.assign(D.npcs, {
    dirce: np('Dirce Muralha', 'atlas', 3, '', 5, C.c[1], C.p[3], C.r[6], C.m[1], 'Muro bom é o que ninguém precisa testar.', 'Ouvi um uivo estranho ontem. Uivo com sotaque.'),
    ulisses: np('Ulisses Lupa', 'atlas', 4, '', 2, C.c[4], C.p[0], C.r[1], C.m[4], 'Eu resolvo mistérios. Menos o das meias.', 'Repare no cabelo, na roupa e no jeito. Gente mente, pano não.'),
    tuca: np('Tuca Ligeiro', 'atlas', 0, 'cidade', 1, C.c[3], C.p[2], C.r[3], C.m[7], 'Não posso parar! Quer dizer, posso um pouquinho.', 'Já entreguei uma carta para mim mesmo. Chegou atrasada.'),
    iolanda: np('Iolanda Rede', 'atlas', 0, 'cidade', 3, C.c[6], C.p[4], C.r[4], C.m[0], 'Pesque onde a tinta encosta na terra.', 'Peixe bom vem para quem espera sem bufar.'),
    abel: np('Abel Andarilho', 'atlas', 1, 'estrada', 0, C.c[2], C.p[1], C.r[5], C.m[2], 'Ando desde ontem. Ou desde o mês passado, depende do mapa.', 'Bata numa árvore com vontade e ela devolve madeira.'),
    rosa: np('Rosa Vereda', 'atlas', 3, 'estrada', 3, C.c[0], C.p[4], C.r[7], C.m[5], 'As pedras com brilho têm minério. As sem brilho têm orgulho.', 'Se um baú sorrir, não abra perto do rosto.'),
    gil: np('Gilda Prego', 'branco', 3, '', 4, C.c[4], C.p[5], C.r[3], C.m[2], 'Tudo aqui já foi outra coisa. Eu também.', 'Me dê madeira e pedra e eu devolvo uma cidade.'),
    osmar: np('Osmar Pó', 'branco', 4, '', 5, C.c[2], C.p[2], C.r[2], C.m[0], 'Roubaram até a minha desconfiança.', 'Aqui não há trancas. Há vizinhos atentos.'),
    pita: np('Pita Recado', 'branco', 0, 'cidade', 0, C.c[7], C.p[3], C.r[0], C.m[5], 'Recado curto, passo longo.', 'O Nestor me deve três recados.'),
    ze: np('Zé Anzol', 'branco', 0, 'cidade', 2, C.c[0], C.p[4], C.r[1], C.m[4], 'Aqui se pesca lata. Às vezes tem peixe dentro.', 'O lago secou, mas ninguém contou para ele.'),
    vento: np('Dona Ventania', 'branco', 1, 'estrada', 3, C.c[4], C.p[1], C.r[6], C.m[7], 'O vento sabe o caminho. Ele só não sabe parar.', 'Vi uma casa inteira passar voando. Acenei.'),
    trapo: np('Trapo', 'branco', 3, 'estrada', 1, C.c[1], C.p[0], C.r[5], C.m[1], 'Procuro um sapato esquerdo. Só o esquerdo.', 'Estas ruínas têm mais prata do que moradores.'),
    hera: np('Hera Tricô', 'fiandeiras', 3, '', 3, C.c[1], C.p[1], C.r[5], C.m[6], 'Fio partido se emenda. Bruxa partida se zanga.', 'Durma com um olho aberto e a agulha na mão.'),
    corvina: np('Corvina Silêncio', 'fiandeiras', 4, '', 5, C.c[0], C.p[5], C.r[4], C.m[3], 'Eu escuto o que as árvores fingem não dizer.', 'Alguém aqui está mentindo. Talvez eu.'),
    zuca: np('Zuca Fuso', 'fiandeiras', 0, 'cidade', 1, C.c[3], C.p[2], C.r[6], C.m[4], 'Se eu parar de girar, caio.', 'As encomendas daqui às vezes se entregam sozinhas.'),
    malva: np('Malva Isca', 'fiandeiras', 0, 'cidade', 0, C.c[7], C.p[0], C.r[0], C.m[2], 'Uso botão velho como isca. Eles acham que é parente.', 'Enguia de linha se pesca com paciência e tesoura.'),
    morcego: np('Tio Coruja', 'fiandeiras', 1, 'estrada', 4, C.c[4], C.p[3], C.r[2], C.m[0], 'À noite as árvores trocam de lugar. Educadamente.', 'Lenha daqui é cara, porque ela negocia.'),
    amora: np('Amora', 'fiandeiras', 3, 'estrada', 5, C.c[1], C.p[4], C.r[7], C.m[5], 'Estou procurando a minha irmã. Ela está procurando a mim.', 'Ametista boa zumbe. Encoste o ouvido.'),
    ivone: np('Ivone Comporta', 'orvalho', 3, '', 2, C.c[2], C.p[4], C.r[0], C.m[4], 'A água obedece a quem pede com jeito.', 'Quando o rio sobe, a gente sobe junto.'),
    delfim: np('Delfim Concha', 'orvalho', 4, '', 1, C.c[6], C.p[1], C.r[3], C.m[1], 'Todo segredo deste porto acaba na maré.', 'Encontrei uma mensagem na garrafa. Era a conta.'),
    juca: np('Juca Canoa', 'orvalho', 0, 'cidade', 0, C.c[3], C.p[3], C.r[4], C.m[7], 'Remo é perna de quem tem pressa.', 'Já fui mais rápido, mas estava ladeira abaixo.'),
    sereno: np('Sereno Vara', 'orvalho', 0, 'cidade', 4, C.c[4], C.p[5], C.r[5], C.m[2], 'A truta canta antes de fisgar. Escute.', 'Peixe-lua só aparece para quem não aponta.'),
    brisa: np('Brisa Maré', 'orvalho', 1, 'estrada', 3, C.c[7], C.p[2], C.r[7], C.m[3], 'Sigo o rio até ele se cansar.', 'Safira nasce onde o raio beijou a pedra.'),
    lodo: np('Mestre Lodo', 'orvalho', 3, 'estrada', 5, C.c[5], C.p[4], C.r[2], C.m[0], 'Pise de leve. O chão aqui tem opinião.', 'Há baús no fundo do lago. Traga vara forte.'),
    ferraz: np('Sargento Ferraz', 'nanquim', 3, '', 2, C.c[0], C.p[2], C.r[1], C.m[5], 'Dormir é para quem já venceu.', 'Conte as flechas. Depois conte os amigos.'),
    sibila: np('Sibila Cinza', 'nanquim', 4, '', 3, C.c[4], C.p[0], C.r[2], C.m[6], 'O império tem espiões. Nós temos boa memória.', 'Desconfie de quem tem as botas limpas.'),
    fumo: np('Fumo', 'nanquim', 0, 'cidade', 1, C.c[1], C.p[3], C.r[6], C.m[1], 'Entrego rápido porque tenho medo.', 'Se eu sumir, é porque deu certo.'),
    berta: np('Berta Gelo', 'nanquim', 0, 'cidade', 5, C.c[6], C.p[1], C.r[4], C.m[2], 'Pescar no gelo é fácil. Difícil é a mão voltar.', 'Uma vez puxei um peixe-espada. Ele me desafiou.'),
    exilio: np('O Exilado', 'nanquim', 1, 'estrada', 4, C.c[4], C.p[5], C.r[7], C.m[6], 'Apagaram o meu nome. Me chame como quiser.', 'As pedras vermelhas caíram do céu. O império tem medo delas.'),
    lume: np('Irmã Lume', 'nanquim', 3, 'estrada', 3, C.c[3], C.p[4], C.r[3], C.m[0], 'Levo fogo de casa em casa. Faltam as casas.', 'Cada passo na neve preta é um verso.'),
    quinzinho: np('Quinzinho Caravana', 'todos', 0, 'mercador', 5, C.c[2], C.p[3], C.r[5], C.m[0], 'Trouxe coisas que nem eu sei o que são!', 'O estoque muda sempre. Eu também, mas por dentro.', 'Compre logo, a estrada não gosta de gente parada.'),
  });

  /* missões */
  const mi = (npc, tipo, n, reg, alvo, q, quem, xp, ouro, rar, d, obra = 'casa') => ({ npc, tipo, n, reg, alvo, q, quem, xp, ouro, rar, d, obra }); for (const m of Object.values(D.missoes)) m.obra = 'casa';
  Object.assign(D.missoes, {
    a7: mi('dirce', 'defesa', 'O moinho não cai', 1, 'virgula', 4, 'Moinho do Bosque', 30, 35, 2, 'As criaturas cismaram com o moinho velho. Segure quatro ondas. A última costuma trazer o chefe delas.', 'moinho'),
    a8: mi('dirce', 'cacada', 'A traça que comeu a lua', 0, 'traca', 3, 'Meia-Lua', 26, 45, 2, 'Tem uma traça enorme à solta. Siga os rastros dela pelos campos e acabe com a festa.'),
    a9: mi('ulisses', 'misterio', 'O sino que sumiu', 0, 'borrao', 1, 'o sino da cidade', 24, 40, 2, 'Levaram o sino da cidade! Há duas pistas nos campos, e alguém daqui viu alguma coisa. Junte tudo e me diga quem foi.'),
    a10: mi('ulisses', 'obra', 'Pás novas', 1, 'cobre', 15, 'o moinho queimado', 26, 25, 2, 'O incêndio levou as pás do outro moinho. Com madeira, pedra e um pouco de cobre ele gira de novo.', 'moinho'),
    a11: mi('tuca', 'entrega', 'Sopa quente', 1, 'borrao', 55, 'a sopa da Mirna', 20, 45, 1, 'O vigia do bosque está sem almoço. Leve a sopa antes que esfrie, e não derrame!'),
    a12: mi('iolanda', 'trazer', 'Peixe para a feira', 0, 'lambari', 6, '', 14, 40, -1, 'Seis lambaris frescos e a feira de amanhã está salva.'),
    b7: mi('gil', 'defesa', 'A última caixa-d\'água', 6, 'poeira', 4, 'Poço da Vila', 32, 35, 2, 'Sem o poço, ninguém fica. Aguente quatro ondas até o pó baixar.', 'poco'),
    b8: mi('gil', 'obra', 'Uma casa de pé', 5, 'prata', 20, 'a casa dos Remendo', 28, 25, 2, 'Se uma única casa voltar a ficar de pé, as pessoas voltam. Traga material e a gente ergue.', 'casa'),
    b9: mi('osmar', 'misterio', 'A panela de ouro', 6, 'rato', 1, 'a panela de ouro', 26, 45, 2, 'Era uma panela pintada de amarelo, mas era minha. Procure pistas na vila e pergunte por aí.'),
    b10: mi('osmar', 'cacada', 'O Colecionador', 7, 'sucata', 4, 'Colecionador', 30, 50, 3, 'Uma sucata gigante leva tudo o que brilha. Os rastros são fundos. Siga e recupere o nosso orgulho.'),
    b11: mi('pita', 'entrega', 'Remédio urgente', 6, 'rato', 80, 'o remédio da Dona Zefa', 22, 45, 1, 'Tem gente doente do outro lado das ruínas. O frasco é de vidro, então nada de apanhar no caminho.'),
    b12: mi('ze', 'trazer', 'Lata cheia', 5, 'sardinha', 8, '', 16, 40, -1, 'Oito sardinhas de lata. Vou abrir uma peixaria e um ferro-velho no mesmo balcão.'),
    f7: mi('hera', 'defesa', 'O farol das agulhas', 9, 'novelo', 5, 'Farol de Linha', 34, 35, 3, 'A luz do farol mantém as bruxas longe. Elas sabem disso, e vêm em cinco ondas.', 'farol'),
    f8: mi('hera', 'cacada', 'Sete Bigodes', 8, 'gato', 4, 'Sete Bigodes', 32, 50, 3, 'Um gato de breu do tamanho de uma carroça. Ele deixa rastros de propósito, para brincar.'),
    f9: mi('corvina', 'misterio', 'A sombra roubada', 9, 'aprendiz', 1, 'a sombra do Breno', 28, 45, 3, 'O Breno acordou sem sombra. Alguém a descosturou. Ache os sinais e me traga um nome.'),
    f10: mi('corvina', 'obra', 'O poço dos sussurros', 8, 'ametista', 22, 'o poço dos sussurros', 30, 25, 3, 'O poço contava segredos até desabar. Com pedra, madeira e ametista, ele volta a falar.', 'poco'),
    f11: mi('zuca', 'entrega', 'Vestido de festa', 10, 'novelo', 115, 'o vestido da noiva', 24, 45, 2, 'O casamento é hoje, do lado de lá do caldeirão! Um rasgão no vestido e estou perdido.'),
    f12: mi('malva', 'trazer', 'Botões que nadam', 8, 'botao', 8, '', 18, 40, -1, 'Preciso de oito peixes-botão. O casaco pediu.'),
    o7: mi('ivone', 'defesa', 'A comporta velha', 12, 'ra', 5, 'Comporta Velha', 36, 35, 3, 'Se a comporta quebrar, o jardim afoga. Eles vão tentar cinco vezes.', 'casa'),
    o8: mi('ivone', 'obra', 'Luz para os barcos', 11, 'safira', 25, 'o farol apagado', 32, 25, 3, 'O farol da várzea apagou e os barcos estão perdidos. A lente é de safira. O resto é trabalho.', 'farol'),
    o9: mi('delfim', 'misterio', 'A pérola do porto', 11, 'libelula', 1, 'a pérola do porto', 30, 45, 3, 'A pérola que acalma as ondas sumiu na madrugada. A maré deixou duas pistas, e o porto tem olhos.'),
    o10: mi('delfim', 'cacada', 'Mil Dentes', 13, 'aguaviva', 4, 'Mil Dentes', 36, 50, 3, 'Uma água-viva que aprendeu a andar em terra. Os rastros são molhados e perigosos.'),
    o11: mi('juca', 'entrega', 'Gelo no verão', 12, 'ra', 80, 'o bloco de gelo', 26, 45, 2, 'O bloco de gelo do hospital está derretendo na minha mão. Corra!'),
    o12: mi('sereno', 'trazer', 'Coral de trutas', 11, 'truta', 8, '', 18, 45, -1, 'Oito trutas e eu monto um coral. Depois eu solto, prometo.'),
    n7: mi('ferraz', 'defesa', 'A torre do sinal', 15, 'lobo', 6, 'Torre do Sinal', 42, 40, 3, 'A torre avisa os outros acampamentos. O império manda seis ondas. Mande seis de volta.', 'farol'),
    n8: mi('ferraz', 'cacada', 'O Carrasco Oco', 16, 'sentinela', 5, 'Carrasco Oco', 42, 55, 3, 'Uma sentinela que não obedece nem à Imperatriz. Siga os rastros, e não vá com pressa.'),
    n9: mi('sibila', 'misterio', 'O espião na vela', 14, 'estilhaco', 1, 'o mapa da resistência', 36, 45, 3, 'Alguém do acampamento vendeu o nosso mapa. Encontre provas antes que ele venda o resto.'),
    n10: mi('sibila', 'obra', 'Um teto na neve', 14, 'estelita', 30, 'o abrigo da neve', 38, 25, 3, 'As famílias dormem ao relento. Um abrigo de verdade muda tudo, e a estelita não deixa o frio entrar.', 'casa'),
    n11: mi('fumo', 'entrega', 'Brasa viva', 15, 'lobo', 80, 'a brasa da vela', 32, 50, 2, 'Outro acampamento ficou no escuro. Leve uma brasa da nossa vela. Se apagar, começa tudo de novo.'),
    n12: mi('berta', 'trazer', 'Dentes afiados', 14, 'piranha', 10, '', 22, 45, -1, 'Dez piranhas de nanquim. As serras do acampamento estão cegas.'),
  });
}
TIPOS_MISSAO.push(['defesa', 'Defender um lugar'], ['cacada', 'Caçar um monstro'], ['misterio', 'Resolver um mistério'], ['entrega', 'Entrega relâmpago'], ['obra', 'Reconstruir']);
const OBRAS = [['casa', 'Casa'], ['moinho', 'Moinho'], ['farol', 'Farol'], ['poco', 'Poço']], ANDANCAS = [['', 'Fica parado'], ['cidade', 'Passeia na cidade'], ['estrada', 'Anda pela estrada'], ['mercador', 'Mercador viajante']];
