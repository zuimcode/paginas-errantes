// Materiais, receitas, mochilas, moradores e missões. Entram em DADOS, então o admin também muda tudo daqui.
Object.assign(DADOS, {
  // valor: preço de venda de uma unidade; rar: cor da moldura
  materiais: {
    tinta: { n: 'Gota de Tinta', arte: 'm_gota', cor: '#4a55b0', valor: 3, rar: 0, d: 'Ainda tenta escrever sozinha.' },
    asa: { n: 'Asa Fina', arte: 'm_asa', cor: '#c9a86a', valor: 3, rar: 0, d: 'Leve como uma página virada.' },
    folha: { n: 'Folha Viva', arte: 'm_folha', cor: '#4f9a55', valor: 4, rar: 0, d: 'Continua crescendo depois de colhida.' },
    pagina: { n: 'Página Solta', arte: 'm_pagina', cor: '#e6d9b8', valor: 5, rar: 0, d: 'Alguém arrancou com pressa.' },
    osso: { n: 'Lasca de Osso', arte: 'm_osso', cor: '#d9cfb4', valor: 6, rar: 0, d: 'Dura, clara e um pouco mal-humorada.' },
    sal: { n: 'Cristal de Sal', arte: 'm_cristal', cor: '#7cc0dc', valor: 7, rar: 0, d: 'Conserva tudo, até mágoa.' },
    mola: { n: 'Mola de Corda', arte: 'm_mola', cor: '#cf9a3a', valor: 7, rar: 0, d: 'Ainda guarda meia volta.' },
    brasa: { n: 'Brasa Fria', arte: 'm_brasa', cor: '#df6a2c', valor: 9, rar: 1, d: 'Queima só quem duvida dela.' },
    pano: { n: 'Pano da Noite', arte: 'm_pano', cor: '#564a96', valor: 11, rar: 1, d: 'Um retalho do escuro.' },
    po: { n: 'Pó de Margem', arte: 'm_po', cor: '#c2ab7a', valor: 16, rar: 1, d: 'O que sobra quando a tinta vai embora.' },
    lata: { n: 'Chapa de Lata', arte: 'm_chapa', cor: '#93a0b0', valor: 20, rar: 1, d: 'Amassada, mas honesta.' },
    linha: { n: 'Linha Encantada', arte: 'm_linha', cor: '#d0608f', valor: 34, rar: 1, d: 'Dá nó sozinha se ficar entediada.' },
    pelo: { n: 'Tufo de Breu', arte: 'm_tufo', cor: '#54476e', valor: 36, rar: 1, d: 'Macio e difícil de enxergar.' },
    orvalho: { n: 'Gota de Orvalho', arte: 'm_gota', cor: '#4fc3dc', valor: 60, rar: 2, d: 'Canta baixinho perto da água.' },
    ferro: { n: 'Ferro Negro', arte: 'm_chapa', cor: '#454c66', valor: 90, rar: 2, d: 'Frio até perto do fogo.' },
    lasca: { n: 'Estilhaço Frio', arte: 'm_cristal', cor: '#6f86d6', valor: 95, rar: 2, d: 'Tinta congelada no meio de uma palavra.' },
    nucleo: { n: 'Coração de Página', arte: 'm_coracao', cor: '#e23b57', valor: 150, rar: 3, d: 'Só chefes têm um. Ainda bate.' },
  },
  // faz: um tipo de PECAS (sai no seu nível), vida, mana (poções), ovo ou mitico; p: materiais pedidos
  receitas: {
    pvida: { n: 'Poções de vida', faz: 'vida', base: '', rar: 0, q: 3, ouro: 0, p: { folha: 3, tinta: 1 } },
    pmana: { n: 'Poções de mana', faz: 'mana', base: '', rar: 0, q: 3, ouro: 0, p: { tinta: 3, asa: 1 } },
    pena: { n: 'Quartzo Raro', faz: 'arma', base: 'pena', rar: 2, q: 1, ouro: 80, p: { asa: 12, tinta: 12 } },
    adaga: { n: 'Ágata Rara', faz: 'arma', base: 'adaga', rar: 2, q: 1, ouro: 120, p: { osso: 8, sal: 8, pagina: 4 } },
    cajado: { n: 'Turmalina Rara', faz: 'arma', base: 'cajado', rar: 2, q: 1, ouro: 160, p: { folha: 14, brasa: 8 } },
    carimbo: { n: 'Basalto Raro', faz: 'arma', base: 'carimbo', rar: 2, q: 1, ouro: 160, p: { mola: 6, brasa: 8, tinta: 10 } },
    luneta: { n: 'Opala Rara', faz: 'arma', base: 'luneta', rar: 2, q: 1, ouro: 160, p: { sal: 12, mola: 5 } },
    manto: { n: 'Manto Raro', faz: 'manto', base: 'manto', rar: 2, q: 1, ouro: 140, p: { asa: 10, pano: 8 } },
    casaco: { n: 'Casaco Raro', faz: 'manto', base: 'casaco', rar: 2, q: 1, ouro: 80, p: { pagina: 6, folha: 12 } },
    capadura: { n: 'Capa Dura Rara', faz: 'manto', base: 'capadura', rar: 2, q: 1, ouro: 160, p: { osso: 10, pagina: 8, sal: 6 } },
    fita: { n: 'Fita Rara', faz: 'talisma', base: 'fita', rar: 2, q: 1, ouro: 200, p: { linha: 8, asa: 8 } },
    sinete: { n: 'Sinete Raro', faz: 'talisma', base: 'sinete', rar: 2, q: 1, ouro: 200, p: { brasa: 8, tinta: 16 } },
    medalha: { n: 'Medalha Rara', faz: 'talisma', base: 'medalha', rar: 2, q: 1, ouro: 200, p: { lata: 8, osso: 6 } },
    armaep: { n: 'Pedra Mágica Épica', faz: 'arma', base: '', rar: 3, q: 1, ouro: 1500, p: { nucleo: 3, lata: 12, linha: 12 } },
    armadep: { n: 'Manto Épico', faz: 'manto', base: '', rar: 3, q: 1, ouro: 1500, p: { nucleo: 3, pelo: 12, po: 16 } },
    amulep: { n: 'Talismã Épico', faz: 'talisma', base: '', rar: 3, q: 1, ouro: 2500, p: { nucleo: 4, orvalho: 14 } },
    armalen: { n: 'Pedra Mágica Lendária', faz: 'arma', base: '', rar: 4, q: 1, ouro: 20000, p: { nucleo: 10, ferro: 25, lasca: 25 } },
    armadlen: { n: 'Manto Lendário', faz: 'manto', base: '', rar: 4, q: 1, ouro: 20000, p: { nucleo: 10, ferro: 30, orvalho: 25 } },
    chapeur: { n: 'Chapéu Raro', faz: 'chapeu', base: '', rar: 2, q: 1, ouro: 120, p: { pano: 6, folha: 10 } },
    chapeue: { n: 'Chapéu Épico', faz: 'chapeu', base: '', rar: 3, q: 1, ouro: 1500, p: { nucleo: 2, linha: 14, asa: 20 } },
    calcar: { n: 'Calça Rara', faz: 'calca', base: '', rar: 2, q: 1, ouro: 120, p: { pano: 8, tinta: 10 } },
    calcae: { n: 'Calça Épica', faz: 'calca', base: '', rar: 3, q: 1, ouro: 1500, p: { nucleo: 2, pelo: 14, pano: 20 } },
    luvasr: { n: 'Luvas Raras', faz: 'luvas', base: '', rar: 2, q: 1, ouro: 120, p: { asa: 8, brasa: 5 } },
    luvase: { n: 'Luvas Épicas', faz: 'luvas', base: '', rar: 3, q: 1, ouro: 1500, p: { nucleo: 2, linha: 10, brasa: 20 } },
    botasr: { n: 'Botas Raras', faz: 'botas', base: '', rar: 2, q: 1, ouro: 120, p: { folha: 12, osso: 6 } },
    botase: { n: 'Botas Épicas', faz: 'botas', base: '', rar: 3, q: 1, ouro: 1500, p: { nucleo: 2, lata: 14, po: 12 } },
    colarr: { n: 'Colar Raro', faz: 'colar', base: '', rar: 2, q: 1, ouro: 120, p: { sal: 10, osso: 6 } },
    colare: { n: 'Colar Épico', faz: 'colar', base: '', rar: 3, q: 1, ouro: 1500, p: { nucleo: 2, orvalho: 10, sal: 24 } },
    anelr: { n: 'Anel Raro', faz: 'anel', base: '', rar: 2, q: 1, ouro: 120, p: { mola: 4, sal: 6 } },
    anele: { n: 'Anel Épico', faz: 'anel', base: '', rar: 3, q: 1, ouro: 1500, p: { nucleo: 2, lata: 10, orvalho: 8 } },
    ovo: { n: 'Ovo de Papel', faz: 'ovo', base: '', rar: 2, q: 1, ouro: 100, p: { nucleo: 1, pagina: 10, folha: 10 } },
    mitico: { n: 'Ovo Mítico', faz: 'mitico', base: '', rar: 4, q: 1, ouro: 50000, p: { nucleo: 60, linha: 60, brasa: 100, pano: 100 } },
  },
  // slots e poc (poções de cada tipo): 0 = sem limite
  mochilas: {
    sacola: { n: 'Sacola de Pano', slots: 168, poc: 10, preco: 0, cor: '#a58a62', d: 'A primeira de todas. Cabe o básico.' },
    carteiro: { n: 'Bolsa de Carteiro', slots: 252, poc: 25, preco: 500, cor: '#b0633a', d: 'Já levou cartas para lugares que não existem mais.' },
    viagem: { n: 'Mochila de Viagem', slots: 378, poc: 60, preco: 4000, cor: '#3f8a5c', d: 'Tem bolso para tudo, inclusive para os bolsos.' },
    bau: { n: 'Baú de Costas', slots: 560, poc: 150, preco: 20000, cor: '#8a5a2c', d: 'Pesado por fora, enorme por dentro.' },
    estante: { n: 'Estante Dobrável', slots: 840, poc: 400, preco: 80000, cor: '#5a6fc0', d: 'Uma biblioteca inteira que fecha com um clique.' },
    buraco: { n: 'Buraco Negro de Bolso', slots: 0, poc: 0, preco: 400000, cor: '#120d24', d: 'Cabe tudo. Não pergunte para onde vai.' },
  },
  // lugar: onde fica na cidade (0 a 5)
  npcs: {
    celina: { n: 'Celina Traço', reino: 'atlas', lugar: 0, v: { corte: 3, cabelo: '#7a4a2a', pele: '#c98f68', roupa: '#8e2c4a', manto: '#e8b04a' }, falas: ['Bem-vindo a Lombada. Se ouvir um barulho de papel rasgando, corra. Ou entre, se for do seu tipo.', 'Os borrões eram palavras. Esqueceram o que queriam dizer e ficaram bravos.', 'Eu desenho mapas. O problema é que o mundo não para de discordar de mim.'] },
    baltazar: { n: 'Baltazar Pires', reino: 'atlas', lugar: 1, v: { corte: 4, cabelo: '#c9ced8', pele: '#8a5a3c', roupa: '#3d4358', manto: '#7fd0c4' }, falas: ['Fui guarda da estrada por trinta anos. Ela nunca me agradeceu.', 'Quem anda de noite no Atlas precisa de duas coisas: luz e pernas.', 'O Portão? Já era velho quando o meu avô era novo.'] },
    mirna: { n: 'Mirna Caixote', reino: 'atlas', lugar: 2, v: { corte: 5, cabelo: '#c4568f', pele: '#edc39f', roupa: '#d8662f', manto: '#efe6cf' }, falas: ['Compro, vendo, troco e reclamo do preço.', 'Material bom é o que cai de criatura brava. As calmas não soltam nada.', 'Metade dos meus sócios está presa em alguma estrada agora mesmo.'] },
    zefa: { n: 'Dona Zefa', reino: 'branco', lugar: 0, v: { corte: 3, cabelo: '#c9ced8', pele: '#5b3826', roupa: '#5a4a5e', manto: '#e0705c' }, falas: ['Aqui a gente conserta até o que nunca funcionou.', 'A magia foi embora antes de eu nascer. Aprendi a não sentir falta.', 'Se achar uma parede de pé, agradeça. Ela está se esforçando.'] },
    caco: { n: 'Caco', reino: 'branco', lugar: 1, v: { corte: 1, cabelo: '#3f8a6b', pele: '#b87a52', roupa: '#8e2c4a', manto: '#c9cfdd' }, falas: ['Eu conheço todos os ratos daqui pelo nome. Eles não gostam disso.', 'Quando eu crescer, vou pintar tudo de novo. Com cor.', 'O Rei Sucata já foi uma pilha de panelas, sabia?'] },
    nestor: { n: 'Nestor Remendo', reino: 'branco', lugar: 2, v: { corte: 0, cabelo: '#1f1b24', pele: '#c98f68', roupa: '#2c5a3f', manto: '#e8b04a' }, falas: ['Vendo carroça usada. Bem usada. Usada demais.', 'Aqui o ouro rende, porque ninguém tem onde gastar.', 'Mana? Traga a sua de casa.'] },
    filo: { n: 'Filó Alfinete', reino: 'fiandeiras', lugar: 0, v: { corte: 3, cabelo: '#2b2f63', pele: '#f2cfa8', roupa: '#3b3f8f', manto: '#e0705c' }, falas: ['Eu era aprendiz da Vovó Agulha. Saí quando ela quis costurar a minha sombra.', 'Não pise nas linhas do chão. Algumas ainda estão ligadas a alguém.', 'Os gatos daqui não dão azar. Eles cobram.'] },
    breno: { n: 'Breno Carretel', reino: 'fiandeiras', lugar: 1, v: { corte: 2, cabelo: '#e9a13b', pele: '#edc39f', roupa: '#2c5a3f', manto: '#b9c4ff' }, falas: ['Vim cortar lenha há seis anos. As árvores ainda estão pensando no meu pedido.', 'Se uma tesoura sorrir para você, não sorria de volta.', 'O caminho muda, mas a estrada é teimosa.'] },
    lia: { n: 'Lia Botão', reino: 'fiandeiras', lugar: 2, v: { corte: 5, cabelo: '#6b2f3a', pele: '#8a5a3c', roupa: '#d8662f', manto: '#7fd0c4' }, falas: ['Costuro encomendas. Só não costuro promessas.', 'Linha encantada boa é a que reclama quando você corta.', 'A Vila Dedal cabe na palma da mão de quem sabe olhar.'] },
    marejo: { n: 'Seu Marejo', reino: 'orvalho', lugar: 0, v: { corte: 4, cabelo: '#c9ced8', pele: '#b87a52', roupa: '#1f6f6b', manto: '#fbf7ea' }, falas: ['O rio cantava em tom maior. Agora desafina, e ninguém dorme.', 'Pescar aqui é conversar. Às vezes eles respondem.', 'A nascente está turva. Alguma coisa gorda e dourada mora lá.'] },
    nina: { n: 'Nina Vitória', reino: 'orvalho', lugar: 1, v: { corte: 0, cabelo: '#1f1b24', pele: '#8a5a3c', roupa: '#c4568f', manto: '#d7e8c8' }, falas: ['Cuido do jardim. O jardim cuida de mim. A lótus cuida do almoço dela.', 'Água rasa refresca. Água funda guarda segredo.', 'As libélulas são de vidro, então cuidado com os cacos.'] },
    tome: { n: 'Tomé Remanso', reino: 'orvalho', lugar: 2, v: { corte: 1, cabelo: '#3f8a6b', pele: '#f2cfa8', roupa: '#d8662f', manto: '#b9c4ff' }, falas: ['Meu barco afundou. Mas afundou com estilo.', 'Orvalho guardado vale mais do que ouro molhado.', 'Se a rã parar de tocar, abaixe.'] },
    odete: { n: 'Capitã Odete', reino: 'nanquim', lugar: 0, v: { corte: 2, cabelo: '#6b2f3a', pele: '#5b3826', roupa: '#3d4358', manto: '#e8b04a' }, falas: ['Esta vela nunca apagou. Já o resto do acampamento, várias vezes.', 'O império apaga um nome por dia. Hoje não vai ser o seu.', 'Lute perto de alguém. O frio daqui escolhe quem está só.'] },
    pavio: { n: 'Pavio', reino: 'nanquim', lugar: 1, v: { corte: 5, cabelo: '#e9a13b', pele: '#edc39f', roupa: '#8e2c4a', manto: '#2a2740' }, falas: ['Sou batedor. Bato em retirada, principalmente.', 'As sentinelas são ocas. O eco lá dentro dá medo.', 'Neve preta não derrete. Já tentei.'] },
    greta: { n: 'Greta Ferrugem', reino: 'nanquim', lugar: 2, v: { corte: 4, cabelo: '#c9ced8', pele: '#f2cfa8', roupa: '#5a4a5e', manto: '#7fd0c4' }, falas: ['Eu fazia armaduras para o império. Agora faço buracos nelas.', 'Traga ferro negro e eu esqueço de onde veio.', 'A Imperatriz não sente frio. Ela é o frio.'] },
  },
});

