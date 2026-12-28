// Dados do jogo. Tudo daqui pode ser mudado no painel de admin; o save guarda só as diferenças.
const ATTRS = { poder: ['Poder', 'Aumenta todo o dano'], agil: ['Agilidade', 'Anda e ataca mais rápido'], vigor: ['Vigor', 'Mais vida e recuperação'], espirito: ['Espírito', 'Mais mana e recuperação'], guarda: ['Guarda', 'Reduz o dano que você leva'], sorte: ['Sorte', 'Acertos críticos e achados melhores'] };
const RARIDADES = [['Comum', '#aeb6c9'], ['Incomum', '#5fc98a'], ['Rara', '#5aa9ff'], ['Épica', '#c58bff'], ['Lendária', '#ffb938']];
const CAPITULOS = [1, 8, 20, 35]; // nível em que cada magia se abre

const mg = (n, a, custo, cd, poder, d) => ({ n, a, custo, cd, poder, d });
const DADOS = {
  regras: { cap: 50, xp: 1, ouro: 1, achados: 1, inimigos: 14, rasgos: 7, duraRasgo: 240, perdaOuro: 25 },
  grimorios: {
    tempo: { n: 'Ampulheta Rachada', el: 'Tempo', cor: '#19b3a2', ataque: 'eco', ritmo: 2.6, dano: 1, alcance: 118, d: 'Cada disparo volta a acontecer um instante depois. Controle o ritmo da luta e desfaça seus erros.',
      heroi: { nome: 'Ilda Corvelo', d: 'Aprendiz de relojoeira que chegou atrasada ao próprio destino.', v: { corte: 2, cabelo: '#c9ced8', pele: '#c98f68', roupa: '#1f6f6b', manto: '#e8b04a' } }, at: { espirito: 3, agil: 2 },
      magias: [mg('Bolha Lenta', 'bolha', 22, 9, 0, 'Uma área onde inimigos e projéteis quase param.'), mg('Rebobinar', 'rebobinar', 28, 14, 0, 'Volta para onde você estava há 3 segundos, com a vida daquela hora.'), mg('Segundo Repetido', 'repetir', 34, 18, 1, 'Por 6 segundos, cada disparo ecoa três vezes.'), mg('Meio-dia Parado', 'parar', 60, 40, 0, 'O mundo inteiro para por 4 segundos. Só você se move.')] },
    vazio: { n: 'Livro Mudo', el: 'Antimagia', cor: '#5d6680', ataque: 'corte', ritmo: 2.7, dano: 1.75, alcance: 40, d: 'Sem projéteis: suas manoplas batem de perto e apagam a magia inimiga. Cada projétil apagado devolve mana.',
      heroi: { nome: 'Bento Saraiva', d: 'Estivador calado. O livro dele não tem uma palavra sequer.', v: { corte: 4, cabelo: '#3a2a22', pele: '#8a5a3c', roupa: '#3d4358', manto: '#c9cfdd' } }, at: { vigor: 3, guarda: 2 },
      magias: [mg('Passo Oco', 'investir', 12, 3.5, 2.2, 'Avança sem poder ser atingido, ferindo quem estiver no caminho.'), mg('Rasgo Mudo', 'rasgo', 20, 6, 3, 'Uma meia-lua que atravessa tudo e apaga projéteis.'), mg('Redoma Vazia', 'redoma', 35, 16, .7, 'Por 4 segundos, nenhum projétil chega perto de você.'), mg('Ponto Final', 'pontofinal', 40, 24, 9, 'Um golpe no chão que gasta toda a sua mana. Quanto mais mana, mais forte.')] },
    osso: { n: 'Ossuário de Bolso', el: 'Osso', cor: '#d9c99a', ataque: 'costela', ritmo: 1.9, dano: 1.05, alcance: 100, d: 'Costelas que atravessam os inimigos e voltam para a sua mão. Levante muros e ajudantes.',
      heroi: { nome: 'Nara Quiroga', d: 'Restauradora de museu que conversa com as peças.', v: { corte: 3, cabelo: '#6b2f3a', pele: '#e3b38c', roupa: '#5a4a5e', manto: '#efe6cf' } }, at: { vigor: 2, guarda: 3 },
      magias: [mg('Muralha de Costelas', 'muralha', 20, 9, 0, 'Um muro que segura projéteis e inimigos por 6 segundos.'), mg('Ajudantes de Ossos', 'ajudantes', 34, 16, .8, 'Dois esqueletos lutam ao seu lado por 14 segundos.'), mg('Jardim de Espinhos', 'espinhos', 34, 11, 2.2, 'Espinhos brotam do chão em volta do alvo.'), mg('Colosso', 'colosso', 65, 42, 3.2, 'Um gigante de ossos luta por você durante 16 segundos.')] },
    luz: { n: 'Prisma Encadernado', el: 'Luz', cor: '#ffc81f', ataque: 'raio', ritmo: 3.1, dano: 1.15, alcance: 125, d: 'Raios quase instantâneos que saltam de um inimigo para outro. Muito veloz, pouco resistente.',
      heroi: { nome: 'Téo Farol', d: 'Filho de faroleira. Nunca viu a própria sombra.', v: { corte: 1, cabelo: '#e9a13b', pele: '#f2cfa8', roupa: '#d8662f', manto: '#fff2c2' } }, at: { agil: 3, sorte: 2 },
      magias: [mg('Passo de Luz', 'clarao', 14, 4, 1.8, 'Você salta num clarão que queima quem ficou para trás.'), mg('Lança Solar', 'lanca', 28, 7, 4.2, 'Um feixe largo que atravessa tudo até o horizonte.'), mg('Prisma Fincado', 'prisma', 32, 15, .8, 'Um cristal que dispara raios sozinho por 12 segundos.'), mg('Aurora', 'aurora', 60, 36, 1.3, 'Seis feixes giram à sua volta e curam você.')] },
    estrela: { n: 'Atlas do Céu', el: 'Estrela', cor: '#6474ff', ataque: 'estrela', ritmo: 2.4, dano: .8, alcance: 135, d: 'Estrelas que perseguem o alvo. Desenhe constelações e puxe os inimigos para o escuro.',
      heroi: { nome: 'Yumi Andorinha', d: 'Cartógrafa que mapeou tudo, menos o caminho de casa.', v: { corte: 0, cabelo: '#2b2f63', pele: '#edc39f', roupa: '#3b3f8f', manto: '#b9c4ff' } }, at: { poder: 2, espirito: 3 },
      magias: [mg('Constelação', 'constelacao', 24, 8, .9, 'Cinco estrelas ligadas por linhas que ferem quem cruza.'), mg('Órbita', 'orbita', 28, 15, 1, 'Seis estrelas giram à sua volta, ferindo e bloqueando projéteis.'), mg('Poço Escuro', 'poco', 38, 17, .8, 'Puxa todos para o centro e colapsa no fim.'), mg('Chuva de Cometas', 'cometas', 62, 34, 3.4, 'Doze cometas caem sobre os inimigos.')] },
    palavra: { n: 'Léxico Inquieto', el: 'Palavra', cor: '#2f9e57', ataque: 'letra', ritmo: 3.3, dano: .95, alcance: 112, d: 'Você atira letras. A quarta completa uma palavra: FOGO queima, GELO atrasa, RAIO salta. Suas ordens são obedecidas.',
      heroi: { nome: 'Otto Verso', d: 'Carteiro que quase não fala, porque sabe o que acontece.', v: { corte: 5, cabelo: '#1f1b24', pele: '#b87a52', roupa: '#2c5a3f', manto: '#d7e8c8' } }, at: { poder: 3, espirito: 2 },
      magias: [mg('PARE', 'pare', 22, 9, .6, 'Os inimigos por perto obedecem e ficam imóveis.'), mg('CURE', 'cure', 30, 14, 0, 'Recupera um terço da vida e continua curando.'), mg('CAIA', 'caia', 36, 10, 4.6, 'A palavra despenca sobre o alvo.'), mg('FIM', 'fim', 65, 38, 7, 'Derrota na hora quem estiver com menos de um terço da vida. Fere muito os demais.')] },
  },
  regioes: [
    { n: 'Campos de Rascunho', nv: [1, 10], cor: '#e9e2c4', linha: '#b9c7cf', planta: '#7fa05a', bichos: ['borrao', 'traca', 'rabisco'], guarda: 'g0' },
    { n: 'Bosque das Vírgulas', nv: [10, 20], cor: '#c3dcb4', linha: '#8fb585', planta: '#3f7d4c', bichos: ['virgula', 'cogumelo', 'corvo', 'traca'], guarda: 'g1' },
    { n: 'Salina Apagada', nv: [20, 30], cor: '#cfe3ec', linha: '#a3c3d4', planta: '#6fa7bd', bichos: ['caranguejo', 'cristal', 'miragem'], guarda: 'g2' },
    { n: 'Serra Carmim', nv: [30, 40], cor: '#eabfae', linha: '#d1937f', planta: '#a4473d', bichos: ['brasa', 'carneiro', 'arauto'], guarda: 'g3' },
    { n: 'Margem da Noite', nv: [40, 50], cor: '#6f6ba3', linha: '#8f8cc4', planta: '#37346a', bichos: ['vulto', 'lanterneiro', 'coruja', 'livro'], guarda: 'g4' },
  ],
  // vida e dano multiplicam a tabela por nível; at = ataques (t: tipo, n: projéteis, v: velocidade, cd: intervalo)
  inimigos: {
    borrao: { n: 'Borrão', arte: 'borrao', cor: '#4a4f7a', vida: 1, dano: 1, vel: 26, mov: 'segue', at: [{ t: 'mira', n: 1, v: 58, cd: 1.9 }] },
    traca: { n: 'Traça', arte: 'traca', cor: '#a58a5c', vida: .7, dano: .8, vel: 44, mov: 'orbita', at: [{ t: 'leque', n: 2, v: 62, cd: 2.1, abre: .35 }] },
    rabisco: { n: 'Rabisco', arte: 'rabisco', cor: '#b3543f', vida: 1.2, dano: 1.2, vel: 34, mov: 'segue', at: [{ t: 'investida', n: 1, v: 150, cd: 3 }] },
    virgula: { n: 'Vírgula', arte: 'virgula', cor: '#3f7f63', vida: 1, dano: 1, vel: 38, mov: 'orbita', at: [{ t: 'leque', n: 3, v: 64, cd: 2, abre: .6 }] },
    cogumelo: { n: 'Cogumelo-Tinteiro', arte: 'cogumelo', cor: '#8c4f94', vida: 1.7, dano: 1, vel: 0, mov: 'parado', at: [{ t: 'anel', n: 10, v: 46, cd: 2.6 }] },
    corvo: { n: 'Corvo-Pena', arte: 'corvo', cor: '#39405f', vida: .8, dano: 1, vel: 60, mov: 'foge', at: [{ t: 'mira', n: 3, v: 78, cd: 2.4 }] },
    caranguejo: { n: 'Caranguejo de Sal', arte: 'caranguejo', cor: '#4f8fa8', vida: 2.1, dano: 1.1, vel: 24, mov: 'segue', at: [{ t: 'leque', n: 5, v: 56, cd: 2.4, abre: 1.2 }] },
    cristal: { n: 'Espelhinho', arte: 'cristal', cor: '#7b8fd6', vida: 1.3, dano: .9, vel: 12, mov: 'vaga', at: [{ t: 'espiral', n: 4, v: 52, cd: .42, giro: .3 }] },
    miragem: { n: 'Miragem', arte: 'miragem', cor: '#d08a3c', vida: .9, dano: 1.1, vel: 30, mov: 'pisca', at: [{ t: 'anel', n: 7, v: 60, cd: 2.2 }, { t: 'mira', n: 2, v: 84, cd: 3 }] },
    brasa: { n: 'Brasa Viva', arte: 'brasa', cor: '#df6a2c', vida: 1, dano: 1.1, vel: 56, mov: 'orbita', at: [{ t: 'mira', n: 2, v: 74, cd: 1.5 }] },
    carneiro: { n: 'Carneiro Rubro', arte: 'carneiro', cor: '#a8393f', vida: 2.2, dano: 1.4, vel: 36, mov: 'segue', at: [{ t: 'investida', n: 1, v: 190, cd: 2.8 }, { t: 'anel', n: 8, v: 50, cd: 4 }] },
    arauto: { n: 'Arauto Carmim', arte: 'arauto', cor: '#8e2c4a', vida: 1.5, dano: 1, vel: 24, mov: 'foge', at: [{ t: 'espiral', n: 3, v: 58, cd: .3, giro: .37 }] },
    vulto: { n: 'Vulto', arte: 'vulto', cor: '#38335e', vida: 1.1, dano: 1.3, vel: 50, mov: 'pisca', at: [{ t: 'leque', n: 5, v: 82, cd: 2.1, abre: .8 }] },
    lanterneiro: { n: 'Lanterneiro', arte: 'lanterneiro', cor: '#4d5d7d', vida: 1.8, dano: 1.1, vel: 28, mov: 'foge', at: [{ t: 'anel', n: 12, v: 54, cd: 2.8 }, { t: 'mira', n: 3, v: 88, cd: 2 }] },
    coruja: { n: 'Coruja Vazia', arte: 'coruja', cor: '#6a5688', vida: 1.4, dano: 1.1, vel: 46, mov: 'orbita', at: [{ t: 'parede', n: 7, v: 62, cd: 2.6 }] },
    livro: { n: 'Livro Mordedor', arte: 'livro', cor: '#7a4a35', vida: 1.4, dano: 1.2, vel: 40, mov: 'segue', at: [{ t: 'leque', n: 4, v: 66, cd: 2, abre: .9 }] },
    soldado: { n: 'Soldado de Corda', arte: 'soldado', cor: '#b88a34', vida: 1.4, dano: 1, vel: 32, mov: 'segue', at: [{ t: 'mira', n: 4, v: 72, cd: 2.4 }] },
    ossada: { n: 'Ossada Avulsa', arte: 'ossada', cor: '#a39a86', vida: 1.1, dano: 1, vel: 36, mov: 'orbita', at: [{ t: 'leque', n: 3, v: 66, cd: 1.9, abre: .5 }] },
    // guardiões das regiões
    g0: { n: 'Borrão-Mãe', arte: 'borrao', escala: 3, chefe: true, cor: '#343a6b', vida: 32, dano: 1, vel: 20, mov: 'segue', fases: [{ ate: 1, at: [{ t: 'anel', n: 12, v: 46, cd: 2.4 }, { t: 'leque', n: 3, v: 66, cd: 1.6, abre: .5 }] }, { ate: .5, at: [{ t: 'anel', n: 16, v: 52, cd: 2 }, { t: 'invoca', n: 2, q: 'borrao', cd: 8 }, { t: 'mira', n: 3, v: 76, cd: 1.6 }] }] },
    g1: { n: 'Rainha das Vírgulas', arte: 'virgula', escala: 3, chefe: true, cor: '#1f6b4d', vida: 36, dano: 1.05, vel: 34, mov: 'orbita', fases: [{ ate: 1, at: [{ t: 'espiral', n: 2, v: 56, cd: .2, giro: .33 }, { t: 'leque', n: 5, v: 70, cd: 2.6, abre: 1 }] }, { ate: .5, at: [{ t: 'espiral', n: 4, v: 58, cd: .26, giro: -.28 }, { t: 'invoca', n: 2, q: 'virgula', cd: 9 }] }] },
    g2: { n: 'Patriarca de Sal', arte: 'caranguejo', escala: 3, chefe: true, cor: '#2f6f8c', vida: 44, dano: 1.1, vel: 26, mov: 'segue', fases: [{ ate: 1, at: [{ t: 'parede', n: 9, v: 56, cd: 2.2 }, { t: 'investida', n: 1, v: 170, cd: 5 }] }, { ate: .5, at: [{ t: 'chuva', n: 5, cd: 2.8 }, { t: 'leque', n: 9, v: 62, cd: 2, abre: 2.2 }] }] },
    g3: { n: 'Aríete Escarlate', arte: 'carneiro', escala: 3, chefe: true, cor: '#8a1f2d', vida: 44, dano: 1.2, vel: 38, mov: 'segue', fases: [{ ate: 1, at: [{ t: 'investida', n: 1, v: 210, cd: 2.8 }, { t: 'anel', n: 14, v: 56, cd: 2.8 }] }, { ate: .5, at: [{ t: 'investida', n: 1, v: 240, cd: 2 }, { t: 'chuva', n: 6, cd: 3 }, { t: 'espiral', n: 3, v: 60, cd: .3, giro: .4 }] }] },
    g4: { n: 'Coruja sem Lua', arte: 'coruja', escala: 3, chefe: true, cor: '#4a3570', vida: 50, dano: 1.2, vel: 48, mov: 'orbita', fases: [{ ate: 1, at: [{ t: 'parede', n: 11, v: 66, cd: 2 }, { t: 'anel', n: 14, v: 54, cd: 3 }] }, { ate: .5, at: [{ t: 'espiral', n: 5, v: 60, cd: .3, giro: .25 }, { t: 'mira', n: 5, v: 92, cd: 2 }, { t: 'invoca', n: 2, q: 'vulto', cd: 10 }] }] },
    // chefes das masmorras
    nodoa: { n: 'Dona Nódoa', arte: 'nodoa', escala: 2, chefe: true, cor: '#3c3a7a', vida: 40, dano: 1, vel: 24, mov: 'segue', fases: [{ ate: 1, at: [{ t: 'anel', n: 14, v: 48, cd: 2.2 }, { t: 'mira', n: 3, v: 74, cd: 1.8 }] }, { ate: .6, at: [{ t: 'chuva', n: 5, cd: 2.6 }, { t: 'leque', n: 7, v: 62, cd: 1.9, abre: 1.5 }] }, { ate: .3, at: [{ t: 'espiral', n: 4, v: 56, cd: .26, giro: .31 }, { t: 'invoca', n: 3, q: 'borrao', cd: 8 }] }] },
    coveiro: { n: 'Rodapé, o Coveiro', arte: 'coveiro', escala: 2, chefe: true, cor: '#57604f', vida: 42, dano: 1.05, vel: 32, mov: 'segue', fases: [{ ate: 1, at: [{ t: 'leque', n: 5, v: 70, cd: 1.7, abre: .9 }, { t: 'invoca', n: 2, q: 'ossada', cd: 8 }] }, { ate: .55, at: [{ t: 'parede', n: 9, v: 60, cd: 1.9 }, { t: 'chuva', n: 4, cd: 3 }] }, { ate: .25, at: [{ t: 'anel', n: 18, v: 58, cd: 1.7 }, { t: 'investida', n: 1, v: 180, cd: 3.5 }] }] },
    maestro: { n: 'Maestro Corda', arte: 'maestro', escala: 2, chefe: true, cor: '#9c6b22', vida: 42, dano: 1.05, vel: 18, mov: 'vaga', fases: [{ ate: 1, at: [{ t: 'espiral', n: 2, v: 58, cd: .16, giro: .26 }, { t: 'mira', n: 4, v: 80, cd: 2.6 }] }, { ate: .6, at: [{ t: 'espiral', n: 4, v: 54, cd: .3, giro: -.22 }, { t: 'invoca', n: 2, q: 'soldado', cd: 9 }] }, { ate: .3, at: [{ t: 'anel', n: 12, v: 44, cd: 1.1 }, { t: 'parede', n: 9, v: 70, cd: 2.4 }] }] },
    voraz: { n: 'Madre Voraz', arte: 'voraz', escala: 2, chefe: true, cor: '#4c8a3b', vida: 50, dano: 1.1, vel: 0, mov: 'parado', fases: [{ ate: 1, at: [{ t: 'teia', n: 10, v: 50, cd: 1.6 }, { t: 'mira', n: 3, v: 78, cd: 1.9 }] }, { ate: .6, at: [{ t: 'chuva', n: 6, cd: 2.3 }, { t: 'invoca', n: 2, q: 'cogumelo', cd: 10 }, { t: 'leque', n: 5, v: 66, cd: 1.8, abre: 1 }] }, { ate: .3, at: [{ t: 'teia', n: 16, v: 54, cd: 1.3 }, { t: 'espiral', n: 3, v: 62, cd: .3, giro: .4 }] }] },
    latao: { n: 'Olho de Latão', arte: 'latao', escala: 2, chefe: true, cor: '#a2742c', vida: 42, dano: 1.1, vel: 44, mov: 'orbita', fases: [{ ate: 1, at: [{ t: 'mira', n: 5, v: 90, cd: 1.7 }, { t: 'anel', n: 10, v: 50, cd: 2.5 }] }, { ate: .6, at: [{ t: 'chuva', n: 7, cd: 2.4 }, { t: 'espiral', n: 3, v: 64, cd: .24, giro: .36 }] }, { ate: .3, at: [{ t: 'parede', n: 11, v: 72, cd: 1.6 }, { t: 'teia', n: 12, v: 52, cd: 2 }] }] },
    martelo: { n: 'Mestra Errata', arte: 'martelo', escala: 2, chefe: true, cor: '#a5402a', vida: 48, dano: 1.2, vel: 34, mov: 'segue', fases: [{ ate: 1, at: [{ t: 'investida', n: 1, v: 190, cd: 3.2 }, { t: 'leque', n: 7, v: 66, cd: 1.9, abre: 1.6 }] }, { ate: .6, at: [{ t: 'chuva', n: 6, cd: 2.2 }, { t: 'anel', n: 14, v: 60, cd: 2.4 }] }, { ate: .3, at: [{ t: 'investida', n: 1, v: 230, cd: 2.2 }, { t: 'espiral', n: 5, v: 58, cd: .34, giro: .2 }] }] },
    rasura: { n: 'A Rasura', arte: 'rasura', escala: 3, chefe: true, cor: '#221d3d', vida: 92, dano: 1.25, vel: 34, mov: 'orbita', fases: [{ ate: 1, at: [{ t: 'espiral', n: 4, v: 58, cd: .22, giro: .29 }, { t: 'mira', n: 5, v: 92, cd: 2.4 }] }, { ate: .75, at: [{ t: 'parede', n: 13, v: 68, cd: 1.6 }, { t: 'chuva', n: 7, cd: 2.6 }] }, { ate: .5, at: [{ t: 'teia', n: 16, v: 52, cd: 1.5 }, { t: 'invoca', n: 3, q: 'livro', cd: 10 }, { t: 'investida', n: 1, v: 220, cd: 4 }] }, { ate: .25, at: [{ t: 'espiral', n: 6, v: 60, cd: .3, giro: -.23 }, { t: 'anel', n: 20, v: 48, cd: 2.2 }, { t: 'chuva', n: 5, cd: 2.4 }] }] },
  },
  masmorras: {
    tinteiro: { n: 'Tinteiro Quebrado', chefe: 'nodoa', bichos: ['borrao', 'traca', 'livro'], piso: '#aab0d6', parede: '#2c2e57', cor: '#5a63c9', premio: 'gota' },
    cripta: { n: 'Cripta dos Rodapés', chefe: 'coveiro', bichos: ['ossada', 'vulto', 'rabisco'], piso: '#c4c3ae', parede: '#3f4339', cor: '#8b9470', premio: 'mantocova' },
    relojoaria: { n: 'Relojoaria Parada', chefe: 'maestro', bichos: ['soldado', 'cristal', 'traca'], piso: '#dcc79a', parede: '#5b3f22', cor: '#d29a35', premio: 'ponteiro' },
    estufa: { n: 'Estufa Voraz', chefe: 'voraz', bichos: ['cogumelo', 'virgula', 'corvo'], piso: '#b4d0a0', parede: '#264a34', cor: '#56ad4a', premio: 'broto' },
    observatorio: { n: 'Observatório Caído', chefe: 'latao', bichos: ['miragem', 'coruja', 'cristal'], piso: '#b3bfe0', parede: '#2b2a55', cor: '#7a86ee', premio: 'lente' },
    forja: { n: 'Forja das Erratas', chefe: 'martelo', bichos: ['brasa', 'carneiro', 'soldado'], piso: '#dfb39c', parede: '#54231f', cor: '#e2673a', premio: 'placa' },
    ultima: { n: 'A Última Página', chefe: 'rasura', bichos: ['vulto', 'livro', 'lanterneiro'], piso: '#d9d4ea', parede: '#17142b', cor: '#221d3d', premio: 'virapagina', final: true },
  },
  armas: { // ritmo, alcance, dano e projéteis extras mudam o ataque do grimório
    pena: { n: 'Pena', arte: 'pena', dano: 1, ritmo: 1, alcance: 1, extra: 0, d: 'Equilibrada' },
    adaga: { n: 'Corta-papel', arte: 'adaga', dano: .78, ritmo: 1.4, alcance: .85, extra: 0, d: 'Rápida e curta' },
    cajado: { n: 'Cajado', arte: 'cajado', dano: .72, ritmo: .85, alcance: 1.05, extra: 1, d: 'Um projétil a mais' },
    carimbo: { n: 'Carimbo', arte: 'carimbo', dano: 1.65, ritmo: .66, alcance: 1, extra: 0, d: 'Lento e pesado' },
    luneta: { n: 'Luneta', arte: 'luneta', dano: .95, ritmo: .95, alcance: 1.35, extra: 0, d: 'Alcance longo' },
  },
  armaduras: { manto: { n: 'Manto', arte: 'manto', def: .7, vida: .8, mana: 1.6, d: 'Mais mana' }, casaco: { n: 'Casaco', arte: 'casaco', def: 1, vida: 1, mana: .6, d: 'Equilibrado' }, capadura: { n: 'Capa Dura', arte: 'capadura', def: 1.5, vida: 1.3, mana: 0, d: 'Muito resistente' } },
  amuletos: { fita: { n: 'Fita', arte: 'fita', b: ['agil', 'sorte'] }, sinete: { n: 'Sinete', arte: 'sinete', b: ['poder', 'espirito'] }, medalha: { n: 'Medalha', arte: 'medalha', b: ['vigor', 'guarda'] } },
  unicos: {
    gota: { n: 'Gota Faminta', t: 'amuleto', base: 'medalha', ef: 'fome', d: 'Derrotar um inimigo cura 4% da vida.' },
    mantocova: { n: 'Mortalha do Coveiro', t: 'armadura', base: 'manto', ef: 'cova', d: 'Uma vez por minuto, sobrevive ao golpe que derrubaria você.' },
    ponteiro: { n: 'Ponteiro Torto', t: 'arma', base: 'adaga', ef: 'dobro', d: 'Um em cada cinco ataques sai em dobro.' },
    broto: { n: 'Broto Teimoso', t: 'amuleto', base: 'fita', ef: 'broto', d: 'A vida se recupera quatro vezes mais rápido.' },
    lente: { n: 'Lente Caída', t: 'arma', base: 'luneta', ef: 'mira', d: 'Mais 20% de chance de acerto crítico.' },
    placa: { n: 'Placa da Errata', t: 'armadura', base: 'capadura', ef: 'revide', d: 'Levar dano solta um anel de projéteis.' },
    virapagina: { n: 'Vira-Página', t: 'arma', base: 'cajado', ef: 'dobro', d: 'Arrancado da Rasura. Um em cada cinco ataques sai em dobro.' },
  },
  pets: {
    gotinha: { n: 'Gotinha', arte: 'p_gota', cor: '#5a63c9', dom: 'ataque', valor: 1, d: 'Atira no inimigo mais próximo.' },
    corvinho: { n: 'Corvinho', arte: 'p_corvo', cor: '#454c70', dom: 'ataque', valor: 1.35, d: 'Bicadas fortes de longe.' },
    caracol: { n: 'Caracol-Tinteiro', arte: 'p_caracol', cor: '#c4703f', dom: 'cura', valor: 1, d: 'Cura você de tempos em tempos.' },
    mariposa: { n: 'Mariposa Clara', arte: 'p_mariposa', cor: '#e3c65b', dom: 'mana', valor: 1, d: 'Devolve mana de tempos em tempos.' },
    raposa: { n: 'Raposa de Papel', arte: 'p_raposa', cor: '#e27b36', dom: 'faro', valor: 1, d: 'Puxa achados de longe e acha mais ouro.' },
    tartaruga: { n: 'Tartaruga Encadernada', arte: 'p_tartaruga', cor: '#4a9a6a', dom: 'escudo', valor: 1, d: 'Engole projéteis que chegam perto.' },
    relogito: { n: 'Relogito', arte: 'p_relogio', cor: '#d29a35', dom: 'pressa', valor: 1, d: 'Suas magias voltam mais rápido.' },
    estrelim: { n: 'Estrelim', arte: 'p_estrela', cor: '#7a86ee', dom: 'ataque', valor: 1.6, d: 'Raro. Solta estrelas que perseguem.' },
  },
};
const DONS = [['ataque', 'Ataca'], ['cura', 'Cura'], ['mana', 'Dá mana'], ['faro', 'Acha tesouros'], ['escudo', 'Bloqueia projéteis'], ['pressa', 'Apressa magias']];
const ATAQUES = [['eco', 'Tiro com eco'], ['corte', 'Golpe que apaga projéteis'], ['costela', 'Costela que volta'], ['raio', 'Raio que salta'], ['estrela', 'Estrela perseguidora'], ['letra', 'Letras que formam palavras']];
const TIPOS_AT = [['mira', 'Mirado'], ['leque', 'Leque'], ['anel', 'Anel'], ['espiral', 'Espiral'], ['teia', 'Anel que curva'], ['parede', 'Parede com brecha'], ['chuva', 'Chuva no chão'], ['investida', 'Investida'], ['invoca', 'Chama ajudantes']];
const MOVS = [['segue', 'Persegue'], ['orbita', 'Dá voltas'], ['foge', 'Mantém distância'], ['parado', 'Fica parado'], ['vaga', 'Vaga'], ['pisca', 'Some e reaparece']];
const EFEITOS = [['', 'Nenhum'], ['fome', 'Cura ao derrotar'], ['cova', 'Sobrevive a um golpe'], ['dobro', 'Ataques em dobro'], ['broto', 'Recupera vida rápido'], ['mira', 'Mais críticos'], ['revide', 'Anel ao levar dano']];
const CORTES = ['Franja', 'Espetado', 'Curto', 'Comprido', 'Raspado', 'Topete'];
const PALETA = { cabelo: ['#1f1b24', '#6b2f3a', '#7a4a2a', '#e9a13b', '#c9ced8', '#2b2f63', '#3f8a6b', '#c4568f'], pele: ['#f2cfa8', '#edc39f', '#c98f68', '#b87a52', '#8a5a3c', '#5b3826'], roupa: ['#1f6f6b', '#3d4358', '#5a4a5e', '#d8662f', '#3b3f8f', '#2c5a3f', '#8e2c4a', '#e6e0cf'], manto: ['#e8b04a', '#c9cfdd', '#efe6cf', '#b9c4ff', '#d7e8c8', '#e0705c', '#2a2740', '#7fd0c4'] };
const PASSOS_HIST = [
  ['Primeiras linhas', 'Derrote 10 criaturas nos Campos de Rascunho', S => S.feitos.mortes, 10],
  ['Rasgo na página', 'Feche um rasgo derrotando o chefe lá dentro', S => S.feitos.rasgos, 1],
  ['Cinco selos', 'Derrote o guardião de cada região, no fim da estrada', S => Object.keys(S.selos).length, 5],
  ['A Última Página', 'Entre no rasgo negro da cidade e derrote a Rasura', S => S.feitos.final, 1],
];
