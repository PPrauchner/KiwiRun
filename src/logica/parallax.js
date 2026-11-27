/**
 * @file Parallax do fundo das Fases, sem Phaser: as camadas (o céu e as nuvens do Kenney e a
 * silhueta das montanhas, gerada por script) e quanto cada uma anda com a câmera.
 */

/**
 * O céu e as nuvens: a folha de fundos do Kenney Pixel Platformer 1.2 (CC0), em tiles 24×24,
 * sem margem nem espaçamento. A faixa usada são as 4 primeiras colunas das 3 linhas: o céu
 * claro (tiles 0–3), as nuvens com as árvores claras (8–11) e o fundo claro (16–19).
 */
export const CEU = Object.freeze({
  imagem: 'assets/tiles/fundo.png',
  tile: 24,
  colunas: 8,
  quantidade: 24,
  faixa: Object.freeze({ x: 0, y: 0, largura: 96, altura: 72 }),
  /** A cor do fundo claro da faixa (tiles 16–19), que continua abaixo dela. */
  corBase: 0xc2e3e8,
});

/** A silhueta das montanhas, gerada por script: repete na horizontal sem emenda. */
export const MONTANHAS = Object.freeze({
  imagem: 'assets/sprites/montanhas.png',
  largura: 320,
  altura: 270,
});