/* que material cada criatura solta */
for (const [m, l] of Object.entries({ tinta: ['borrao', 'rabisco'], asa: ['traca', 'corvo', 'coruja', 'libelula'], folha: ['virgula', 'cogumelo', 'lotus'], sal: ['caranguejo', 'cristal', 'miragem'], brasa: ['brasa', 'carneiro', 'arauto'], pano: ['vulto', 'lanterneiro'], pagina: ['livro', 'rato'], mola: ['soldado'], osso: ['ossada'], po: ['poeira', 'espantalho'], lata: ['sucata'], linha: ['novelo', 'aprendiz', 'tesoura'], pelo: ['gato', 'lobo'], orvalho: ['ra', 'aguaviva'], ferro: ['sentinela', 'canhao'], lasca: ['estilhaco'] })) for (const k of l) DADOS.inimigos[k].mat = m;
for (const e of Object.values(DADOS.inimigos)) if (e.chefe) e.mat = 'nucleo';

/* missões. reg: região (posição na lista); alvo: criatura ou material; q: quantidade, ondas ou segundos;
   xp e ouro valem por tantos inimigos daquela região; rar: raridade do equipamento dado (-1, nenhum) */
{
  const mi = (npc, tipo, n, reg, alvo, q, quem, xp, ouro, rar, d) => ({ npc, tipo, n, reg, alvo, q, quem, xp, ouro, rar, d });
  DADOS.missoes = {
    a1: mi('celina', 'matar', 'Palavras com raiva', 0, 'borrao', 12, '', 12, 15, 1, 'Os borrões chegaram perto demais do muro. Afaste doze deles e eu termino este mapa.'),
    a2: mi('celina', 'trazer', 'Tinta para o mapa', 0, 'tinta', 8, '', 10, 20, -1, 'Acabou a minha tinta, e a que anda por aí tem pernas. Traga oito gotas.'),
    a3: mi('baltazar', 'escolta', 'Um professor perdido', 0, '', 1, 'Professor Anacleto', 18, 25, 2, 'O professor quer estudar os campos de perto. Leve-o até o posto da estrada e não deixe que ele tente conversar com as traças.'),
    a4: mi('baltazar', 'area', 'O marco do bosque', 1, '', 25, '', 20, 25, 2, 'Havia um posto nosso no Bosque das Vírgulas. Fique no marco até a bandeira firmar.'),
    a5: mi('mirna', 'carroca', 'Eixo partido', 1, '', 3, 'Jacinto Mascate', 22, 40, 2, 'O Jacinto quebrou o eixo no bosque e as criaturas já sentiram o cheiro da mercadoria. Vá logo!'),
    a6: mi('mirna', 'trazer', 'Sal de verdade', 2, 'sal', 12, '', 16, 45, -1, 'Preciso de doze cristais de sal. Não pergunte para quê. É para o almoço.'),
    b1: mi('zefa', 'matar', 'Ninho na despensa', 5, 'rato', 15, '', 14, 20, 1, 'Os ratos de papel comeram o nosso livro de receitas. Quinze a menos já ajuda.'),
    b2: mi('zefa', 'trazer', 'Remendo de lata', 7, 'lata', 10, '', 16, 30, -1, 'O telhado pede dez chapas de lata. A chuva daqui é poeira, mas incomoda.'),
    b3: mi('caco', 'escolta', 'De volta para casa', 5, '', 1, 'Vó Lindaura', 20, 25, 2, 'A minha vó quer ver a casa antiga dela mais uma vez. Eu iria junto, mas ela disse que eu falo demais.'),
    b4: mi('caco', 'area', 'A praça é nossa', 6, '', 30, '', 22, 25, 2, 'A praça da Vila Esquecida era o melhor lugar para brincar. Tome ela de volta!'),
    b5: mi('nestor', 'carroca', 'Usada demais', 6, '', 3, 'Tião Rebite', 24, 45, 2, 'Vendi uma carroça para o Tião e ela durou meia estrada. Ajude o homem, antes que ele peça o dinheiro de volta.'),
    b6: mi('nestor', 'matar', 'Espantar quem espanta', 6, 'espantalho', 12, '', 16, 35, 2, 'Os espantalhos ficaram tão sós que agora espantam freguês. Tire doze do caminho.'),
    f1: mi('filo', 'matar', 'Pontos soltos', 8, 'novelo', 15, '', 16, 20, 2, 'Cada novelo desses prende alguém numa costura. Desfaça quinze.'),
    f2: mi('filo', 'trazer', 'Doze metros de encanto', 9, 'linha', 12, '', 18, 30, -1, 'Com doze linhas encantadas eu descosturo a sombra de um amigo.'),
    f3: mi('breno', 'escolta', 'O lenhador apressado', 8, '', 1, 'Ivo Machadinha', 22, 25, 2, 'O Ivo jura que sabe o caminho. Ele também jurava ontem.'),
    f4: mi('breno', 'area', 'Clareira sem teia', 9, '', 30, '', 24, 25, 3, 'Se alguém segurar a clareira por um tempo, as teias secam sozinhas.'),
    f5: mi('lia', 'carroca', 'Encomenda atrasada', 10, '', 4, 'Rute Fivela', 28, 45, 3, 'A Rute vinha com os meus tecidos e parou perto do caldeirão. Logo lá.'),
    f6: mi('lia', 'trazer', 'Forro de inverno', 9, 'pelo', 14, '', 18, 40, -1, 'Catorze tufos de breu dão um forro que nem o frio encontra.'),
    o1: mi('marejo', 'matar', 'Fora do tom', 11, 'ra', 16, '', 16, 20, 2, 'As rãs-tambor batem fora do ritmo desde que a água mudou. Cale dezesseis.'),
    o2: mi('marejo', 'trazer', 'Água limpa', 12, 'orvalho', 14, '', 18, 30, -1, 'Catorze gotas de orvalho puro e eu limpo o poço da vila.'),
    o3: mi('nina', 'escolta', 'A botânica teimosa', 11, '', 1, 'Doutora Celeste', 24, 25, 3, 'A doutora quer uma muda que só cresce na várzea. As plantas de lá também querem a doutora.'),
    o4: mi('nina', 'area', 'Canteiro sitiado', 13, '', 35, '', 26, 25, 3, 'O canteiro mais velho do jardim está cercado. Segure o lugar até as raízes acordarem.'),
    o5: mi('tome', 'carroca', 'Longe do mar', 12, '', 4, 'Gil Redinha', 28, 45, 3, 'O Gil trocou o barco por uma carroça. A carroça também encalhou.'),
    o6: mi('tome', 'matar', 'Cacos no ar', 12, 'libelula', 16, '', 18, 35, 2, 'As libélulas furaram a minha vela nova. Dezesseis, por favor, e com capricho.'),
    n1: mi('odete', 'matar', 'Olhos na neve', 14, 'lobo', 18, '', 18, 20, 3, 'Os lobos contam ao império onde estamos. Dezoito não vão contar nada.'),
    n2: mi('odete', 'area', 'Uma vela na muralha', 15, '', 40, '', 30, 30, 3, 'Se a nossa luz ficar acesa na muralha, o reino inteiro vai ver. Segure a posição.'),
    n3: mi('pavio', 'escolta', 'A testemunha', 14, '', 1, 'Escriba Amaro', 28, 30, 3, 'Este homem decorou todos os nomes que o império apagou. Ele precisa chegar vivo.'),
    n4: mi('pavio', 'matar', 'Eco vazio', 16, 'sentinela', 18, '', 20, 30, 3, 'Derrube dezoito sentinelas. Vou contar daqui, bem de longe.'),
    n5: mi('greta', 'carroca', 'Contrabando de carvão', 15, '', 5, 'Zeca Fagulha', 34, 50, 3, 'O Zeca traz o carvão que mantém todo mundo vivo. A carroça quebrou debaixo da muralha.'),
    n6: mi('greta', 'trazer', 'Armadura às avessas', 15, 'ferro', 20, '', 22, 45, -1, 'Vinte barras de ferro negro. Vou devolver ao império em forma de martelo.'),
  };
}
const TIPOS_MISSAO = [['matar', 'Derrotar criaturas'], ['trazer', 'Trazer materiais'], ['escolta', 'Escoltar alguém'], ['area', 'Dominar uma área'], ['carroca', 'Salvar comerciante na carroça']];
const FAZ_RECEITA = [...Object.entries(PECAS).map(([t, p]) => [t, p.n]), ['vida', 'Poções de vida'], ['mana', 'Poções de mana'], ['ovo', 'Ovo de pet'], ['mitico', 'Ovo mítico']];
const VESTE = { ...Object.fromEntries(Object.entries(PECAS).map(([t, p]) => [t, p.em.length > 1 ? p.pl : p.n])), mochila: 'Mochila', raca: 'Raça', capa: 'Manto de aparência' };
// efeitos que cada um pode esconder; não mudam bônus nem poderes
const EFEITOS_VER = { livro: 'Grimório', espirito: 'Espírito', aura: 'Aura', titulo: 'Título', nome: 'Nome', conj: 'Conjunto mítico', forma: 'Transformação', asas: 'Asas e brilho da raça', inata: 'Habilidade inata', golpes: 'Luzes e faíscas dos golpes' };
