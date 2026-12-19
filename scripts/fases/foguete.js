/**
 * @file Descrição da Fase Foguete para o gerador: a subida vertical pela torre de lançamento em
 * Mahia. A plataforma de lançamento é o chão; os andares são vigas de mão única empilhadas em
 * zigue-zague até o alto da torre, onde fica o fim; o andaime, a linha de combustível e o foguete
 * ficam no fundo. Alturas em tiles, contadas da base do mapa.
 *
 * Percurso: a Placa do início ensina a segurar o pulo para pular mais alto, e cada andar fica a
 * até 3 tiles do anterior, como o pulo segurado. Ratos e um arminho patrulham alguns andares. As
 * três Samambaias-prateadas ficam em dificuldade crescente: no primeiro andar, numa viga solta
 * fora da torre, à esquerda, e numa viga junto ao foguete, à direita. Zonas de queda marcadas dos
 * dois lados da torre devolvem ao Checkpoint quem cai dela, sem despencar até a plataforma.
 */
export default {
  altura: 64,
  piso: 'torre',
  trechos: [
    { chao: 36, altura: 2 },
  ],
  plataformas: [],
  torre: { de: 10, ate: 21, altura: 57 },
  foguete: { coluna: 24, altura: 55 },
  andares: [
    { coluna: 6, largura: 5, altura: 5 },
    { coluna: 13, largura: 4, altura: 8 },
    { coluna: 18, largura: 3, altura: 11 },
    { coluna: 12, largura: 4, altura: 13 },
    { coluna: 6, largura: 4, altura: 16 },
    { coluna: 11, largura: 3, altura: 19 },
    { coluna: 16, largura: 4, altura: 22 },
    { coluna: 12, largura: 2, altura: 25 },
    { coluna: 7, largura: 3, altura: 27 },
    { coluna: 11, largura: 5, altura: 30 },
    { coluna: 17, largura: 3, altura: 33 },
    { coluna: 13, largura: 2, altura: 36 },
    { coluna: 8, largura: 3, altura: 38 },
    { coluna: 12, largura: 6, altura: 41 },
    { coluna: 19, largura: 2, altura: 44 },
    { coluna: 14, largura: 3, altura: 47 },
    { coluna: 9, largura: 3, altura: 50 },
    { coluna: 13, largura: 3, altura: 53 },
    { coluna: 17, largura: 3, altura: 56 },
    // O alto da torre, onde fica o fim.
    { coluna: 13, largura: 8, altura: 59 },
    // As vigas soltas das Samambaias-prateadas: fora da torre, à esquerda, e junto ao foguete.
    { coluna: 3, largura: 2, altura: 29 },
    { coluna: 23, largura: 2, altura: 47 },
  ],
  fim: { coluna: 19, andar: 19 },
  // Dos dois lados da torre, abaixo das vigas soltas e de onde se cai do alto.
  quedas: [
    { de: 0, ate: 4, altura: 24 },
    { de: 0, ate: 5, altura: 45 },
    { de: 22, ate: 35, altura: 40 },
    { de: 23, ate: 35, altura: 20 },
  ],
  checkpoints: [
    { coluna: 7, andar: 4 },
    { coluna: 8, andar: 8 },
    { coluna: 12, andar: 13 },
  ],
  placas: [
    { coluna: 5, chave: 'placa.pular_alto', acao: 'pular' },
  ],
  predadores: [
    { especie: 'rato', de: 16, ate: 19, andar: 6 },
    { especie: 'arminho', de: 12, ate: 15, andar: 9 },
    { especie: 'rato', de: 14, ate: 17, andar: 13 },
  ],
  itens: [
    { coluna: 8, item: 'motor', alturaSobreChao: 1 },
    { coluna: 11, item: 'aleta', alturaSobreChao: 1 },
    { coluna: 14, item: 'motor', alturaSobreChao: 1, andar: 1 },
    { coluna: 19, item: 'aleta', alturaSobreChao: 1, andar: 2 },
    { coluna: 13, item: 'motor', alturaSobreChao: 2, andar: 3 },
    { coluna: 8, item: 'aleta', alturaSobreChao: 1, andar: 4 },
    { coluna: 12, item: 'motor', alturaSobreChao: 1, andar: 5 },
    { coluna: 18, item: 'aleta', alturaSobreChao: 2, andar: 6 },
    { coluna: 12, item: 'motor', alturaSobreChao: 1, andar: 7 },
    { coluna: 14, item: 'aleta', alturaSobreChao: 2, andar: 9 },
    { coluna: 18, item: 'motor', alturaSobreChao: 1, andar: 10 },
    { coluna: 13, item: 'aleta', alturaSobreChao: 1, andar: 11 },
    { coluna: 9, item: 'motor', alturaSobreChao: 1, andar: 12 },
    { coluna: 16, item: 'aleta', alturaSobreChao: 2, andar: 13 },
    { coluna: 15, item: 'motor', alturaSobreChao: 1, andar: 15 },
    { coluna: 10, item: 'aleta', alturaSobreChao: 1, andar: 16 },
    { coluna: 14, item: 'motor', alturaSobreChao: 1, andar: 17 },
    { coluna: 18, item: 'aleta', alturaSobreChao: 1, andar: 18 },
    { coluna: 15, item: 'motor', alturaSobreChao: 1, andar: 19 },
  ],
  samambaias: [
    { coluna: 6, chave: 'fato.foguete.1', alturaSobreChao: 1, andar: 0 },
    { coluna: 3, chave: 'fato.foguete.2', alturaSobreChao: 1, andar: 20 },
    { coluna: 24, chave: 'fato.foguete.3', alturaSobreChao: 1, andar: 21 },
  ],
};
