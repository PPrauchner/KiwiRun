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

/** Para que lado o fundo acompanha a câmera numa Fase. @typedef {'horizontal' | 'vertical'} EixoParallax */

/**
 * @typedef {Object} CamadaFundo
 * @property {string} id
 * @property {Readonly<Record<EixoParallax, number>>} fator - Fração da rolagem da câmera que a
 *   camada anda, em cada eixo; menor é mais distante.
 */

/** As camadas, da mais distante à mais próxima. @type {readonly CamadaFundo[]} */
export const CAMADAS_FUNDO = Object.freeze([
  Object.freeze({ id: 'ceu', fator: Object.freeze({ horizontal: 0.1, vertical: 0.04 }) }),
  Object.freeze({ id: 'montanhas', fator: Object.freeze({ horizontal: 0.3, vertical: 0.1 }) }),
]);

/**
 * @typedef {Object} Rolagem
 * @property {number} rolagemX - Rolagem horizontal da câmera, em pixels.
 * @property {number} rolagemY - Rolagem vertical da câmera, em pixels.
 * @property {number} rolagemYMaxima - A rolagem vertical com a câmera no pé do mapa.
 */

/**
 * Quanto uma camada do fundo se desloca com a câmera: na horizontal, o quanto a imagem rola; na
 * vertical, o quanto ela desce na tela à medida que a câmera sobe do pé do mapa.
 *
 * @param {CamadaFundo} camada - A camada.
 * @param {EixoParallax} eixo - O eixo da Fase.
 * @param {Rolagem} rolagem - A rolagem da câmera.
 * @returns {{ x: number, y: number }} A rolagem da imagem (x) e a descida na tela (y), em pixels.
 */
export function deslocamentoDaCamada(camada, eixo, { rolagemX, rolagemY, rolagemYMaxima }) {
  const fator = camada.fator[eixo];
  if (eixo === 'vertical') return { x: 0, y: Math.round((rolagemYMaxima - rolagemY) * fator) };
  return { x: Math.round(rolagemX * fator), y: 0 };
}
